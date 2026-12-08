import { useState, type CSSProperties } from "react";
import { ALPHABET } from "../data/alphabet";
import { href } from "../lib/router";
import { play } from "../lib/audio";
import { useProgress } from "../lib/progress";
import { useReveal, useViewProgress } from "../lib/motion";
import { IconArrowRight, IconPlay } from "../components/Icons";
import {
  PhoneHome,
  PhoneLearn,
  PhoneQuiz,
  PhoneStreak,
} from "../components/Phones";
import { Deck } from "../components/Deck";
import { InstallButton, useInstalled } from "../components/Install";
import { Collapse, SpellRow, Strike } from "../components/Scroll";

const FAQ = [
  {
    q: "¿Qué es el alfabeto aeronáutico?",
    a: "Es el alfabeto radiotelefónico de la OTAN y la OACI: una palabra para cada letra (Alpha, Bravo, Charlie…) para deletrear sin confusiones por radio o teléfono. Lo usan pilotos, controladores, militares y centros de atención.",
  },
  {
    q: "¿Necesito internet?",
    a: "Solo la primera vez que la abres. Las 26 tarjetas, sus pictogramas y sus audios quedan guardados en tu dispositivo y después funciona en modo avión.",
  },
  {
    q: "¿Cómo la instalo en mi teléfono?",
    a: "En Android (Chrome) toca «Instalar» o el menú ⋮ › Instalar app. En iPhone (Safari) toca Compartir › Agregar a inicio. Se abre a pantalla completa, como cualquier app.",
  },
  {
    q: "¿Cómo funcionan los retos?",
    a: "Cada pregunta dura 30 segundos: por pronunciación, por letra o de oído. Cada acierto suma a tu racha. Al acertar puedes seguir o guardar la racha y retomarla después; un error o el tiempo agotado la terminan.",
  },
  {
    q: "¿Dónde se guarda mi progreso?",
    a: "En tu dispositivo, en el almacenamiento local del navegador: mejor racha, retos jugados y tarjetas repasadas. Nada sale de tu teléfono.",
  },
];

const SCREENS = [
  {
    Phone: PhoneLearn,
    to: href.learn(),
    label: "Aprender",
    title: "Tarjeta por tarjeta,",
    soft: "con su audio.",
  },
  {
    Phone: PhoneQuiz,
    to: href.quiz(),
    label: "Reto",
    title: "30 segundos",
    soft: "por pregunta.",
  },
  {
    Phone: PhoneStreak,
    to: href.quiz(),
    label: "Racha",
    title: "Sigue o guarda",
    soft: "para después.",
  },
  {
    Phone: PhoneHome,
    to: href.learn(),
    label: "Sin conexión",
    title: "Todo viaja",
    soft: "en la app.",
  },
];

const INSTALL = [
  { k: "Android", v: "En Chrome, toca «Instalar» o el menú ⋮ › Instalar app." },
  { k: "iPhone y iPad", v: "En Safari, toca Compartir › Agregar a inicio." },
  {
    k: "Escritorio",
    v: "En Chrome o Edge, usa el ícono de instalar de la barra de direcciones.",
  },
];

const BG_WORDS = ALPHABET.map((c) => c.word).join("  ");

const i = (n: number) => ({ "--i": n }) as CSSProperties;

