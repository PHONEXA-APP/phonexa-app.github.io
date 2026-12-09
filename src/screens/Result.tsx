import { href } from '../lib/router';
import { useProgress } from '../lib/progress';
import { streakMessage } from '../lib/quiz';
import { ALPHABET } from '../data/alphabet';
import { play } from '../lib/audio';
import { IconPlay } from '../components/Icons';

const REASON = {
  wrong: 'Respuesta incorrecta',
  timeout: 'Se acabó el tiempo',
  saved: 'Racha guardada',
} as const;

export default function Result() {
  const { progress, lastRun } = useProgress();
  const streak = lastRun?.streak ?? 0;
  const lost = lastRun !== null && lastRun.reason !== 'saved';
  const answerCard = lastRun?.answer ? ALPHABET.find(c => c.word === lastRun.answer) : undefined;

  return (
    <div className="screen app">
      <section className="result-top">
        <span className={`pill ${streak > 0 ? 'pill-green' : ''}`}>
          {lastRun ? REASON[lastRun.reason] : 'Racha de preguntas'}
          {lastRun?.record && ' · Nuevo récord'}
        </span>
        <div className={`result-num num${streak === 0 ? ' zero' : ''}`} aria-label={`${streak} respuestas correctas`}>
          {streak}
        </div>
        <h1 className="title-md">
          {streakMessage(streak)}{' '}
          <span className="soft">
            {lost && lastRun?.answer ? `La respuesta era ${lastRun.answer}.` : streak === 1 ? 'Un acierto seguido.' : `${streak} aciertos seguidos.`}
          </span>
        </h1>

        {lost && answerCard && (
          <button type="button" className="btn btn-outline btn-sm listen-answer" onClick={() => play(answerCard.audio)}>
            <IconPlay /> Escuchar «{answerCard.word}»
          </button>
        )}

        <ul className="kv">
          <li>
            <span>Mejor racha</span>
            <b className="num">{progress.best}</b>
          </li>
          <li>
            <span>Retos jugados</span>
            <b className="num">{progress.games}</b>
          </li>
          <li>
            <span>Aciertos en total</span>
            <b className="num">{progress.correct}</b>
          </li>
          <li>
            <span>Tarjetas repasadas</span>
            <b className="num">{progress.seen.length} de 26</b>
          </li>
        </ul>

        <div className="stack-actions">
          {progress.saved > 0 && (
            <a className="btn btn-primary btn-block" href={href.quiz(true)}>
              Retomar racha de {progress.saved}
            </a>
          )}
          <a className={`btn btn-block ${progress.saved > 0 ? 'btn-outline' : 'btn-primary'}`} href={href.quiz()}>
            Nuevo reto
          </a>
          <a className="btn btn-block" href={href.learn()}>
            Repasar tarjetas
          </a>
        </div>
      </section>
    </div>
  );
}
