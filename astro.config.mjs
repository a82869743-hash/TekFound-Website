// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // Production domain — used for canonical URLs, Open Graph tags and the sitemap.
  site: 'https://tekfound.com',
  trailingSlash: 'always',
  build: {
    format: 'directory',
    inlineStylesheets: 'auto',
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
  image: {
    // Only local images are used; remote optimisation is disabled on purpose.
    domains: [],
  },
  compressHTML: true,
});
