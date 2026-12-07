import { Lottie } from 'lottie-react';
import { useLocation, useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import HeaderUno from '../components/HeaderUno';
import { SAVED_STREAK_KEY } from '../constants/storage';
import fire from '../assets/animations/Fire.json';
import sad from '../assets/animations/Sad.json';

export default function StreakScreen() {
  const navigate = useNavigate();
  const state = (useLocation().state as { streak?: number; savedStreak?: number } | null);
  const stored = Number(localStorage.getItem(SAVED_STREAK_KEY) || 0);
  const streak = state?.streak ?? stored;
  const savedStreak = state?.savedStreak ?? stored;
  const onFire = streak > 0;

  const message =
    streak === 0 ? '¡Sigue practicando!' : streak < 5 ? '¡Buen trabajo!' : streak < 10 ? '¡Impresionante!' : '¡Eres un experto!';

  const newGame = () => {
    localStorage.setItem(SAVED_STREAK_KEY, '0');
    navigate('/quiz', { state: { savedStreak: 0 } });
  };

  return (
    <Screen className="with-tabbar">
      <HeaderUno />
      <main className="content content--center pop-in">
        <h1 className="streak__title">Racha de preguntas</h1>
        <p className="streak__subtitle">contestadas correctamente</p>
        <div className="streak__anim">
          <Lottie key={onFire ? "fire" : "sad"} src={onFire ? fire : sad} autoplay loop style={{ width: onFire ? 200 : 150, height: onFire ? 200 : 150 }} />
          <span className={`streak__number${onFire ? '' : ' streak__number--sad'}`}>{streak}</span>
        </div>
        <p className="streak__message">{message}</p>
        <div className="column">
          <button className="btn btn--success" onClick={() => navigate('/quiz', { state: { savedStreak } })}>
            {savedStreak > 0 ? 'Continuar Racha' : 'Jugar Nuevamente'}
          </button>
          {savedStreak > 0 && <button className="btn btn--ghost" onClick={newGame}>Nuevo Juego</button>}
        </div>
      </main>
    </Screen>
  );
}