export default function Home() {
  const { progress } = useProgress();
  const installed = useInstalled();
  const faq = installed ? FAQ.filter((f) => !f.q.includes("instalo")) : FAQ;
  const [spell, setSpell] = useState(() =>
    Math.floor(Math.random() * ALPHABET.length),
  );
  const card = ALPHABET[spell];
  const page = useReveal<HTMLDivElement>();
  const stepsRef = useViewProgress<HTMLOListElement>("--v", {
    from: 0.8,
    to: 0.55,
    through: true,
    speed: 7,
  });
  const openRef = useViewProgress<HTMLDivElement>("--v", {
    from: 1,
    to: 0.3,
    speed: 7,
  });
  const driftRef = useViewProgress<HTMLDivElement>("--v", {
    from: 1,
    to: 0,
    through: true,
    speed: 7,
  });

  const speak = (n = spell) => play(ALPHABET[n].audio);
  const nextSpell = () => {
    const n = (spell + 1) % ALPHABET.length;
    setSpell(n);
    speak(n);
  };

  return (
    <div className="screen home" ref={page}>
      <Deck
        hero={
          <>
            <h1 className="title-xl hero-title">
              <span className="line">Deletrea como piloto.</span>
              <span className="line soft">Sin errores por radio.</span>
            </h1>
            <div className="hero-bottom">
              <p className="lead">
                Phonexa te enseña las 26 palabras del alfabeto aeronáutico con
                su pronunciación y te pone a prueba con retos contrarreloj.
                Funciona sin conexión.
              </p>
              <div className="actions">
                <a className="btn btn-primary" href={href.learn()}>
                  Empezar a aprender
                </a>
                {installed ? (
                  <a className="link" href={href.quiz()}>
                    Hacer un reto
                  </a>
                ) : (
                  <InstallButton className="link" icon={false}>
                    Descargar la app
                  </InstallButton>
                )}
              </div>
            </div>
          </>
        }
      />

      {/* Pantallas */}
      <section className="section">
        <div className="section-head">
          <h2 className="title-lg" data-reveal>
            Cuatro pantallas. <span className="soft">Eso es toda la app.</span>
          </h2>
          <p className="small" data-reveal style={i(1)}>
            Sin anuncios y sin ruido. Cada pantalla te enseña o te pone a
            prueba.
          </p>
        </div>
        <div className="screens">
          {SCREENS.map(({ Phone, to, label, title, soft }, n) => (
            <figure key={label} data-reveal style={i(n)}>
              <a href={to} aria-label={`Abrir ${label}`}>
                <Phone />
              </a>
              <figcaption>
                <span>{label}</span>
                {title} <em className="soft">{soft}</em>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Phonexa deletreado, en horizontal */}
      <SpellRow />

      {/* Letra = palabra */}
      <section className="section spell">
        <div>
          <h2 className="title-md" data-reveal>
            Una letra, <span className="soft">una palabra.</span>
          </h2>
          <p className="lead" data-reveal style={i(1)}>
            Así se deletrea por radio: cada letra se dice con su palabra. Toca
            para escucharla o pasa a la siguiente.
          </p>
          <div className="spell-controls" data-reveal style={i(2)}>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => speak()}
            >
              <IconPlay /> Escuchar
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={nextSpell}
            >
              Siguiente letra <IconArrowRight />
            </button>
          </div>
        </div>
        <div
          className="spell-stage"
          aria-live="polite"
          data-reveal
          style={i(1)}
        >
          <div className="cell">
            <span className="spell-big" key={card.letter}>
              {card.letter}
            </span>
            <span className="label">la letra</span>
          </div>
          <span className="spell-op" aria-hidden="true">
            =
          </span>
          <div className="cell">
            <span className="spell-big ink" key={card.word}>
              {card.word}
            </span>
            <span className="label">se pronuncia «{card.pronunciation}»</span>
          </div>
        </div>
      </section>

      {/* Pasos, con línea que crece */}
      <section className="section steps-wrap">
        <div>
          <h2 className="title-md" data-reveal>
            Diez minutos al día.{" "}
            <span className="soft">Luego, de memoria.</span>
          </h2>
          <p className="lead" data-reveal style={i(1)}>
            Escucha, repite y ponte a prueba. La racha te dice cuándo ya lo
            dominas.
          </p>
        </div>
        <ol className="steps" ref={stepsRef}>
          <li data-reveal>
            <span className="n">1</span>
            <h3>Escucha las 26 palabras</h3>
            <span className="t">5 min</span>
            <p>
              Desliza las tarjetas: letra, palabra, cómo se pronuncia y su
              audio.
            </p>
          </li>
          <li data-reveal>
            <span className="n">2</span>
            <h3>Haz un reto</h3>
            <span className="t">3 min</span>
            <p>
              Responde por pronunciación, por letra o de oído antes de que se
              acabe el tiempo.
            </p>
          </li>
          <li data-reveal>
            <span className="n">3</span>
            <h3>Repasa lo que fallaste</h3>
            <span className="t">2 min</span>
            <p>
              Al terminar verás la respuesta correcta. Vuelve a su tarjeta y
              escúchala otra vez.
            </p>
          </li>
          <li className="end" data-reveal>
            <span className="n">●</span>
            <h3>Tu primera racha, hoy mismo.</h3>
          </li>
        </ol>
      </section>

      {/* Progreso, en un panel que se abre */}
      <section className="section open-wrap" style={{ paddingTop: 0 }}>
        <div className="open" ref={openRef}>
          <div className="open-bg" aria-hidden="true">
            <p>{BG_WORDS}</p>
            <p>{BG_WORDS}</p>
            <p>{BG_WORDS}</p>
          </div>
          <div className="open-content">
            <h2 className="title-lg">
              Tu progreso. <span className="soft">En este dispositivo.</span>
            </h2>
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
          </div>
        </div>
      </section>

      {/* Instalar, con teléfonos en paralaje (no aparece dentro de la app instalada) */}
      {!installed && (
        <section className="section install" style={{ paddingTop: 0 }}>
          <div>
            <h2 className="title-lg" data-reveal>
              Instálala. <span className="soft">Úsala en modo avión.</span>
            </h2>
            <p className="lead" data-reveal style={i(1)}>
              Se abre a pantalla completa desde tu pantalla de inicio, como
              cualquier app, y ocupa alrededor de un megabyte.
            </p>
            <ul className="lines install-list">
              {INSTALL.map((r, n) => (
                <li key={r.k} data-reveal style={i(n + 2)}>
                  <b>{r.k}</b>
                  <p>{r.v}</p>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: "1.75rem" }}>
              <InstallButton />
            </div>
          </div>
          <div className="drift" ref={driftRef}>
            <div className="drift-up">
              <PhoneHome />
            </div>
            <div className="drift-down">
              <PhoneLearn />
            </div>
          </div>
        </section>
      )}

      {/* Nunca */}
      <section className="section never" style={{ paddingTop: 0 }}>
        <div>
          <p className="small" data-reveal>
            Lo que Phonexa nunca hará
          </p>
          <p className="small" style={{ marginTop: "1rem" }} data-reveal>
            Es una app de estudio y nada más. Todo el contenido está dentro y tu
            progreso no sale de tu teléfono.
          </p>
        </div>
        <ul>
          <Strike>Mostrarte anuncios.</Strike>
          <Strike>Vender tus datos.</Strike>
          <Strike>Necesitar internet.</Strike>
          <Strike>Cobrarte por aprender.</Strike>
        </ul>
      </section>

      {/* Preguntas */}
      <section className="section faq" style={{ paddingTop: 0 }}>
        <h2 className="title-lg" data-reveal>
          Preguntas, <span className="soft">respondidas sin rodeos.</span>
        </h2>
        <div>
          {faq.map((f, n) => (
            <details key={f.q} data-reveal style={i(n)}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final: las pantallas se vuelven el ícono */}
      <section className="final">
        <Collapse />
        <h2 className="title-xl" data-reveal>
          Lista sin conexión.
          <br />
          <span className="soft">Tu próxima racha te espera.</span>
        </h2>
        <hr className="rule" />
        <div className="final-row">
          <p className="small">
            Gratis. Funciona en Android, iPhone y escritorio.
          </p>
          <div className="actions">
            <InstallButton />
            <a className="btn btn-outline" href={href.learn()}>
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
