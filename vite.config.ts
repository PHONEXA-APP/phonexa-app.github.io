import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

// Ruta base del despliegue: «/» en https://phonexa-app.github.io; otra solo si se publica en un subdirectorio.
const base = process.env.VITE_BASE ?? '/';

export default defineConfig({
  base,
  plugins: [
    react(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'brand/*.svg'],
      manifest: {
        id: base,
        name: 'Phonexa · Alfabeto aeronáutico',
        short_name: 'Phonexa',
        description:
          'Aprende el alfabeto aeronáutico OTAN/OACI con tarjetas, pronunciación en audio y retos contrarreloj. Para estudiantes de aviación y control de tránsito aéreo. Funciona sin conexión.',
        lang: 'es-MX',
        dir: 'ltr',
        start_url: base,
        scope: base,
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#ffffff',
        theme_color: '#ffffff',
        categories: ['education'],
        icons: [
          { src: 'pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: 'maskable-icon-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Todo el contenido (tarjetas, íconos, audios y fuentes) se precachea en la instalación:
        // la app no hace ninguna petición de red después de la primera visita.
        globPatterns: ['**/*.{js,css,html,svg,png,webp,ico,mp3,woff2,webmanifest}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
        // Controla la página desde la primera visita, para que funcione offline sin recargar.
        clientsClaim: true,
      },
    }),
  ],
});
