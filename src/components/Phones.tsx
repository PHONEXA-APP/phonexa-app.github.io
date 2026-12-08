import type { CSSProperties, ReactNode } from 'react';
import { ALPHABET } from '../data/alphabet';
import { IconCards, IconCheck, IconFlame, IconHome, IconInfo, IconPlay, IconTarget } from './Icons';

const TABS = [
  { t: 'Inicio', I: IconHome },
  { t: 'Aprender', I: IconCards },
  { t: 'Reto', I: IconTarget },
  { t: 'Acerca', I: IconInfo },
];

/** Marco de teléfono con contenido de muestra: las «capturas» de la landing. */
function Phone({ children, tab }: { children: ReactNode; tab: number }) {
  return (
    <div className="phone" aria-hidden="true">
      <div className="phone-screen">
        <div className="phone-notch" />
        <div className="phone-status">
          <span>9:41</span>
          <span>●●● ▮</span>
        </div>
        {children}
        <div className="phone-tabs">
          {TABS.map(({ t, I }, i) => (
            <span key={t} className={i === tab ? 'on' : undefined}>
              <I />
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Chispas que suben detrás de la racha (posiciones fijas, sin aleatoriedad). */
export function Embers({ n = 14 }: { n?: number }) {
  return (
    <div className="embers" aria-hidden="true">
      {Array.from({ length: n }, (_, i) => (
        <i
          key={i}
          style={
            {
              '--x': `${(i * 41 + 7) % 96}%`,
              '--d': `${((i * 0.37) % 2.8).toFixed(2)}s`,
              '--t': `${2.4 + (i % 5) * 0.45}s`,
              '--s': `${3 + (i % 3) * 1.5}px`,
              '--dx': `${(i % 2 ? 1 : -1) * (6 + (i % 4) * 5)}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

const K = ALPHABET[10];
const E = ALPHABET[4];

export function PhoneLearn() {
  return (
    <Phone tab={1}>
      <div className="phone-title">
        <small>Tarjeta 11 de 26</small>
        Aprender
      </div>
      <div className="mini-card mini-grad">
        <div className="m-top">
          <span>Letra 11</span>
          <span className="m-chip gl">{K.pronunciation}</span>
        </div>
        <div className="m-main">
          <div>
            <div className="m-letter">K</div>
            <div className="m-word">{K.word}</div>
          </div>
          <span className="m-icon gl">
            <img src={K.icon} alt="" />
          </span>
        </div>
        <div className="m-bar gl">
          <i style={{ width: '42%' }} />
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.35rem', marginTop: '0.35rem' }}>
        <div className="mini-card">
          <span style={{ color: 'var(--muted)' }}>Repasadas</span>
          <div style={{ fontSize: '0.95rem', letterSpacing: '-0.04em' }}>11/26</div>
        </div>
        <div className="mini-card">
          <span style={{ color: 'var(--muted)' }}>Racha</span>
          <div style={{ fontSize: '0.95rem', letterSpacing: '-0.04em' }}>7</div>
        </div>
      </div>
      <div className="mini-card" style={{ marginTop: '0.35rem', paddingBlock: '0.2rem' }}>
        {ALPHABET.slice(9, 12).map(c => (
          <div key={c.id} className="mini-row">
            <span className="mini-dot">{c.letter}</span>
            <b>{c.word}</b>
            <em>{c.pronunciation}</em>
          </div>
        ))}
      </div>
    </Phone>
  );
}

export function PhoneQuiz() {
  const opts = ['Lima', 'Quebec', 'November', 'Echo'];
  return (
    <Phone tab={2}>
      <div className="phone-title">
        <small>Racha de 6</small>
        Reto
      </div>
      <div style={{ fontSize: '2rem', letterSpacing: '-0.05em', lineHeight: 1 }}>
        24<span style={{ fontSize: '0.7rem', color: 'var(--muted)' }}> s</span>
      </div>
      <div style={{ height: 3, borderRadius: 9, background: 'var(--line)', margin: '0.4rem 0 0.5rem' }}>
        <div style={{ width: '80%', height: '100%', background: 'var(--fg)', borderRadius: 9 }} />
      </div>
      <div className="mini-card">
        <div style={{ fontSize: '0.8rem', letterSpacing: '-0.03em', lineHeight: 1.15, marginBottom: '0.3rem' }}>
          ¿Qué palabra se pronuncia «No-vem-ber»?
        </div>
        {opts.map((o, i) => (
          <div key={o} className={`mini-opt${o === 'November' ? ' ok' : ''}`} style={{ background: 'var(--surface)' }}>
            <span className="mini-dot" style={{ background: 'var(--surface-2)' }}>
              {i + 1}
            </span>
            {o}
          </div>
        ))}
      </div>
    </Phone>
  );
}

/** La misma pantalla de racha que la app, en miniatura. */
export function PhoneStreak() {
  return (
    <Phone tab={2}>
      <div className="mini-card mini-grad m-streak">
        <IconFlame className="m-streak-mark" />
        <Embers n={8} />
        <div className="m-top">
          <span className="m-chip gl">
            <IconCheck /> ¡Correcto!
          </span>
          <span className="m-ring gl">
            <svg viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="15" />
              <circle cx="18" cy="18" r="15" style={{ strokeDashoffset: 94.2 * 0.35 }} />
            </svg>
            <b>11</b>
          </span>
        </div>
        <div className="m-streak-num">
          <span className="m-flame gl">
            <IconFlame />
          </span>
          <b>8</b>
          <span>seguidas</span>
        </div>
        <div className="m-segs">
          {Array.from({ length: 13 }, (_, i) => (
            <i key={i} className={i < 8 ? 'on' : undefined} />
          ))}
        </div>
        <p className="m-note">Te faltan 5 para tu récord</p>
        <div className="m-stats gl">
          <div>
            <b>8</b>
            <span>Racha</span>
          </div>
          <div>
            <b>12</b>
            <span>Mejor</span>
          </div>
          <div>
            <b>41</b>
            <span>Aciertos</span>
          </div>
        </div>
        <p className="m-msg">¿Sigues con la siguiente pregunta?</p>
        <div className="m-btn">Sí, continuar</div>
        <div className="m-btn gl">Guardar y salir</div>
      </div>
    </Phone>
  );
}

export function PhoneHome() {
  return (
    <Phone tab={0}>
      <div className="phone-title">
        <small>Alfabeto OTAN</small>
        Hoy
      </div>
      <div className="mini-card mini-grad">
        <div className="m-top">
          <span>Palabra del día</span>
          <span className="m-chip gl">
            <IconPlay /> Audio
          </span>
        </div>
        <div className="m-main">
          <div>
            <div className="m-word-lg">{E.word}</div>
            <span className="m-chip gl" style={{ marginTop: '0.35rem' }}>
              se dice «{E.pronunciation}»
            </span>
          </div>
          <span className="m-icon gl">
            <img src={E.icon} alt="" />
          </span>
        </div>
        <div className="m-bar gl">
          <i style={{ width: '62%' }} />
        </div>
        <div className="m-foot">
          <span>16 repasadas</span>
          <span>de 26</span>
        </div>
      </div>
      <div className="mini-card" style={{ marginTop: '0.35rem', paddingBlock: '0.2rem' }}>
        {ALPHABET.slice(0, 4).map(c => (
          <div key={c.id} className="mini-row">
            <span className="mini-dot">{c.letter}</span>
            <b>{c.word}</b>
            <em>{c.pronunciation}</em>
          </div>
        ))}
      </div>
    </Phone>
  );
}
