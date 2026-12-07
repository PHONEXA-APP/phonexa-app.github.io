import { useCallback, useEffect, useRef, useState } from 'react';
import { ALPHABET, type AlphabetCard } from '../data/alphabet';
import { play, stop } from '../lib/audio';
import { href, navigate } from '../lib/router';
import { useProgress } from '../lib/progress';
import { IconArrowLeft, IconArrowRight, IconPlay } from '../components/Icons';

const TOTAL = ALPHABET.length;

function Flashcard({ card, index }: { card: AlphabetCard; index: number }) {
  return (
    <article className="grad-card" aria-roledescription="tarjeta" aria-label={`${card.letter} de ${card.word}`}>
      <div className="grad-top">
        <span>Letra {index + 1}</span>
        <span className="pill pill-glass">{card.pronunciation}</span>
      </div>
      <div className="grad-main">
        <div>
          <div className="grad-letter" aria-hidden="true">
            {card.letter}
          </div>
          <h2 className="grad-word">{card.word}</h2>
        </div>
        <div className="grad-icon">
          <img src={card.icon} alt="" />
        </div>
      </div>
      <div className="grad-bar">
        <i style={{ width: `${((index + 1) / TOTAL) * 100}%` }} />
      </div>
      <div className="grad-foot num">
        <span>{index + 1} de {TOTAL}</span>
        <span>{TOTAL - index - 1} por delante</span>
      </div>
    </article>
  );
}

export default function Learn({ index }: { index: number }) {
  const { progress, update } = useProgress();
  const [current, setCurrent] = useState(index);
  const [playing, setPlaying] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const seen = new Set(progress.seen);
  const card = ALPHABET[current];

  const scrollTo = useCallback((i: number, smooth = true) => {
    const track = trackRef.current;
    const slide = track?.children[i] as HTMLElement | undefined;
    if (!track || !slide) return;
    track.scrollTo({ left: slide.offsetLeft, behavior: smooth ? 'smooth' : 'auto' });
  }, []);

  // Posición inicial (enlace directo #/aprender/N).
  useEffect(() => {
    scrollTo(index, false);
    setCurrent(index);
  }, [index, scrollTo]);

  // Detecta la tarjeta visible al deslizar.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.index));
        }
      },
      { root: track, threshold: 0.6 },
    );
    Array.from(track.children).forEach(c => io.observe(c));
    return () => io.disconnect();
  }, []);

  // Al cambiar de tarjeta: marcarla como vista y actualizar la URL.
  useEffect(() => {
    const id = ALPHABET[current].id;
    update(p => (p.seen.includes(id) ? p : { ...p, seen: [...p.seen, id] }));
    if (location.hash !== href.learn(current)) history.replaceState(null, '', href.learn(current));
    stop();
    setPlaying(false);
  }, [current, update]);

  const go = useCallback(
    (i: number) => {
      scrollTo(Math.max(0, Math.min(TOTAL - 1, i)));
      trackRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    },
    [scrollTo],
  );

  const toggleAudio = useCallback(() => {
    if (playing) {
      stop();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    play(ALPHABET[current].audio, () => setPlaying(false));
  }, [playing, current]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(current + 1);
      if (e.key === 'ArrowLeft') go(current - 1);
      if (e.key === ' ' && (e.target as HTMLElement).tagName !== 'BUTTON') {
        e.preventDefault();
        toggleAudio();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, go, toggleAudio]);

  return (
    <div className="screen app">
      <div className="app-head">
        <div>
          <small className="num" aria-live="polite">
            Tarjeta {current + 1} de {TOTAL}
          </small>
          <h1>Aprender</h1>
        </div>
        <span className="pill pill-green num">{seen.size}/26 repasadas</span>
      </div>

      <div className="carousel" ref={trackRef}>
        {ALPHABET.map((c, i) => (
          <div key={c.id} data-index={i} className="slide">
            <Flashcard card={c} index={i} />
          </div>
        ))}
      </div>

      <div className="tiles">
        <div className="tile">
          <small>Se pronuncia</small>
          <b>{card.pronunciation}</b>
        </div>
        <div className="tile">
          <small>Repasadas</small>
          <b className="num">
            {seen.size}
            <span style={{ fontSize: '0.8rem', color: 'var(--muted)', letterSpacing: 0 }}> de 26</span>
          </b>
          <div className="tbar">
            <i style={{ width: `${(seen.size / TOTAL) * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="app-actions">
        <button type="button" className="icon-btn" onClick={() => go(current - 1)} disabled={current === 0} aria-label="Anterior">
          <IconArrowLeft />
        </button>
        <button type="button" className="btn btn-primary" data-playing={playing} onClick={toggleAudio}>
          {playing ? (
            <>
              <span className="eq" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              Reproduciendo…
            </>
          ) : (
            <>
              <IconPlay /> Escuchar
            </>
          )}
        </button>
        {current === TOTAL - 1 ? (
          <button type="button" className="icon-btn" onClick={() => navigate(href.quiz())} aria-label="Ir al reto">
            <IconArrowRight />
          </button>
        ) : (
          <button type="button" className="icon-btn" onClick={() => go(current + 1)} aria-label="Siguiente">
            <IconArrowRight />
          </button>
        )}
      </div>

      <section className="list">
        <div className="list-head">
          <h2>Todas las letras</h2>
          <a className="small link-plain" href={href.quiz()}>
            Hacer un reto
          </a>
        </div>
        <ul className="rows">
          {ALPHABET.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                className={`row${seen.has(c.id) ? ' seen' : ''}`}
                aria-current={i === current}
                onClick={() => go(i)}
              >
                <span className="row-dot">{c.letter}</span>
                <span>
                  <b>{c.word}</b>
                  <span className="rs">{c.pronunciation}</span>
                </span>
                <em>{seen.has(c.id) ? 'Repasada' : ''}</em>
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
