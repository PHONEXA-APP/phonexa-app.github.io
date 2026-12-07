import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.png', 'icons/apple-touch-icon.png', 'fonts/*.ttf'],
      manifest: {
        name: 'PHONEXA',
        short_name: 'PHONEXA',
        description: 'Domina el Alfabeto Aeronáutico en tiempo récord',
        lang: 'es',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#0A4C40',
        theme_color: '#00BF63',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,ttf,json}'],
        navigateFallback: '/index.html',
        runtimeCaching: [
          {
            // Alfabeto completo: cache primero (cambia poco)
            urlPattern: ({ url }) => url.pathname === '/aeronautical-alphabet',
            handler: 'StaleWhileRevalidate',
            options: { cacheName: 'phonexa-alphabet' },
          },
          {
            // Imágenes SVG y audios de pronunciación
            urlPattern: ({ request }) => request.destination === 'image' || request.destination === 'audio',
            handler: 'CacheFirst',
            options: {
              cacheName: 'phonexa-media',
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 },
              rangeRequests: true,
            },
          },
        ],
      },
    }),
  ],
});
