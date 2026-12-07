import type { CSSProperties } from 'react';
import { AUTHOR, COLLABORATORS } from '../config';
import { useReveal } from '../lib/motion';
import { IconGithub } from '../components/Icons';

const STACK = ['React 19', 'TypeScript', 'Vite', 'PWA · Workbox', 'Service Worker', 'Web Audio', 'CSS moderno'];

const DECISIONS = [
  {
    k: 'Offline-first',
    v: 'Workbox guarda HTML, JS, fuente, 26 pictogramas y 26 audios en la instalación (≈1 MB). El service worker toma el control desde la primera visita.',
  },
  {
    k: 'Audio que funciona sin red',
    v: (
      <>
        <code>&lt;audio&gt;</code> pide rangos de bytes que el precache no atiende; los MP3 se leen con{' '}
        <code>fetch</code> y se reproducen desde una URL <code>blob:</code>.
      </>
    ),
  },
  {
    k: 'Retos generados en el dispositivo',
    v: 'Cada pregunta se arma en el navegador: una respuesta correcta y tres distractores, sin repetir tarjetas en la ronda.',
  },
  {
    k: 'Animaciones ligadas al scroll',
    v: 'Un solo requestAnimationFrame escribe variables CSS; las transformaciones las hace el navegador en la GPU, sin renders de React por fotograma.',
  },
  {
    k: 'Sin dependencias pesadas',
    v: (
      <>
        Router por hash, estado con Context y persistencia en <code>localStorage</code>.
      </>
    ),
  },
  {
    k: 'Accesible',
    v: (
      <>
        Teclado (← → espacio en tarjetas; 1–4 y Enter en retos), foco visible, modo oscuro y{' '}
        <code>prefers-reduced-motion</code>.
      </>
    ),
  },
];

const i = (n: number) => ({ '--i': n }) as CSSProperties;

export default function About() {
  const page = useReveal<HTMLDivElement>();

  return (
    <div className="screen" ref={page}>
      <section className="about-hero">
        <h1 className="title-xl hero-title">
          <span className="line">Hecha para aprender de oído.</span>
          <span className="line soft">Y para llevarla a todas partes.</span>
        </h1>
        <p className="lead" data-reveal style={i(2)}>
          Phonexa enseña el alfabeto aeronáutico OTAN/OACI a estudiantes de aviación y de control de tránsito aéreo:
          el que usan pilotos y controladores para deletrear sin errores por radio.
        </p>
      </section>

      <section className="section steps-wrap">
        <div>
          <h2 className="title-md" data-reveal>
            Una idea simple. <span className="soft">Repetir y escuchar.</span>
          </h2>
          <p className="lead" data-reveal style={i(1)}>
            Aprender de memoria exige repetición y oído: tarjetas con audio y retos que premian la constancia.
          </p>
        </div>
        <ol className="steps">
          <li data-reveal>
            <span className="n">1</span>
            <h3>Tarjetas con audio</h3>
            <p>Cada letra con su palabra, su pronunciación, su pictograma y la voz que la dice.</p>
          </li>
          <li data-reveal style={i(1)}>
            <span className="n">2</span>
            <h3>Retos contrarreloj</h3>
            <p>Tres tipos de pregunta y 30 segundos para cada una. La racha marca tu avance.</p>
          </li>
          <li className="end" data-reveal style={i(2)}>
            <span className="n">●</span>
            <h3>Instalable y sin conexión.</h3>
          </li>
        </ol>
      </section>

      <section className="section split" style={{ paddingTop: 0 }}>
        <h2 className="title-md" data-reveal>
          Decisiones técnicas. <span className="soft">Y por qué.</span>
        </h2>
        <ul className="lines">
          {DECISIONS.map((d, n) => (
            <li key={d.k} data-reveal style={i(n)}>
              <b>{d.k}</b>
              <p>{d.v}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section split" style={{ paddingTop: 0 }}>
        <h2 className="title-md" data-reveal>
          Stack. <span className="soft">Lo justo.</span>
        </h2>
        <div className="chips" data-reveal>
          {STACK.map(s => (
            <span key={s} className="chip green">
              {s}
            </span>
          ))}
        </div>
      </section>

      <section className="section split" style={{ paddingTop: 0 }}>
        <h2 className="title-md" data-reveal>
          Quién lo hizo. <span className="soft">Y con quién.</span>
        </h2>
        <div>
          <div className="author" data-reveal>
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
            <p className="small" data-reveal>
              Con la colaboración de mis compañeros de trabajo
            </p>
            <ul className="lines">
              {COLLABORATORS.map((c, n) => (
                <li key={c.handle} data-reveal style={i(n + 1)}>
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
        </div>
      </section>
    </div>
  );
}
