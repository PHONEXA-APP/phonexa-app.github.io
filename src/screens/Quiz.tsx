import { useCallback, useEffect, useRef, useState } from 'react';
import { CONTINUE_SECONDS, QUESTION_SECONDS, nextQuestion, type Question } from '../lib/quiz';
import { play, stop } from '../lib/audio';
import { href, navigate } from '../lib/router';
import { useProgress, type LastRun } from '../lib/progress';
import { IconCheck, IconFlame, IconPlay, IconX } from '../components/Icons';
import { Embers } from '../components/Phones';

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

  // Al retomar, la racha guardada se consume.
  useEffect(() => {
    if (!started.current) {
      started.current = true;
      if (resume) update(p => ({ ...p, saved: 0 }));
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
        games: resume ? p.games : p.games + 1,
      }));
      navigate(href.result, true);
    },
    [question, resume, setLastRun, update],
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
        update(p => ({ ...p, correct: (p.correct ?? 0) + 1, best: Math.max(p.best, s) }));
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
    const best = prevBest.current;
    const record = streak > best;
    const goal = Math.min(15, Math.max(5, best + 1, streak));
    const left = continueLeft / CONTINUE_SECONDS;
    return (
      <div className="screen app">
        <section className="grad-card streak" aria-live="polite">
          <IconFlame className="streak-mark" />
          <Embers n={Math.min(22, 8 + streak * 2)} />
          <div className="grad-top">
            <span className="pill pill-glass">
              <IconCheck /> ¡Correcto!
            </span>
            <span className="s-ring gl num" role="timer" aria-label={`${continueLeft} segundos para guardar automáticamente`}>
              <svg viewBox="0 0 36 36" aria-hidden="true">
                <circle cx="18" cy="18" r="15" />
                <circle cx="18" cy="18" r="15" style={{ strokeDashoffset: 94.25 * (1 - left) }} />
              </svg>
              <b>{continueLeft}</b>
            </span>
          </div>

          <div className="streak-num">
            <span className="flame gl" aria-hidden="true">
              <IconFlame />
            </span>
            <b className="num">{streak}</b>
            <span>{streak === 1 ? 'acierto' : 'seguidas'}</span>
          </div>

          <div className="segs" aria-hidden="true">
            {Array.from({ length: goal }, (_, i) => (
              <i key={i} className={i < streak ? 'on' : undefined} style={{ ['--i' as string]: i }} />
            ))}
          </div>
          <p className={`streak-note${record && best > 0 ? ' hot' : ''}`}>
            {record
              ? best > 0
                ? `¡Nuevo récord! Superaste tu mejor racha de ${best}.`
                : '¡Primera racha! Cada acierto la hace crecer.'
              : `Te ${best + 1 - streak === 1 ? 'falta 1' : `faltan ${best + 1 - streak}`} para superar tu récord de ${best}.`}
          </p>

          <button type="button" className="pill pill-glass listen-pill" onClick={() => play(question.card.audio)}>
            <IconPlay /> Escuchar «{question.card.word}»
          </button>

          <div className="streak-stats gl">
            <div>
              <b className="num">{streak}</b>
              <span>Racha</span>
            </div>
            <div>
              <b className="num">{Math.max(best, streak)}</b>
              <span>Mejor</span>
            </div>
            <div>
              <b className="num">{progress.correct}</b>
              <span>Aciertos</span>
            </div>
          </div>

          <div className="foot">
            <p className="msg">¿Sigues con la siguiente pregunta?</p>
            <p className="sub">Si no eliges en {continueLeft} s, tu racha se guarda sola.</p>
            <button type="button" className="btn btn-white btn-block" onClick={next} autoFocus>
              Sí, continuar
            </button>
            <button type="button" className="btn btn-glass btn-block gl" onClick={() => finish('saved', streak)}>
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
        <span className={`pill num ${streak > 0 ? 'hot' : 'pill-green'}`} aria-label={`Racha actual: ${streak}`}>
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
