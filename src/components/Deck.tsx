import { useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { href } from '../lib/router';
import { approach, clamp, useDriver } from '../lib/motion';
import { PhoneHome, PhoneLearn, PhoneQuiz, PhoneStreak } from './Phones';

/**
 * Hero con el mazo de pantallas fijo al hacer scroll (como el de «Recents»):
 * la pantalla del frente sale por la derecha, la siguiente avanza y crece,
 * y el texto de la izquierda cambia con ella.
 */
const SCREENS = [
  {
    name: 'Aprender',
    title: 'Una tarjeta por letra.',
    soft: 'Con su audio.',
    text: 'Letra, palabra, pronunciación y pictograma. Desliza y escucha cada una las veces que necesites.',
    to: href.learn(),
    cta: 'Abrir Aprender',
    Phone: PhoneLearn,
  },
  {
    name: 'Reto',
    title: 'Treinta segundos',
    soft: 'por pregunta.',
    text: 'Por pronunciación, por letra o de oído. Cuatro opciones y solo una es la correcta.',
    to: href.quiz(),
    cta: 'Hacer un reto',
    Phone: PhoneQuiz,
  },
  {
    name: 'Racha',
    title: 'Sigue, o guárdala',
    soft: 'para después.',
    text: 'Cada acierto suma a tu racha. Después de acertar decides si continúas o la retomas más tarde.',
    to: href.quiz(),
    cta: 'Empezar una racha',
    Phone: PhoneStreak,
  },
  {
    name: 'Sin conexión',
    title: 'Todo viaja',
    soft: 'dentro de la app.',
    text: 'Las 26 tarjetas, sus pictogramas y sus audios se guardan al abrirla. Después funciona en modo avión.',
    to: href.learn(),
    cta: 'Empezar a aprender',
    Phone: PhoneHome,
  },
];

const N = SCREENS.length;
/** Fracción de la altura de la ventana que hay que desplazar para pasar de una pantalla a otra. */
const STEP = 0.65;
/** Medidas naturales de la maqueta `.phone` (15.5rem × 19/9). */
const PHONE_W = 248;
const PHONE_H = (PHONE_W * 19) / 9;

const ease = (t: number) => 1 - Math.pow(1 - t, 3);

export function Deck({ hero }: { hero: ReactNode }) {
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pos = useRef(-1);
  const [active, setActive] = useState(0);
  const [away, setAway] = useState(false);

  useDriver(dt => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    const vh = innerHeight;

    // Geometría: la maqueta se escala para caber en el escenario.
    const sr = stage.getBoundingClientRect();
    const lab = 34;
    const cnt = 30;
    const ch = Math.max(180, Math.min(PHONE_H, sr.height - lab - cnt));
    const fit = ch / PHONE_H;
    const cw = PHONE_W * fit;
    const span = Math.max(0, Math.min(sr.width - cw, cw * 1.45));
    // Centra verticalmente etiqueta + teléfono + contador dentro del escenario.
    const y = Math.max(0, (sr.height - (lab + ch + cnt)) / 2);
    stage.style.setProperty('--y', `${y}px`);
    const outx = cw + (innerWidth - sr.right) + 80;
    stage.style.setProperty('--fit', fit.toFixed(4));
    stage.style.setProperty('--cw', `${cw}px`);
    stage.style.setProperty('--ch', `${ch}px`);
    stage.style.setProperty('--span', `${span}px`);
    stage.style.setProperty('--outx', `${outx}px`);

    // Posición continua en el mazo (0 → N-1), suavizada.
    const target = clamp(-track.getBoundingClientRect().top / (STEP * vh), 0, N - 1);
    pos.current = pos.current < 0 ? target : approach(pos.current, target, dt, 11);
    const p = pos.current;

    for (let i = 0; i < N; i++) {
      const card = cardRefs.current[i];
      const label = labelRefs.current[i];
      if (!card || !label) continue;
      const d = i - p;
      let f = 0;
      let s = 1;
      let dim = 0;
      let out = 0;
      if (d >= 0) {
        f = d / (N - 1);
        s = 1 - 0.25 * f;
        dim = 0.6 * f;
      } else {
        out = ease(Math.min(1, -d)) * 1.05;
      }
      card.style.setProperty('--f', f.toFixed(4));
      card.style.setProperty('--s', s.toFixed(4));
      card.style.setProperty('--dim', dim.toFixed(3));
      card.style.setProperty('--out', out.toFixed(4));
      card.style.visibility = out >= 1 ? 'hidden' : 'visible';
      label.style.setProperty('--lo', clamp(1 - Math.abs(d) * 2.5).toFixed(3));
    }

    setActive(Math.min(N - 1, Math.round(p)));
    setAway(target > 0.06);
    return p !== target;
  });

  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const top = track.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + i * STEP * innerHeight + 2, behavior: 'smooth' });
  };

  return (
    <section className="deck" ref={trackRef} style={{ '--n': N } as CSSProperties} aria-label="Pantallas de Phonexa">
      <div className="deck-pin">
        <div className="container deck-box">
          <div className="deck-copy">
            <div className="deck-hero" data-away={away || undefined}>
              {hero}
            </div>
            {SCREENS.map((s, i) => (
              <div key={s.name} className="deck-cap" data-on={(away && active === i) || undefined} aria-hidden={!(away && active === i)}>
                <p className="deck-name num">
                  {i + 1} · {s.name}
                </p>
                <h2 className="deck-line">
                  {s.title} <span className="soft">{s.soft}</span>
                </h2>
                <p className="deck-text">{s.text}</p>
                <a className="link" href={s.to} tabIndex={away && active === i ? 0 : -1}>
                  {s.cta}
                </a>
              </div>
            ))}
          </div>

          <div className="deck-stage" ref={stageRef}>
            {SCREENS.map((s, i) => (
              <div key={s.name} className="deck-label" ref={el => void (labelRefs.current[i] = el)} aria-hidden="true">
                <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" width={22} height={22} />
                {s.name}
              </div>
            ))}
            {SCREENS.map(({ name, Phone }, i) => (
              <div
                key={name}
                className="deck-card"
                ref={el => void (cardRefs.current[i] = el)}
                style={{ zIndex: N - i, '--d': i } as CSSProperties}
                onClick={() => goTo(i)}
              >
                <div className="deck-in">
                  <Phone />
                </div>
                <div className="deck-dim" />
              </div>
            ))}
            <p className="deck-count num" data-on={away || undefined}>
              {active + 1} de {N}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
