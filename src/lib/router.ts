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

export function navigate(to: string, replace = false): void {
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
