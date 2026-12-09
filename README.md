<div align="center">

<img src="public/pwa-192x192.png" width="88" alt="Phonexa">

# PHONEXA PWA

Aprende el alfabeto aeronáutico OTAN/OACI (Alfa, Bravo, Charlie…) con tarjetas, audio y retos contrarreloj.

</div>

![Capturas de Phonexa](docs/screenshots.png)

Phonexa es una app para estudiantes de aviación y de control de tránsito aéreo. Enseña las 26 palabras que se usan para deletrear por radio, con su pronunciación y su audio, y te pone a prueba con retos de 30 segundos por pregunta.

Es una Progressive Web App: se instala desde el navegador en Android, iPhone o computadora y funciona sin conexión. El progreso (mejor racha, retos, aciertos y tarjetas repasadas) se guarda solo en el dispositivo.

Sitio: https://phonexa-app.github.io/

## Tecnologías

React 19, TypeScript y Vite. El modo offline lo da `vite-plugin-pwa` (Workbox), que guarda en caché la app, los pictogramas y los audios en la primera visita. No hay backend.

Algunas notas:

- Los MP3 se cargan con `fetch` y se reproducen desde una URL `blob:`, porque `<audio>` pide rangos de bytes que la caché del service worker no responde (`src/lib/audio.ts`).
- Las animaciones de scroll escriben variables CSS desde un solo `requestAnimationFrame` (`src/lib/motion.ts`).
- Router por hash y estado con Context; el progreso va en `localStorage`.

## Desarrollo

Necesitas Node.js 20 o superior.

```sh
npm install
npm run dev       # http://localhost:5173
npm run build     # compila en dist/
npm run preview   # sirve dist/ para probar la instalación y el modo offline
```

`VITE_BASE` define la ruta base si la app se publica en un subdirectorio (por ejemplo `/phonexa/`). En https://phonexa-app.github.io es `/`.

## Despliegue

`.github/workflows/deploy.yml` publica en GitHub Pages con cada push a `main` (Settings › Pages › Source: GitHub Actions). Como el repo se llama `phonexa-app.github.io` (o si se configura un dominio propio), la app se publica en la raíz `/`; en otro repo usaría `/<nombre-del-repo>/`.

## Estructura

```
public/alphabet/   pictogramas (SVG) y audios (MP3) de las 26 letras
public/brand/      logo
src/data/          las 26 tarjetas
src/lib/           retos, audio, router, progreso, animaciones, instalación
src/screens/       Inicio, Aprender, Reto, Resultado, Acerca
src/components/    layout, maquetas de teléfono, íconos
```

## Equipo

Hecho por [Leonardo Martínez M.](https://github.com/Leonardo-Martinez-M), con la colaboración de mis compañeros [@IngEsau](https://github.com/IngEsau) e [@IngGabrielGonzalez99](https://github.com/IngGabrielGonzalez99).

## Créditos

- Tipografía Host Grotesk (SIL Open Font License).
- El diseño y las animaciones toman como referencia la plantilla «Recents» de Framer.
