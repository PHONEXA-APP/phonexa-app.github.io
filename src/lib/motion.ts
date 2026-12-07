import { useEffect, useRef, type RefObject } from 'react';

/**
 * Motor de animaciones ligadas al scroll, al estilo de la plantilla «Recents».
 *
 * Cada efecto es un «driver» que lee la posición de su elemento y escribe variables CSS
 * (`--p`, `--v`…). El CSS decide qué transformar con ellas; así no hay renders de React
 * por cada fotograma. Un solo `requestAnimationFrame` atiende a todos los drivers y se
 * detiene cuando ninguno sigue suavizando.
 */
type Driver = (dt: number) => boolean | void;

const drivers = new Set<Driver>();
let raf = 0;
let last = 0;

function tick(t: number) {
  const dt = Math.min(0.064, (t - last) / 1000 || 0.016);
  last = t;
  let busy = false;
  for (const d of drivers) if (d(dt)) busy = true;
  raf = busy ? requestAnimationFrame(tick) : 0;
}

export function kick(): void {
  if (!raf) {
    last = performance.now();
    raf = requestAnimationFrame(tick);
  }
}

if (typeof window !== 'undefined') {
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick);
}

export const reducedMotion = (): boolean =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const clamp = (v: number, a = 0, b = 1): number => Math.min(b, Math.max(a, v));

/** Suavizado exponencial independiente de los FPS. */
export function approach(cur: number, target: number, dt: number, speed = 10): number {
  if (reducedMotion()) return target;
  const next = cur + (target - cur) * (1 - Math.exp(-speed * dt));
  return Math.abs(next - target) < 0.0005 ? target : next;
}

/** Registra un driver mientras el componente está montado. */
export function useDriver(fn: Driver, deps: unknown[] = []): void {
  useEffect(() => {
    drivers.add(fn);
    kick();
    return () => {
      drivers.delete(fn);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Progreso suavizado (0→1) de un elemento al cruzar la ventana, escrito en una variable CSS.
 * `from` y `to` son la posición del borde superior del elemento, en fracciones de la
 * altura de la ventana, donde el progreso vale 0 y 1.
 */
export function useViewProgress<T extends HTMLElement>(
  name = '--v',
  {
    from = 1,
    to = 0.35,
    speed = 9,
    through = false,
  }: { from?: number; to?: number; speed?: number; through?: boolean } = {},
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const cur = useRef(-1);
  useDriver(dt => {
    const el = ref.current;
    if (!el) return;
    const vh = innerHeight;
    const r = el.getBoundingClientRect();
    // `through`: de 0 cuando el borde superior entra por `from` a 1 cuando el inferior pasa por `to`.
    const distance = through ? (from - to) * vh + r.height : (from - to) * vh;
    const target = clamp((from * vh - r.top) / distance);
    cur.current = cur.current < 0 ? target : approach(cur.current, target, dt, speed);
    el.style.setProperty(name, cur.current.toFixed(4));
    return cur.current !== target;
  });
  return ref;
}

/**
 * Aparición al entrar en pantalla: añade `.is-in` a los elementos con `data-reveal`
 * dentro del contenedor. El retraso escalonado lo da `--i` en el CSS.
 */
export function useReveal<T extends HTMLElement>(): RefObject<T | null> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = root.querySelectorAll<HTMLElement>('[data-reveal]');
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      items.forEach(el => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.12 },
    );
    items.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
  return ref;
}
