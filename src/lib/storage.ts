/** Persistencia local (sustituye a AsyncStorage/Keychain). Sin cuentas: todo queda en el dispositivo. */
const PREFIX = 'phonexa:';

export function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function write<T>(key: string, value: T): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* almacenamiento lleno o bloqueado: la app sigue funcionando sin persistir */
  }
}

export type Progress = {
  /** Mejor racha histórica. */
  best: number;
  /** Racha guardada con «Guardar y salir», para retomarla. */
  saved: number;
  /** Partidas jugadas. */
  games: number;
  /** IDs de tarjetas ya repasadas en «Aprender». */
  seen: number[];
};

const DEFAULT_PROGRESS: Progress = { best: 0, saved: 0, games: 0, seen: [] };

export const loadProgress = (): Progress => ({ ...DEFAULT_PROGRESS, ...read('progress', DEFAULT_PROGRESS) });
export const saveProgress = (p: Progress): void => write('progress', p);
