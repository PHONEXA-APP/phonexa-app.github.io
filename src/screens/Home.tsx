import { useState } from 'react';
import { ALPHABET } from '../data/alphabet';
import { href } from '../lib/router';
import { play } from '../lib/audio';
import { useProgress } from '../lib/progress';
import { useInstallPrompt } from '../lib/install';
import { IconArrowRight, IconDownload, IconPlay } from '../components/Icons';
import { PhoneHome, PhoneLearn, PhoneQuiz, PhoneStreak } from '../components/Phones';

const FAQ = [
  {
    q: '¿Qué es el alfabeto aeronáutico?',
    a: 'Es el alfabeto radiotelefónico de la OTAN y la OACI: una palabra para cada letra (Alfa, Bravo, Charlie…) para deletrear sin confusiones por radio o teléfono. Lo usan pilotos, controladores, militares y centros de atención.',
  },
  {
    q: '¿Necesito internet o una cuenta?',
    a: 'No. Las 26 tarjetas, sus íconos y sus audios vienen dentro de la app. Después de la primera visita funciona en modo avión y no pide registro.',
  },
  {
    q: '¿Cómo la instalo en mi teléfono?',
    a: 'En Android (Chrome) toca «Instalar» o el menú ⋮ › Instalar app. En iPhone (Safari) toca Compartir › Agregar a inicio. Se abre a pantalla completa, como cualquier app.',
  },
  {
    q: '¿Cómo funcionan los retos?',
    a: 'Cada pregunta dura 30 segundos: por pronunciación, por letra o de oído. Cada acierto suma a tu racha. Al acertar puedes seguir o guardar la racha y retomarla después; un error o el tiempo agotado la terminan.',
  },
  {
    q: '¿Dónde se guarda mi progreso?',
    a: 'Solo en tu dispositivo (almacenamiento local del navegador): mejor racha, partidas y tarjetas repasadas. Nada sale de tu teléfono.',
  },
];

