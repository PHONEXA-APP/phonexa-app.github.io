import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import HeaderDos from '../components/HeaderDos';
import { fetchRandomQuestion } from '../api/alphabetService';
import { SAVED_STREAK_KEY, USED_QUESTIONS_KEY } from '../constants/storage';
import type { QuizQuestion } from '../types/alphabet';

const QUESTION_TIME = 30;
const CONTINUE_TIME = 15;
const MAX_RETRIES = 5;

const readUsed = (): number[] => {
  try {
    return JSON.parse(localStorage.getItem(USED_QUESTIONS_KEY) || '[]');
  } catch {
    return [];
  }
};

export default function QuizScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const initialStreak = (location.state as { savedStreak?: number } | null)?.savedStreak ?? 0;

  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [loading, setLoading] = useState(true);
  const [streak, setStreak] = useState<number>(initialStreak);
  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const [selected, setSelected] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [showContinue, setShowContinue] = useState(false);
  const [continueLeft, setContinueLeft] = useState(CONTINUE_TIME);
  const [confirmExit, setConfirmExit] = useState(false);
  const used = useRef<number[]>(readUsed());
  const streakRef = useRef(streak);
  streakRef.current = streak;

  const saveAndExit = useCallback(() => {
    const s = streakRef.current;
    localStorage.setItem(SAVED_STREAK_KEY, String(s));
    navigate('/racha', { replace: true, state: { streak: s, savedStreak: s } });
  }, [navigate]);

  const loadQuestion = useCallback(async () => {
    setLoading(true);
    try {
      let q = await fetchRandomQuestion();
      for (let i = 0; i < MAX_RETRIES && used.current.includes(q.id); i++) {
        q = await fetchRandomQuestion();
      }
      if (used.current.includes(q.id)) used.current = []; // se agotaron: reiniciamos
      used.current.push(q.id);
      localStorage.setItem(USED_QUESTIONS_KEY, JSON.stringify(used.current));
      setQuestion(q);
      setSelected(null);
      setAnswered(false);
      setTimeLeft(QUESTION_TIME);
      setShowContinue(false);
    } catch {
      setQuestion(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadQuestion();
  }, [loadQuestion]);

  // Temporizador de la pregunta
  useEffect(() => {
    if (!question || answered || showContinue || loading || confirmExit) return;
    if (timeLeft === 0) {
      setAnswered(true);
      const t = setTimeout(saveAndExit, 1500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setTimeLeft(v => v - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, question, answered, showContinue, loading, confirmExit, saveAndExit]);

  // Temporizador de la pantalla "¿continuar?"
  useEffect(() => {
    if (!showContinue) return;
    if (continueLeft === 0) {
      saveAndExit();
      return;
    }
    const t = setTimeout(() => setContinueLeft(v => v - 1), 1000);
    return () => clearTimeout(t);
  }, [showContinue, continueLeft, saveAndExit]);

  const choose = (option: string) => {
    if (answered || !question) return;
    setSelected(option);
    setAnswered(true);
    if (option === question.correctAnswer) {
      setStreak(s => s + 1);
      setTimeout(() => {
        setContinueLeft(CONTINUE_TIME);
        setShowContinue(true);
      }, 1000);
    } else {
      setTimeout(saveAndExit, 1000);
    }
  };

  const optionClass = (option: string) => {
    if (!answered) return 'option';
    if (option === question?.correctAnswer) return 'option option--correct';
    if (option === selected) return 'option option--wrong';
    return 'option';
  };

  const onBack = () => (showContinue ? saveAndExit() : setConfirmExit(true));

  if (showContinue) {
    return (
      <Screen>
        <HeaderDos onBack={onBack} />
        <main className="content content--center">
          <h1 className="continue__title">¡Correcto! 🎉</h1>
          <p className="continue__streak">Racha actual: {streak}</p>
          <div className="timer-circle">{continueLeft}s</div>
          <p className="continue__msg">¿Quieres continuar con la siguiente pregunta?</p>
          <div className="row">
            <button className="btn btn--success" onClick={loadQuestion}>Sí, Continuar</button>
            <button className="btn btn--ghost" onClick={saveAndExit}>Guardar y Salir</button>
          </div>
          <p className="continue__note">Se guardará automáticamente en {continueLeft} segundos</p>
        </main>
      </Screen>
    );
  }

  return (
    <Screen>
      <HeaderDos onBack={onBack} />
      <main className="content">
        {question && !loading && (
          <div className="timer">
            <span>{timeLeft}s</span>
            <div className="timer__track"><div className="timer__bar" style={{ width: `${(timeLeft / QUESTION_TIME) * 100}%` }} /></div>
          </div>
        )}
        <p className="streak-pill">Racha: {streak}</p>

        {loading ? (
          <div className="loader"><div className="spinner" /><p>Cargando pregunta...</p></div>
        ) : question ? (
          <section className="question">
            <div className="question__img"><img src={question.imageUrl} alt="Bandera de la pregunta" /></div>
            <h2 className="question__text">{question.question}</h2>
            <div className="options">
              {question.options.map(o => (
                <button key={o} className={optionClass(o)} disabled={answered} onClick={() => choose(o)}>{o}</button>
              ))}
            </div>
            {answered && (
              <p className={selected === question.correctAnswer ? 'feedback feedback--ok' : 'feedback feedback--bad'}>
                {selected === question.correctAnswer ? '¡Correcto! 🎉' : `Correcto: ${question.correctAnswer}`}
              </p>
            )}
          </section>
        ) : (
          <div className="loader">
            <p>No se pudo cargar la pregunta</p>
            <button className="btn btn--ghost" onClick={loadQuestion}>Reintentar</button>
          </div>
        )}
      </main>

      {confirmExit && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="quiz-exit">
          <div className="modal__card">
            <h2 id="quiz-exit">Quiz en progreso</h2>
            <p>¿Estás seguro de que quieres salir? Se guardará tu racha actual.</p>
            <div className="row">
              <button className="btn btn--ghost-dark" onClick={() => setConfirmExit(false)} autoFocus>Cancelar</button>
              <button className="btn btn--danger" onClick={saveAndExit}>Salir</button>
            </div>
          </div>
        </div>
      )}
    </Screen>
  );
}
