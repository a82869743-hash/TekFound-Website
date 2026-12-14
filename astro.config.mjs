// @ts-check
import { defineConfig, envField } from 'astro/config';
import vercel from '@astrojs/vercel';
import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';

/** Response headers added to every Vercel deployment (security + caching). */
const HEADERS = [
  {
    src: '^/(.*)$',
    headers: {
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'SAMEORIGIN',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
    },
  },
  { src: '^/videos/(.*)$', headers: { 'Cache-Control': 'public, max-age=604800, stale-while-revalidate=86400' } },
  { src: '^/downloads/(.*)$', headers: { 'Cache-Control': 'public, max-age=86400, must-revalidate' } },
  { src: '^/brochure-print(/.*)?$', headers: { 'X-Robots-Tag': 'noindex, nofollow' } },
];

/**
 * Writes HEADERS into Vercel's Build Output config after the adapter has generated it,
 * so they apply to static files as well as the contact function.
 * @returns {import('astro').AstroIntegration}
 */
function vercelHeaders() {
  return {
    name: 'tekfound:vercel-headers',
    hooks: {
      'astro:build:done': async ({ logger }) => {
        const file = new URL('./.vercel/output/config.json', import.meta.url);
        if (!existsSync(file)) return;
        const config = JSON.parse(await readFile(file, 'utf8'));
        const at = config.routes.findIndex((r) => r.handle === 'filesystem');
        config.routes.splice(at === -1 ? 0 : at, 0, ...HEADERS.map((h) => ({ ...h, continue: true })));
        await writeFile(file, JSON.stringify(config, null, '\t'));
        logger.info(`added ${HEADERS.length} header rules to .vercel/output/config.json`);
      },
    },
  };
}

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Production domain — used for canonical URLs, Open Graph tags and the sitemap.
  site: 'https://tekfound.com',
  trailingSlash: 'always',

  // Every page is pre-rendered to static HTML. Only /api/contact/ (the inquiry form)
  // runs as a Vercel Function — it opts out with `export const prerender = false`.
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: false },
    maxDuration: 15,
  }),
  integrations: [vercelHeaders()],

  // Server-only settings for the inquiry form, read at runtime from Vercel → Settings → Environment Variables.
  env: {
    schema: {
      RESEND_API_KEY: envField.string({ context: 'server', access: 'secret', optional: true }),
      CONTACT_TO_EMAIL: envField.string({ context: 'server', access: 'secret', optional: true, default: 'info@tekfound.com' }),
      CONTACT_FROM_EMAIL: envField.string({
        context: 'server',
        access: 'secret',
        optional: true,
        default: 'Tekfound Website <onboarding@resend.dev>',
      }),
    },
  },

  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  image: {
    // Only local images are used; they are optimised to WebP at build time.
    domains: [],
  },
  compressHTML: true,
});
