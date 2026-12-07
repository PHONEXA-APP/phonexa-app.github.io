/**
 * Reproductor único: evita que se encimen pronunciaciones (antes `react-native-sound`).
 *
 * Los MP3 se leen con `fetch` y se reproducen desde una URL `blob:`. Así funcionan sin
 * conexión: `<audio src="…mp3">` pide rangos de bytes (Range) que el precache del service
 * worker no atiende, mientras que un `fetch` normal sí se sirve desde el precache.
 */
let current: HTMLAudioElement | null = null;
let token = 0;
const blobs = new Map<string, Promise<string>>();

function load(src: string): Promise<string> {
  let url = blobs.get(src);
  if (!url) {
    url = fetch(src)
      .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.blob();
      })
      .then(b => URL.createObjectURL(b));
    url.catch(() => blobs.delete(src));
    blobs.set(src, url);
  }
  return url;
}

export function play(src: string, onEnd?: () => void): void {
  stop();
  const mine = ++token;
  load(src)
    .then(url => {
      if (mine !== token) return; // otra reproducción empezó mientras cargaba
      const audio = new Audio(url);
      current = audio;
      const done = () => {
        if (current === audio) current = null;
        onEnd?.();
      };
      audio.addEventListener('ended', done, { once: true });
      audio.addEventListener('error', done, { once: true });
      return audio.play().catch(done);
    })
    .catch(() => {
      if (mine === token) onEnd?.();
    });
}

export function stop(): void {
  token++;
  if (current) {
    current.pause();
    current = null;
  }
}
