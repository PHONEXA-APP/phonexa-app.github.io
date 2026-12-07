import { useEffect } from 'react';
import { Layout } from './components/Layout';
import { UpdateToast } from './components/UpdateToast';
import { useRoute } from './lib/router';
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

export default function App() {
  const route = useRoute();

  useEffect(() => {
    document.title = TITLES[route.name];
    stop();
    window.scrollTo({ top: 0 });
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
