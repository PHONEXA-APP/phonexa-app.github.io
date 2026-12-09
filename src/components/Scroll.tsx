import { Fragment, useRef, type CSSProperties } from 'react';
import { ALPHABET } from '../data/alphabet';
import { play } from '../lib/audio';
import { approach, clamp, useDriver, useViewProgress } from '../lib/motion';
import { PhoneHome, PhoneLearn, PhoneQuiz, PhoneStreak } from './Phones';

/**
 * Fila horizontal fija: el scroll vertical la desplaza de lado.
 * Aquí deletrea PHONEXA con el alfabeto aeronáutico; cada palabra suena al tocarla.
 */
const SPELL = 'PHONEXA'.split('').map(l => ALPHABET.find(c => c.letter === l)!);

export function SpellRow() {
  const trackRef = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const cur = useRef(-1);

  useDriver(dt => {
    const track = trackRef.current;
    const row = rowRef.current;
    if (!track || !row) return;
    const r = track.getBoundingClientRect();
    const target = clamp(-r.top / (r.height - innerHeight));
    cur.current = cur.current < 0 ? target : approach(cur.current, target, dt, 12);
    row.style.setProperty('--p', cur.current.toFixed(4));
    return cur.current !== target;
  });

  return (
    <section className="xtrack" ref={trackRef} aria-label="Phonexa deletreado por radio">
      <div className="xpin">
        <div className="xrow" ref={rowRef}>
          <div className="xhead">
            <h2 className="title-lg">
              Así se dice Phonexa <span className="soft">por radio.</span>
            </h2>
            <p className="small">Siete letras, siete palabras. Toca una para escucharla.</p>
          </div>
          {SPELL.map((c, i) => (
            <Fragment key={c.id}>
              {i > 0 && (
                <span className="xop" aria-hidden="true">
                  ·
                </span>
              )}
              <button
                type="button"
                className={`xword${i === SPELL.length - 1 ? ' last' : ''}`}
                onClick={() => play(c.audio)}
                aria-label={`${c.letter}: ${c.word}. Escuchar`}
              >
                <span className="xbig">{c.word}</span>
                <span className="xlab">
                  <b>{c.letter}</b> se pronuncia «{c.pronunciation}»
                </span>
              </button>
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Frase que se tacha de izquierda a derecha conforme llega al centro de la pantalla. */
export function Strike({ children }: { children: string }) {
  const ref = useViewProgress<HTMLLIElement>('--v', { from: 0.78, to: 0.5, speed: 8 });
  return (
    <li ref={ref} className="strike">
      <span>{children}</span>
    </li>
  );
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/**
 * Cierre: las cuatro pantallas se juntan, se encogen y se convierten en el ícono de la app.
 */
const CARDS = [PhoneLearn, PhoneQuiz, PhoneStreak, PhoneHome];

export function Collapse() {
  const ref = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLDivElement | null)[]>([]);
  const cur = useRef(-1);

  useDriver(dt => {
    const el = ref.current;
    if (!el) return;
    const vh = innerHeight;
    const r = el.getBoundingClientRect();
    // Empieza cuando el bloque ya se ve completo y termina cerca del centro de la pantalla.
    const mid = r.top + r.height / 2;
    const target = clamp((0.78 * vh - mid) / (0.36 * vh));
    cur.current = cur.current < 0 ? target : approach(cur.current, target, dt, 6);
    const v = cur.current;
    const a = easeInOut(clamp(v / 0.65));
    const b = easeInOut(clamp((v - 0.5) / 0.45));
    cards.current.forEach((card, i) => {
      if (!card) return;
      card.style.setProperty('--x', (i * 1.12 * (1 - a)).toFixed(4));
      card.style.setProperty('--s', (1 - 0.31 * a).toFixed(4));
      card.style.setProperty('--o', (1 - b).toFixed(3));
      card.style.setProperty('--c', (0.526 * b).toFixed(4));
    });
    el.style.setProperty('--io', b.toFixed(3));
    el.style.setProperty('--is', (0.86 + 0.14 * b).toFixed(4));
    return v !== target;
  });

  return (
    <div className="ga" ref={ref} aria-hidden="true">
      {CARDS.map((Phone, i) => (
        <div
          key={i}
          className="ga-card"
          ref={el => void (cards.current[i] = el)}
          style={{ zIndex: CARDS.length - i } as CSSProperties}
        >
          <div className="ga-in">
            <Phone />
          </div>
        </div>
      ))}
      <img className="ga-icon" src={`${import.meta.env.BASE_URL}brand/phonexa-apple.svg`} alt="" />
    </div>
  );
}
