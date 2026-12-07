import avion from '../assets/images/avion.png';

export default function HeaderUno() {
  return (
    <header className="header header--end">
      <img src={avion} alt="PHONEXA" className="header__plane" />
    </header>
  );
}
