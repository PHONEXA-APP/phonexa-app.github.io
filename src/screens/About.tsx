import { AUTHOR, COLLABORATORS, STUDIO } from '../config';
import { IconArrowRight, IconGithub } from '../components/Icons';

const STACK = ['React 19', 'TypeScript', 'Vite', 'PWA · Workbox', 'Service Worker', 'Web Audio', 'CSS moderno'];
const ORIGINAL = ['React Native', 'NestJS', 'Prisma', 'PostgreSQL', 'JWT', 'Render'];

export default function About() {
  const base = import.meta.env.BASE_URL;

  return (
    <div className="screen">
      <section className="about-hero">
        <h1 className="title-xl">
          De app móvil a PWA.
          <br />
          <span className="soft">Sin servidor y sin conexión.</span>
        </h1>
        <p className="lead">
          Phonexa enseña el alfabeto aeronáutico OTAN/OACI a estudiantes de aviación y de control de tránsito aéreo:
          el que usan pilotos y controladores para deletrear sin errores por radio. Este es el porqué y el cómo del
          proyecto.
        </p>
      </section>

      <section className="section steps-wrap">
        <div>
          <h2 className="title-md">
            Dos versiones. <span className="soft">Una misma idea.</span>
          </h2>
          <p className="lead">Aprender de memoria exige repetición y oído: tarjetas con audio y retos que premian la constancia.</p>
        </div>
        <ol className="steps">
          <li>
            <span className="n">1</span>
            <h3>App móvil</h3>
            <span className="t">v1</span>
            <p>
              Cliente en React Native con login JWT y una API REST propia en NestJS + Prisma sobre PostgreSQL para
              tarjetas, cuestionarios y usuarios.
            </p>
          </li>
          <li>
            <span className="n">2</span>
            <h3>Progressive Web App</h3>
            <span className="t">v2</span>
            <p>
              Sin login, con los datos empaquetados en el build y el quiz generado en el cliente. Instalable y 100%
              funcional en modo avión.
            </p>
          </li>
          <li className="end">
            <span className="n">●</span>
            <h3>Cero servidores que mantener.</h3>
          </li>
        </ol>
      </section>

      <section className="section split" style={{ paddingTop: 0 }}>
        <h2 className="title-md">
          Decisiones técnicas. <span className="soft">Y por qué.</span>
        </h2>
        <ul className="lines">
          <li>
            <b>Offline-first</b>
            <p>Workbox precachea HTML, JS, fuente, 26 SVG y 26 MP3 en la instalación (≈1 MB). El service worker toma control desde la primera visita.</p>
          </li>
          <li>
            <b>Audio que funciona sin red</b>
            <p>
              <code>&lt;audio&gt;</code> pide rangos de bytes que el precache no atiende; los MP3 se leen con{' '}
              <code>fetch</code> y se reproducen desde una URL <code>blob:</code>.
            </p>
          </li>
          <li>
            <b>Sin backend</b>
            <p>La lógica del endpoint <code>/quiz/random</code> pasó al cliente: una correcta y tres distractores, sin repetir tarjetas en la ronda.</p>
          </li>
          <li>
            <b>Sin dependencias pesadas</b>
            <p>Router por hash, estado con Context y persistencia en <code>localStorage</code>.</p>
          </li>
          <li>
            <b>Accesible</b>
            <p>Teclado (← → espacio en tarjetas; 1–4 y Enter en retos), foco visible, modo oscuro y <code>prefers-reduced-motion</code>.</p>
          </li>
        </ul>
      </section>

      <section className="section split" style={{ paddingTop: 0 }}>
        <h2 className="title-md">
          Stack. <span className="soft">Antes y ahora.</span>
        </h2>
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          <div>
            <p className="small" style={{ marginBottom: '0.6rem' }}>Versión actual</p>
            <div className="chips">
              {STACK.map(s => (
                <span key={s} className="chip green">
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="small" style={{ marginBottom: '0.6rem' }}>Versión original</p>
            <div className="chips">
              {ORIGINAL.map(s => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section split" style={{ paddingTop: 0 }}>
        <h2 className="title-md">
          Quién lo hizo. <span className="soft">Y con quién.</span>
        </h2>
        <div>
          <div className="author">
            <span className="avatar" aria-hidden="true">
              {AUTHOR.initials}
            </span>
            <div>
              <b>{AUTHOR.name}</b>
              <span>{AUTHOR.role} · diseño y desarrollo</span>
            </div>
            <div className="actions" style={{ marginLeft: 'auto' }}>
              <a className="btn btn-outline btn-sm" href={AUTHOR.repo} target="_blank" rel="noreferrer">
                <IconGithub /> Ver código
              </a>
              <a className="link" href={AUTHOR.github} target="_blank" rel="noreferrer">
                Perfil
              </a>
            </div>
          </div>

          <div className="team">
            <p className="small">Con la colaboración de mis compañeros de trabajo</p>
            <ul className="lines">
              {COLLABORATORS.map(c => (
                <li key={c.handle}>
                  <a className="team-row" href={c.url} target="_blank" rel="noreferrer">
                    <span className="row-dot" aria-hidden="true">
                      {c.handle.replace(/^Ing/, '').charAt(0)}
                    </span>
                    <span>
                      <b>@{c.handle}</b>
                      <span className="rs">Colaboró en el desarrollo de Phonexa</span>
                    </span>
                    <IconGithub className="team-gh" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grad-card studio">
            <div className="studio-mark">
              <div
                className="studio-logo"
                aria-hidden="true"
                style={{ ['--logo' as string]: `url(${base}brand/carrnotaurus_logo_black.svg)` }}
              />
              <div>
                <b>{STUDIO.name}</b>
                <span>Proyecto de su portafolio de software a medida.</span>
              </div>
            </div>
            {STUDIO.url && (
              <a className="btn btn-white btn-sm" href={STUDIO.url} target="_blank" rel="noreferrer">
                Conocer el estudio <IconArrowRight />
              </a>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
