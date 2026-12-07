import { useNavigate } from 'react-router-dom';
import avion from '../assets/images/avion.png';
import { ChevronLeft } from './Icons';

export default function HeaderDos({ onBack }: { onBack?: () => void }) {
  const navigate = useNavigate();
  return (
    <header className="header">
      <button className="icon-button" aria-label="Regresar" onClick={onBack ?? (() => navigate(-1))}>
        <ChevronLeft />
      </button>
      <img src={avion} alt="PHONEXA" className="header__plane" />
    </header>
  );
}
