import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import avion from '../assets/images/avion.png';

export default function WelcomeScreen() {
  const navigate = useNavigate();
  return (
    <Screen className="welcome">
      <h1 className="welcome__brand">PHONEXA</h1>
      <div className="welcome__content">
        <img src={avion} alt="" className="welcome__logo" />
        <p className="welcome__subtitle">Domina el Alfabeto Aeronáutico en tiempo récord</p>
        <button className="btn-gradient btn-gradient--reverse" onClick={() => navigate('/login')}>Iniciar Sesión</button>
        <button className="btn-gradient" onClick={() => navigate('/register')}>Registrarse</button>
      </div>
    </Screen>
  );
}
