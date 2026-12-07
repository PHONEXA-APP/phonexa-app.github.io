import { useNavigate } from 'react-router-dom';
import { BookIcon, TrophyIcon } from './Icons';

export default function MenuButtons() {
  const navigate = useNavigate();
  return (
    <div className="menu">
      <button className="menu__btn" onClick={() => navigate('/card')}>
        <BookIcon /> <span>APRENDER EL ALFABETO</span>
      </button>
      <button className="menu__btn" onClick={() => navigate('/quiz')}>
        <TrophyIcon /> <span>CUESTIONARIOS Y RETOS</span>
      </button>
      <div className="menu__btn menu__btn--disabled">PRÓXIMAMENTE...</div>
    </div>
  );
}
