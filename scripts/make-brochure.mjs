/**
 * Renders the company brochure to PDF.
 *
 *   npm run build && npm run brochure
 *
 * Serves the built static files locally, prints /brochure-print/ to A4 with Playwright and writes
 * public/downloads/Tekfound-System-Company-Profile.pdf. Commit that file, then rebuild/redeploy.
 * Requires Playwright with Chromium (`npm i -D playwright && npx playwright install chromium`).
 */
import { createServer } from 'node:http';
import { mkdir, readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, extname, normalize } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const PORT = 4329;
const OUT = 'public/downloads/Tekfound-System-Company-Profile.pdf';

// With the Vercel adapter the static pages are in dist/client/; without an adapter, in dist/.
const ROOT = ['dist/client', 'dist'].find((d) => existsSync(join(d, 'brochure-print/index.html')));
if (!ROOT) {
  console.error('Built site not found — run `npm run build` first.');
  process.exit(1);
}

// Minimal static file server for the build output (avoids depending on `astro preview`).
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
};
const server = createServer(async (req, res) => {
  try {
    let p = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^([/\\])+/, '');
    if (p.includes('..')) throw new Error('bad path');
    let file = join(ROOT, p);
    if (!existsSync(file) || (await stat(file)).isDirectory()) file = join(file, 'index.html');
    res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
    res.end(await readFile(file));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
const url = `http://127.0.0.1:${PORT}/brochure-print/`;

try {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await mkdir('public/downloads', { recursive: true });
  await page.pdf({ path: OUT, format: 'A4', printBackground: true, preferCSSPageSize: true });
  await browser.close();
  console.log(`Brochure written to ${OUT}`);
} finally {
  server.close();
}
