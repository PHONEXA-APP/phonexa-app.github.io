import { useEffect, useLayoutEffect, useRef } from 'react';
import { Layout } from './components/Layout';
import { UpdateToast } from './components/UpdateToast';
import { lastScrollMode, routeHooks, useRoute } from './lib/router';
import { ProgressProvider } from './lib/progress';
import { stop } from './lib/audio';
import Home from './screens/Home';
import Learn from './screens/Learn';
import Quiz from './screens/Quiz';
import Result from './screens/Result';
import About from './screens/About';

const TITLES: Record<string, string> = {
  home: 'Phonexa · Alfabeto aeronáutico',
  learn: 'Aprender · Phonexa',
  quiz: 'Reto · Phonexa',
  result: 'Resultado · Phonexa',
  about: 'Acerca del proyecto · Phonexa',
};

/** Pantallas que siempre empiezan arriba (un reto o un resultado nuevos). */
const ALWAYS_TOP = new Set(['quiz', 'result']);
const KEY = 'phonexa:scroll';

const loadPositions = (): Record<string, number> => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
};

/** Vuelve al punto guardado; reintenta mientras la página aún no tiene altura suficiente. */
function restoreTo(y: number) {
  let tries = 0;
  const go = () => {
    window.scrollTo({ top: y, behavior: 'instant' });
    if (Math.abs(window.scrollY - y) > 2 && tries++ < 20) requestAnimationFrame(go);
  };
  go();
}

export default function App() {
  const route = useRoute();
  const positions = useRef(loadPositions());
  const current = useRef(route.name);

  const frozen = useRef(false);

  // Recuerda dónde se quedó el scroll de cada pantalla.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    const save = () => {
      positions.current[current.current] = window.scrollY;
      try {
        sessionStorage.setItem(KEY, JSON.stringify(positions.current));
      } catch {
        /* sin persistencia */
      }
    };
    // Al cambiar de pantalla: guardar el punto exacto y no registrar el salto del cambio.
    routeHooks.beforeChange = () => {
      if (!frozen.current) save();
      frozen.current = true;
    };
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!frozen.current) save();
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      routeHooks.beforeChange = undefined;
    };
  }, []);

  useLayoutEffect(() => {
    current.current = route.name;
    document.title = TITLES[route.name];
    stop();
    const mode = lastScrollMode();
    const saved = positions.current[route.name];
    if (mode === 'restore' && saved && !ALWAYS_TOP.has(route.name)) restoreTo(saved);
    else window.scrollTo({ top: 0, behavior: 'instant' });
    const t = window.setTimeout(() => (frozen.current = false), 500);
    return () => window.clearTimeout(t);
  }, [route.name]);

  return (
    <ProgressProvider>
      <Layout route={route}>
        {route.name === 'home' && <Home />}
        {route.name === 'learn' && <Learn index={route.index} />}
        {route.name === 'quiz' && <Quiz key={String(route.resume) + location.hash} resume={route.resume} />}
        {route.name === 'result' && <Result />}
        {route.name === 'about' && <About />}
      </Layout>
      <UpdateToast />
    </ProgressProvider>
  );
}
