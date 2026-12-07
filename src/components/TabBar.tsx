import { NavLink } from 'react-router-dom';
import { FlameIcon, HomeIcon, SignOutIcon } from './Icons';

const tabs = [
  { to: '/', label: 'Inicio', Icon: HomeIcon },
  { to: '/racha', label: 'Racha', Icon: FlameIcon },
  { to: '/logout', label: 'Salir', Icon: SignOutIcon },
];

export default function TabBar() {
  return (
    <nav className="tabbar" aria-label="Navegación principal">
      {tabs.map(({ to, label, Icon }) => (
        <NavLink key={to} to={to} end className={({ isActive }) => `tabbar__btn${isActive ? ' is-active' : ''}`} aria-label={label}>
          <Icon size={30} />
        </NavLink>
      ))}
    </nav>
  );
}
