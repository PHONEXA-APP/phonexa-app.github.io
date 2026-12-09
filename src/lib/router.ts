import { useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

/**
 * Router mínimo basado en hash (#/aprender/3). Funciona en cualquier hosting estático
 * y dentro del service worker sin configurar reescrituras en el servidor.
 */
export type Route =
  | { name: 'home' }
  | { name: 'learn'; index: number }
  | { name: 'quiz'; resume: boolean }
  | { name: 'result' }
  | { name: 'about' };

export function parse(hash: string): Route {
  const parts = hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  switch (parts[0]) {
    case 'aprender': {
      const n = Number(parts[1]);
      return { name: 'learn', index: Number.isInteger(n) && n >= 1 && n <= 26 ? n - 1 : 0 };
    }
    case 'reto':
      return { name: 'quiz', resume: parts[1] === 'continuar' };
    case 'resultado':
      return { name: 'result' };
    case 'acerca':
      return { name: 'about' };
    default:
      return { name: 'home' };
  }
}

export const href = {
  home: '#/',
  learn: (i?: number) => (i === undefined ? '#/aprender' : `#/aprender/${i + 1}`),
  quiz: (resume = false) => (resume ? '#/reto/continuar' : '#/reto'),
  result: '#/resultado',
  about: '#/acerca',
};

/**
 * Cómo debe quedar el scroll tras el próximo cambio de pantalla:
 * - 'top': se abrió desde un enlace o botón de la página.
 * - 'restore': atrás/adelante del navegador o del teléfono, o la barra de pestañas:
 *   se vuelve al punto donde se dejó esa pantalla.
 */
export type ScrollMode = 'top' | 'restore';
let pendingMode: ScrollMode | null = null;
let lastMode: ScrollMode = 'top';

/** Se llama justo antes de cambiar de pantalla, con el scroll aún intacto. */
export const routeHooks: { beforeChange?: () => void } = {};

/** Modo de la última navegación (se fija en cada cambio de hash). */
export const lastScrollMode = (): ScrollMode => lastMode;

if (typeof document !== 'undefined') {
  document.addEventListener(
    'click',
    e => {
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!a || a.getAttribute('href') === location.hash) return;
      pendingMode = a.closest('[data-keep-scroll]') ? 'restore' : 'top';
    },
    true,
  );
}

export function navigate(to: string, replace = false): void {
  pendingMode = 'top';
  if (replace) {
    history.replaceState(null, '', to);
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    location.hash = to;
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parse(location.hash));
  useEffect(() => {
    const onChange = () => {
      routeHooks.beforeChange?.();
      lastMode = pendingMode ?? 'restore';
      pendingMode = null;
      const next = parse(location.hash);
      const swap = () => flushSync(() => setRoute(next));
      // Transición suave entre pantallas cuando el navegador la soporta.
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (document.startViewTransition && !reduce) document.startViewTransition(swap);
      else swap();
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
