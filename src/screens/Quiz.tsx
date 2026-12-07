import { useCallback, useEffect, useRef, useState } from 'react';
import { CONTINUE_SECONDS, QUESTION_SECONDS, nextQuestion, type Question } from '../lib/quiz';
import { play, stop } from '../lib/audio';
import { href, navigate } from '../lib/router';
import { useProgress, type LastRun } from '../lib/progress';
import { IconCheck, IconFlame, IconPlay, IconX } from '../components/Icons';

type Phase = 'question' | 'answered' | 'continue';

function useCountdown(active: boolean, seconds: number, onDone: () => void, resetKey: unknown) {
  const [left, setLeft] = useState(seconds);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => setLeft(seconds), [seconds, resetKey]);

  useEffect(() => {
    if (!active) return;
    if (left <= 0) {
      done.current();
      return;
    }
    const t = window.setTimeout(() => setLeft(l => l - 1), 1000);
    return () => window.clearTimeout(t);
  }, [active, left]);

  return left;
}

export default function Quiz({ resume }: { resume: boolean }) {
  const { progress, update, setLastRun } = useProgress();
  const [streak, setStreak] = useState(() => (resume ? progress.saved : 0));
  const [phase, setPhase] = useState<Phase>('question');
  const [selected, setSelected] = useState<string | null>(null);
  const [round, setRound] = useState(0);
  const used = useRef<number[]>([]);
  const [question, setQuestion] = useState<Question>(() => {
    const r = nextQuestion([]);
    used.current = r.used;
    return r.question;
  });
  const pending = useRef<number | null>(null);
  const prevBest = useRef(progress.best);
  const started = useRef(false);

  // Al iniciar: contar la partida y consumir la racha guardada si se retoma.
  useEffect(() => {
    if (!started.current) {
      started.current = true;
      update(p => ({ ...p, games: resume ? p.games : p.games + 1, saved: resume ? 0 : p.saved }));
    }
    return () => {
      if (pending.current) window.clearTimeout(pending.current);
      stop();
    };
  }, [resume, update]);

  const finish = useCallback(
    (reason: LastRun['reason'], finalStreak: number) => {
      stop();
      const run: LastRun = { streak: finalStreak, reason, answer: question.card.word, record: finalStreak > prevBest.current };
      setLastRun(run);
      update(p => ({
        ...p,
        best: Math.max(p.best, finalStreak),
        saved: reason === 'saved' ? finalStreak : 0,
      }));
      navigate(href.result, true);
    },
    [question, setLastRun, update],
  );

  const questionLeft = useCountdown(
    phase === 'question',
    QUESTION_SECONDS,
    () => {
      setPhase('answered');
      pending.current = window.setTimeout(() => finish('timeout', streak), 1500);
    },
    round,
  );

  const continueLeft = useCountdown(phase === 'continue', CONTINUE_SECONDS, () => finish('saved', streak), round);

  // Pregunta «de oído»: reproducir el audio al aparecer.
  useEffect(() => {
    if (question.kind === 'listen') play(question.card.audio);
  }, [question]);

  const answer = useCallback(
    (option: string) => {
      if (phase !== 'question') return;
      setSelected(option);
      setPhase('answered');
      if (option === question.card.word) {
        const s = streak + 1;
        setStreak(s);
        update(p => (s > p.best ? { ...p, best: s } : p));
        pending.current = window.setTimeout(() => setPhase('continue'), 900);
      } else {
        pending.current = window.setTimeout(() => finish('wrong', streak), 1400);
      }
    },
    [phase, question, streak, update, finish],
  );

  const next = () => {
    const r = nextQuestion(used.current);
    used.current = r.used;
    setQuestion(r.question);
    setSelected(null);
    setRound(n => n + 1);
    setPhase('question');
  };

  // Atajos de teclado: 1–4 para responder, Enter para continuar.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase === 'question') {
        const i = Number(e.key) - 1;
        if (i >= 0 && i < question.options.length) answer(question.options[i]);
      } else if (phase === 'continue' && e.key === 'Enter') {
        next();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  if (phase === 'continue') {
    return (
      <div className="screen app">
        <section className="grad-card payday" aria-live="polite">
          <div className="grad-top">
            <span className="pill pill-glass">
              <IconCheck /> ¡Correcto!
            </span>
            <span className="num" role="timer" aria-label={`${continueLeft} segundos para guardar automáticamente`}>
              {continueLeft} s
            </span>
          </div>
          <div className="big">
            <b className="num">{streak}</b>
            <span>{streak === 1 ? 'acierto' : 'seguidas'}</span>
          </div>
          <div className="inner">
            <div className="inner-stats">
              <div>
                <b className="num">{streak}</b>
                <span>Racha</span>
              </div>
              <div>
                <b className="num">{Math.max(progress.best, streak)}</b>
                <span>Mejor</span>
              </div>
              <div>
                <b className="num">{continueLeft}s</b>
                <span>Para guardar</span>
              </div>
            </div>
            <div className="grad-bar" style={{ background: 'rgba(12,14,17,.08)', marginTop: '0.85rem' }}>
              <i style={{ width: `${(continueLeft / CONTINUE_SECONDS) * 100}%`, background: '#0a4c40', transition: 'width 1s linear' }} />
            </div>
          </div>
          <p className="msg">¿Sigues con la siguiente pregunta? Si no eliges, tu racha se guarda sola.</p>
          <div className="foot">
            <button type="button" className="btn btn-white btn-block" onClick={next} autoFocus>
              Sí, continuar
            </button>
            <button type="button" className="link" onClick={() => finish('saved', streak)}>
              Guardar y salir
            </button>
          </div>
        </section>
      </div>
    );
  }

  const correct = question.card.word;
  const low = questionLeft <= 5;
  const optionClass = (o: string) => {
    if (phase !== 'answered') return 'option';
    if (o === correct) return 'option correct';
    if (o === selected) return 'option wrong';
    return 'option dim';
  };

  return (
    <div className="screen app">
      <div className="app-head">
        <div>
          <small>Pregunta {used.current.length}</small>
          <h1>Reto</h1>
        </div>
        <span className="pill pill-green num" aria-label={`Racha actual: ${streak}`}>
          <IconFlame /> Racha {streak}
        </span>
      </div>

      <div className={`timer-big${low ? ' low' : ''}`} role="timer" aria-label={`${questionLeft} segundos restantes`}>
        <b className="num">{questionLeft}</b>
        <span>segundos</span>
      </div>
      <div className={`timebar${low ? ' low' : ''}`} aria-hidden="true">
        <i style={{ transform: `scaleX(${questionLeft / QUESTION_SECONDS})` }} />
      </div>

      <section className="q-card">
        <div className="q-visual grad-card">
          {question.kind === 'listen' ? (
            <button type="button" className="listen-btn" onClick={() => play(question.card.audio)}>
              <span className="ring">
                <IconPlay />
              </span>
              Escuchar de nuevo
            </button>
          ) : question.kind === 'letter' ? (
            <span className="q-letter" aria-hidden="true">
              {question.card.letter}
            </span>
          ) : (
            <img src={question.card.icon} alt="" />
          )}
        </div>

        <h2 className="prompt">{question.prompt}</h2>

        <ul className="options" aria-label="Opciones">
          {question.options.map((o, i) => (
            <li key={o}>
              <button type="button" className={optionClass(o)} onClick={() => answer(o)} disabled={phase !== 'question'}>
                <span className="row-dot">{i + 1}</span>
                {o}
                <span className="check" aria-hidden="true">
                  {phase === 'answered' && o === selected && o !== correct ? <IconX /> : <IconCheck />}
                </span>
              </button>
            </li>
          ))}
        </ul>

        <p className={`feedback ${selected === correct ? 'ok' : 'bad'}`} aria-live="assertive">
          {phase === 'answered' &&
            (selected === correct
              ? '¡Correcto!'
              : selected === null
                ? `Se acabó el tiempo. Era ${correct}.`
                : `Incorrecto. Era ${correct}.`)}
        </p>
      </section>
    </div>
  );
}
