// Genera los íconos PNG de la PWA a partir de public/favicon.svg usando Chromium (Playwright).
// Uso: npm run icons
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

// Requiere Playwright con Chromium instalado (npx playwright install chromium).
const { chromium } = createRequire(import.meta.url)('playwright');

const root = new URL('../public/', import.meta.url);
const svg = await readFile(new URL('favicon.svg', root), 'utf8');
const uri = `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;

const targets = [
  { file: 'pwa-192.png', size: 192, pad: 0, bg: 'transparent' },
  { file: 'pwa-512.png', size: 512, pad: 0, bg: 'transparent' },
  // Maskable: el sistema recorta en círculo/squircle; el dibujo queda en la zona segura (80%).
  { file: 'pwa-maskable-512.png', size: 512, pad: 0.1, bg: '#00a957', square: true },
  { file: 'apple-touch-icon.png', size: 180, pad: 0, bg: '#00a957', square: true },
];

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const t of targets) {
  await page.setViewportSize({ width: t.size, height: t.size });
  const inner = t.size * (1 - t.pad * 2);
  const img = t.square
    ? `<div style="width:${inner}px;height:${inner}px;background:url(${uri}) center/112% no-repeat"></div>`
    : `<img src="${uri}" width="${inner}" height="${inner}">`;
  await page.setContent(
    `<body style="margin:0;width:${t.size}px;height:${t.size}px;display:grid;place-items:center;background:${t.bg}">${img}</body>`,
  );
  await page.screenshot({ path: fileURLToPath(new URL(t.file, root)), omitBackground: t.bg === 'transparent' });
  console.log('✓', t.file);
}
await browser.close();
