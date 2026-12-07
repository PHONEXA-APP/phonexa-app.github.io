<div align="center">

<img src="public/pwa-192x192.png" width="88" alt="Phonexa">

# PHONEXA · PWA

**Aprende el alfabeto aeronáutico OTAN/OACI — Alfa, Bravo, Charlie… — con tarjetas, audio y retos contrarreloj.**

Pensada para estudiantes de aviación y de control de tránsito aéreo · Progressive Web App · offline-first

</div>

![Capturas de Phonexa](docs/screenshots.png)

## Qué es

PHONEXA ayuda a memorizar las 26 palabras del alfabeto radiotelefónico que usan pilotos y controladores para deletrear por radio sin errores (OTAN/OACI). Corre en cualquier navegador, se instala en Android, iOS y escritorio sin pasar por una tienda y funciona en modo avión.

- **Aprender:** tarjetas deslizables con la letra, la palabra, cómo se pronuncia, su pictograma y su audio.
- **Retos:** 30 s por pregunta, por pronunciación, por letra o de oído. Cada acierto suma a la racha; tras acertar puedes seguir o *guardar y salir* (15 s para decidir) y retomarla después.
- **Progreso local:** mejor racha, retos jugados y tarjetas repasadas, guardados solo en el dispositivo.
- **Instalable y 100 % offline:** todo el contenido viaja con la app.

## Decisiones técnicas

- **Offline-first.** `vite-plugin-pwa` genera un service worker que precachea HTML, JS, CSS, fuente, 26 SVG y 26 MP3. Con `clientsClaim`, funciona sin conexión desde la primera visita.
- **Audio sin red.** `<audio src="*.mp3">` hace peticiones *Range* que el precache no atiende; por eso los MP3 se leen con `fetch` (servido desde el precache) y se reproducen desde una URL `blob:` (`src/lib/audio.ts`).
- **Retos generados en el dispositivo.** Una respuesta correcta y tres distractores, sin repetir tarjetas en la ronda (`src/lib/quiz.ts`).
- **Animaciones ligadas al scroll.** Un solo `requestAnimationFrame` escribe variables CSS (`src/lib/motion.ts`) y el CSS las convierte en transformaciones: mazo de pantallas fijo en el hero, fila horizontal, línea que crece, panel que se abre, tachado progresivo y pantallas que se vuelven el ícono. Transiciones entre pantallas con la View Transitions API.
- **Ligera.** Sin router ni gestor de estado externos: router por hash (`src/lib/router.ts`), Context para el progreso y `localStorage` para persistir.
- **Accesible.** Teclado (← → y espacio en tarjetas; 1–4 y Enter en retos), foco visible, `aria-live` en temporizadores y resultados, modo oscuro y `prefers-reduced-motion`.
- **Diseño verde y blanco** inspirado en la plantilla «Recents» de Framer: Host Grotesk con interletrado negativo, titulares en dos tonos, cifras grandes, botones píldora, maquetas de teléfono y una tarjeta protagonista con el degradado del logo (`#3DDC84` → `#16A35F` → `#0B4D36`).

## Puesta en marcha

Requiere **Node.js 20 o superior**.

```sh
npm install
npm run dev       # servidor de desarrollo en http://localhost:5173
```

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Verificación de tipos + build de producción en `dist/` (incluye el service worker) |
| `npm run preview` | Sirve `dist/` en `http://localhost:4173` para probar la instalación y el modo offline |

### Variable de entorno (opcional)

Copia `.env.example` a `.env`:

| Variable | Descripción | Por defecto |
| --- | --- | --- |
| `VITE_BASE` | Ruta base si se publica en un subdirectorio (p. ej. `/PHONEXA-PWA/`) | `/` |

## Despliegue

- **GitHub Pages (incluido):** `.github/workflows/deploy.yml` compila y publica en cada push a `main`. Solo activa *Settings › Pages › Source = GitHub Actions*. La URL queda en `https://leonardo-martinez-m.github.io/PHONEXA-PWA/`.
- **Cloudflare Pages / Netlify / Vercel:** comando `npm run build`, carpeta `dist`. `public/_headers` evita que el CDN cachee `sw.js` y el manifiesto, para que las actualizaciones lleguen (la app muestra un aviso *Actualizar*).

### Instalar la app

- **Android / Chrome:** botón *Instalar* en la app o menú ⋮ › *Instalar aplicación*.
- **iOS / Safari:** Compartir › *Agregar a pantalla de inicio*.

## Estructura

```
.github/workflows/deploy.yml   # build + publicación en GitHub Pages
public/
  alphabet/icons/*.svg         # 26 pictogramas
  alphabet/sounds/*.mp3        # 26 pronunciaciones
  brand/                       # logo de Phonexa (maestros SVG)
  favicon.ico, favicon.svg     # favicon (versión de trazo grueso para tamaños pequeños)
  pwa-*.png, maskable-*.png    # íconos de la PWA (círculo y maskable a sangre)
  apple-touch-icon.png         # ícono de iOS
  _headers                     # caché del CDN
src/
  data/alphabet.ts             # las 26 tarjetas
  lib/                         # quiz, audio, router, progreso, animaciones, instalación
  screens/                     # Inicio, Aprender, Reto, Resultado, Acerca
  components/                  # Layout, mazo del hero, efectos de scroll, maquetas, íconos
  config.ts                    # autor y colaboradores
```

## 👥 Equipo y agradecimientos

Diseñado y desarrollado por **[Leonardo Martínez M.](https://github.com/Leonardo-Martinez-M)**, con la valiosa ayuda de mis compañeros de trabajo, que colaboraron en el desarrollo de PHONEXA:

- **[@IngEsau](https://github.com/IngEsau)**
- **[@IngGabrielGonzalez99](https://github.com/IngGabrielGonzalez99)**

¡Gracias por su apoyo! 🙌

## Créditos

- Tipografía Host Grotesk (SIL Open Font License), vía Fontsource.
- Estructura visual y animaciones inspiradas en la plantilla «Recents» de Framer.