export default function Home() {
  const { progress } = useProgress();
  const { canInstall, install } = useInstallPrompt();
  const [spell, setSpell] = useState(() => Math.floor(Math.random() * ALPHABET.length));
  const card = ALPHABET[spell];
  const base = import.meta.env.BASE_URL;

  const speak = (i = spell) => play(ALPHABET[i].audio);
  const nextSpell = () => {
    const i = (spell + 1) % ALPHABET.length;
    setSpell(i);
    speak(i);
  };

  return (
    <div className="screen">
      {/* Hero */}
      <section className="hero">
        <div className="hero-copy">
          <h1 className="title-xl">
            Deletrea como piloto.
            <br />
            <span className="soft">Sin errores por radio.</span>
          </h1>
          <div className="hero-bottom">
            <p className="lead">
              Phonexa te enseña las 26 palabras del alfabeto aeronáutico con su pronunciación y te pone a prueba con
              retos contrarreloj. Sin cuentas y sin conexión.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={href.learn()}>
                Empezar a aprender
              </a>
              <a className="link" href={href.quiz()}>
                Hacer un reto
              </a>
            </div>
          </div>
        </div>

        <div className="fan" style={{ marginTop: '2rem' }}>
          <span className="fan-caption">
            <img src={`${base}favicon.svg`} alt="" width={18} height={18} />
            Aprender
          </span>
          <PhoneLearn />
          <PhoneQuiz />
          <PhoneStreak />
          <PhoneHome />
        </div>
      </section>

      {/* Pantallas */}
      <section className="section">
        <div className="section-head">
          <h2 className="title-lg">
            Dos modos. <span className="soft">Eso es toda la app.</span>
          </h2>
          <p className="small">Sin anuncios, sin cuentas y sin ruido. Cada pantalla te enseña o te pone a prueba.</p>
        </div>
        <div className="screens">
          <figure>
            <a href={href.learn()} aria-label="Abrir Aprender">
              <PhoneLearn />
            </a>
            <figcaption>
              <span>Aprender</span>
              Tarjeta por tarjeta, <span className="soft" style={{ display: 'inline', fontSize: 'inherit' }}>con su audio.</span>
            </figcaption>
          </figure>
          <figure>
            <a href={href.quiz()} aria-label="Abrir Reto">
              <PhoneQuiz />
            </a>
            <figcaption>
              <span>Reto</span>
              30 segundos <span className="soft" style={{ display: 'inline', fontSize: 'inherit' }}>por pregunta.</span>
            </figcaption>
          </figure>
          <figure>
            <a href={href.quiz()} aria-label="Abrir Reto">
              <PhoneStreak />
            </a>
            <figcaption>
              <span>Racha</span>
              Sigue o guarda <span className="soft" style={{ display: 'inline', fontSize: 'inherit' }}>para después.</span>
            </figcaption>
          </figure>
          <figure>
            <a href={href.home} aria-label="Inicio">
              <PhoneHome />
            </a>
            <figcaption>
              <span>Sin conexión</span>
              Todo viaja <span className="soft" style={{ display: 'inline', fontSize: 'inherit' }}>en la app.</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Letra = palabra */}
      <section className="section spell">
        <div>
          <h2 className="title-md">
            Una letra, <span className="soft">una palabra.</span>
          </h2>
          <p className="lead">
            Así se deletrea por radio: cada letra se dice con su palabra. Toca para escucharla o pasa a la siguiente.
          </p>
          <div className="spell-controls">
            <button type="button" className="btn btn-outline" onClick={() => speak()}>
              <IconPlay /> Escuchar
            </button>
            <button type="button" className="btn btn-outline" onClick={nextSpell}>
              Siguiente letra <IconArrowRight />
            </button>
          </div>
        </div>
        <div className="spell-stage" aria-live="polite">
          <div className="cell">
            <span className="spell-big">{card.letter}</span>
            <span className="label">la letra</span>
          </div>
          <span className="spell-op" aria-hidden="true">
            =
          </span>
          <div className="cell">
            <span className="spell-big ink">{card.word}</span>
            <span className="label">se pronuncia «{card.pronunciation}»</span>
          </div>
        </div>
      </section>

      {/* Pasos */}
      <section className="section steps-wrap">
        <div>
          <h2 className="title-md">
            Diez minutos al día. <span className="soft">Luego, de memoria.</span>
          </h2>
          <p className="lead">Escucha, repite y ponte a prueba. La racha te dice cuándo ya lo dominas.</p>
        </div>
        <ol className="steps">
          <li>
            <span className="n">1</span>
            <h3>Escucha las 26 palabras</h3>
            <span className="t">5 min</span>
            <p>Desliza las tarjetas: letra, palabra, cómo se pronuncia y su audio.</p>
          </li>
          <li>
            <span className="n">2</span>
            <h3>Haz un reto</h3>
            <span className="t">3 min</span>
            <p>Responde por pronunciación, por letra o de oído antes de que se acabe el tiempo.</p>
          </li>
          <li>
            <span className="n">3</span>
            <h3>Repasa lo que fallaste</h3>
            <span className="t">2 min</span>
            <p>Al terminar verás la respuesta correcta. Vuelve a su tarjeta y escúchala otra vez.</p>
          </li>
          <li className="end">
            <span className="n">●</span>
            <h3>Tu primera racha, hoy mismo.</h3>
          </li>
        </ol>
      </section>

      {/* Progreso */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-head">
          <h2 className="title-lg">
            Tu progreso. <span className="soft">En este dispositivo.</span>
          </h2>
          <p className="small">Se guarda solo en tu teléfono, sin cuentas ni servidores.</p>
        </div>
        <div className="stats">
          <div className="stat">
            <b className="num">
              {progress.seen.length}
              <small>/26</small>
            </b>
            <span>tarjetas repasadas</span>
          </div>
          <div className="stat">
            <b className="num">{progress.best}</b>
            <span>mejor racha</span>
          </div>
          <div className="stat">
            <b className="num">{progress.games}</b>
            <span>retos jugados</span>
          </div>
          <div className="stat">
            <b className="num">0</b>
            <span>conexión necesaria</span>
          </div>
        </div>
      </section>

      {/* Nunca */}
      <section className="section never" style={{ paddingTop: 0 }}>
        <div>
          <p className="small">Lo que Phonexa nunca hará</p>
          <p className="small" style={{ marginTop: '1rem' }}>
            Es una app de estudio y nada más. Todo el contenido está dentro y tu progreso no sale de tu teléfono.
          </p>
        </div>
        <ul>
          <li>Pedirte una cuenta.</li>
          <li>Mostrarte un anuncio.</li>
          <li>Vender tus datos.</li>
          <li>Necesitar internet.</li>
        </ul>
      </section>

      {/* Preguntas */}
      <section className="section faq" style={{ paddingTop: 0 }}>
        <h2 className="title-lg">
          Preguntas, <span className="soft">respondidas sin rodeos.</span>
        </h2>
        <div>
          {FAQ.map(f => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final */}
      <section className="final">
        <h2 className="title-xl">
          Lista sin conexión.
          <br />
          <span className="soft">Tu próxima racha te espera.</span>
        </h2>
        <hr className="rule" />
        <div className="final-row">
          <p className="small">Gratis, sin cuentas. Funciona en Android, iPhone y escritorio.</p>
          <div className="actions">
            {canInstall && (
              <button type="button" className="btn btn-primary" onClick={install}>
                <IconDownload /> Instalar app
              </button>
            )}
            <a className={`btn ${canInstall ? 'btn-outline' : 'btn-primary'}`} href={href.learn()}>
              Empezar a aprender
            </a>
            <a className="link" href={href.about}>
              Sobre el proyecto
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
