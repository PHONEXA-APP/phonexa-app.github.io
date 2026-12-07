import { useEffect, useState, type ReactNode } from 'react';
import { href, type Route } from '../lib/router';
import { AUTHOR, COLLABORATORS, STUDIO } from '../config';
import { IconCards, IconHome, IconInfo, IconMoon, IconSun, IconTarget } from './Icons';

const NAV = [
  { to: href.home, label: 'Inicio', match: ['home'], Icon: IconHome },
  { to: href.learn(), label: 'Aprender', match: ['learn'], Icon: IconCards },
  { to: href.quiz(), label: 'Reto', match: ['quiz', 'result'], Icon: IconTarget },
  { to: href.about, label: 'Acerca', match: ['about'], Icon: IconInfo },
];

function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'));
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try {
      localStorage.setItem('phonexa:theme', dark ? 'dark' : 'light');
    } catch {
      /* sin persistencia */
    }
  }, [dark]);
  return [dark, () => setDark(d => !d)] as const;
}

export function Layout({ route, children }: { route: Route; children: ReactNode }) {
  const [dark, toggle] = useTheme();
  const base = import.meta.env.BASE_URL;
  const isApp = route.name === 'learn' || route.name === 'quiz' || route.name === 'result';

  return (
    <div className="shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <a className="brand" href={href.home} aria-label="Phonexa, inicio">
            <img src={`${base}brand/phonexa-icon.svg`} alt="" width={28} height={28} />
            Phonexa
          </a>
          <nav className="topnav" aria-label="Principal">
            {NAV.slice(1).map(n => (
              <a key={n.to} href={n.to} aria-current={n.match.includes(route.name) ? 'page' : undefined}>
                {n.label}
              </a>
            ))}
          </nav>
          <div className="top-actions">
            <button
              type="button"
              className="icon-btn"
              onClick={toggle}
              aria-label={dark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            >
              {dark ? <IconSun /> : <IconMoon />}
            </button>
            <a className="btn btn-primary btn-sm" href={href.quiz()}>
              Hacer un reto
            </a>
          </div>
        </div>
      </header>

      <main className="main" id="contenido">
        <div className="container">{children}</div>
      </main>

      {!isApp && (
        <footer className="footer">
          <div className="container">
            <div className="footer-grid">
              <div>
                <a className="brand" href={href.home}>
                  <img src={`${base}brand/phonexa-icon.svg`} alt="" width={28} height={28} />
                  Phonexa
                </a>
                <p className="small">Veintiséis palabras para deletrear sin errores. Funciona sin conexión.</p>
              </div>
              <div>
                <h4>App</h4>
                <ul>
                  <li><a href={href.learn()}>Aprender</a></li>
                  <li><a href={href.quiz()}>Retos</a></li>
                  <li><a href={href.about}>Acerca</a></li>
                </ul>
              </div>
              <div>
                <h4>Proyecto</h4>
                <ul>
                  <li><a href={AUTHOR.repo} target="_blank" rel="noreferrer">Código fuente</a></li>
                  <li><a href={AUTHOR.mobileRepo} target="_blank" rel="noreferrer">App móvil original</a></li>
                  <li><a href={href.about}>Equipo</a></li>
                </ul>
              </div>
              <div>
                <h4>Estudio</h4>
                <ul>
                  <li>
                    {STUDIO.url ? (
                      <a href={STUDIO.url} target="_blank" rel="noreferrer">{STUDIO.name}</a>
                    ) : (
                      STUDIO.name
                    )}
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-bottom">
              <span>
                Diseñado y desarrollado por{' '}
                <a href={AUTHOR.github} target="_blank" rel="noreferrer">{AUTHOR.name}</a>, con la colaboración de{' '}
                {COLLABORATORS.map((c, i) => (
                  <span key={c.handle}>
                    {i > 0 && ' y '}
                    <a href={c.url} target="_blank" rel="noreferrer">@{c.handle}</a>
                  </span>
                ))}
              </span>
              <span>Un proyecto de {STUDIO.name}</span>
            </div>
          </div>
        </footer>
      )}

      <nav className="tabbar" aria-label="Principal">
        {NAV.map(({ to, label, match, Icon }) => (
          <a key={to} href={to} aria-current={match.includes(route.name) ? 'page' : undefined}>
            <Icon />
            {label}
          </a>
        ))}
      </nav>
    </div>
  );
}
