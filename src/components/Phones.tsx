import type { ReactNode } from 'react';
import { ALPHABET } from '../data/alphabet';
import { IconCards, IconHome, IconInfo, IconTarget } from './Icons';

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
        <div className="phone-tabs glass">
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

const K = ALPHABET[10];

export function PhoneLearn() {
  return (
    <Phone tab={1}>
      <div className="phone-title">
        <small>Tarjeta 11 de 26</small>
        Aprender
      </div>
      <div className="mini-card mini-grad">
        <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.85 }}>
          <span>Letra</span>
          <span>Ki-lo</span>
        </div>
        <div style={{ fontSize: '3.2rem', lineHeight: 0.9, letterSpacing: '-0.06em', margin: '0.6rem 0 0.2rem' }}>K</div>
        <div style={{ fontSize: '1.1rem', letterSpacing: '-0.04em', marginBottom: '0.55rem' }}>{K.word}</div>
        <div className="mini-bar">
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
        {ALPHABET.slice(9, 13).map(c => (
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

export function PhoneStreak() {
  return (
    <Phone tab={2}>
      <div className="mini-card mini-grad" style={{ flex: 1, display: 'flex', flexDirection: 'column', margin: '0.3rem 0 0.4rem' }}>
        <span style={{ alignSelf: 'flex-start', padding: '0.2rem 0.5rem', borderRadius: 99, background: 'rgba(255,255,255,.2)' }}>
          ¡Correcto!
        </span>
        <div style={{ fontSize: '3.8rem', lineHeight: 0.85, letterSpacing: '-0.06em', marginTop: '0.9rem' }}>
          8<span style={{ fontSize: '0.95rem', letterSpacing: '-0.03em' }}> seguidas</span>
        </div>
        <div className="mini-card" style={{ marginTop: '0.7rem', color: '#0c0e11', background: '#fff', display: 'flex', justifyContent: 'space-between' }}>
          <span>Mejor 12</span>
          <span>Partidas 9</span>
        </div>
        <div style={{ marginTop: '0.7rem', fontSize: '0.85rem', letterSpacing: '-0.03em', lineHeight: 1.15 }}>
          ¿Sigues con la siguiente pregunta?
        </div>
        <div style={{ marginTop: 'auto', background: '#fff', color: '#0c0e11', borderRadius: 99, textAlign: 'center', padding: '0.45rem' }}>
          Sí, continuar
        </div>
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
        <div style={{ display: 'flex', justifyContent: 'space-between', opacity: 0.9 }}>
          <span>Palabra del día</span>
          <span style={{ padding: '0.1rem 0.4rem', borderRadius: 99, background: 'rgba(255,255,255,.2)' }}>▶ Audio</span>
        </div>
        <div style={{ fontSize: '2.3rem', lineHeight: 0.9, letterSpacing: '-0.06em', margin: '0.7rem 0 0.5rem' }}>
          Echo<span style={{ fontSize: '0.9rem' }}> /ek-o/</span>
        </div>
        <div className="mini-bar">
          <i style={{ width: '62%' }} />
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.3rem', opacity: 0.85 }}>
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
