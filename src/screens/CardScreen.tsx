import { useCallback, useEffect, useRef, useState } from 'react';
import Screen from '../components/Screen';
import HeaderDos from '../components/HeaderDos';
import { VolumeIcon } from '../components/Icons';
import { clearAlphabetCache, fetchAlphabet } from '../api/alphabetService';
import type { AlphabetCard } from '../types/alphabet';

export default function CardScreen() {
  const [cards, setCards] = useState<AlphabetCard[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [playing, setPlaying] = useState<number | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const load = useCallback(async (force = false) => {
    setLoading(true);
    setError(false);
    try {
      setCards(await fetchAlphabet(force));
    } catch {
      setError(true);
      setCards([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    return () => audioRef.current?.pause();
  }, [load]);

  const play = (card: AlphabetCard) => {
    if (playing !== null || !card.audioUrl) return;
    const audio = new Audio(card.audioUrl);
    audioRef.current = audio;
    setPlaying(card.id);
    const done = () => setPlaying(null);
    audio.onended = done;
    audio.onerror = done;
    audio.play().catch(done);
  };

  return (
    <Screen>
      <HeaderDos />
      <main className="content">
        <h1 className="section-title">Alfabeto Aeronáutico</h1>
        {loading ? (
          <div className="loader"><div className="spinner" /><p>Cargando alfabeto...</p></div>
        ) : error || cards.length === 0 ? (
          <div className="loader">
            <p>No se pudieron cargar los datos del alfabeto</p>
            <button className="btn btn--ghost" onClick={() => { clearAlphabetCache(); load(true); }}>Reintentar</button>
          </div>
        ) : (
          <div className="carousel" tabIndex={0} aria-label="Tarjetas del alfabeto">
            {cards.map(card => (
              <article key={card.id} className="alpha-card">
                <div className="alpha-card__img">
                  <img src={card.imageUrl} alt={`Bandera ${card.text}`} loading="lazy" />
                </div>
                <div className="alpha-card__letter">{card.text.charAt(0)}</div>
                <div className="alpha-card__code">{card.text}</div>
                <div className="alpha-card__pron">{card.pronunciation}</div>
                {card.audioUrl && (
                  <button
                    className={`alpha-card__audio${playing === card.id ? ' is-playing' : ''}`}
                    disabled={playing !== null && playing !== card.id}
                    onClick={() => play(card)}
                  >
                    <VolumeIcon /> {playing === card.id ? 'Reproduciendo...' : 'Reproducir Pronunciación'}
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </main>
    </Screen>
  );
}
