import type { APIRoute } from 'astro';
import { getPosts } from '../lib/blog';
import { CASE_STUDIES } from '../data/caseStudies';
import { LEGAL_DOCS } from '../data/legal';
import { SITE } from '../config/site';

/** Hand-built XML sitemap (no extra dependency). Lists every public page. */
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const today = new Date().toISOString().slice(0, 10);
  const pages: { path: string; lastmod?: string; priority: number; changefreq: string }[] = [
    { path: '/', priority: 1.0, changefreq: 'weekly' },
    { path: '/services/', priority: 0.95, changefreq: 'monthly' },
    { path: '/about/', priority: 0.85, changefreq: 'monthly' },
    { path: '/process/', priority: 0.8, changefreq: 'monthly' },
    { path: '/portfolio/', priority: 0.85, changefreq: 'monthly' },
    ...CASE_STUDIES.map((c) => ({ path: `/portfolio/${c.slug}/`, priority: 0.8, changefreq: 'yearly' })),
    { path: '/gallery/', priority: 0.6, changefreq: 'monthly' },
    { path: '/blog/', priority: 0.75, changefreq: 'weekly' },
    ...posts.map((p) => ({
      path: `/blog/${p.id}/`,
      lastmod: (p.data.updatedDate ?? p.data.pubDate).toISOString().slice(0, 10),
      priority: 0.7,
      changefreq: 'yearly',
    })),
    { path: '/contact/', priority: 0.9, changefreq: 'yearly' },
    ...LEGAL_DOCS.map((d) => ({ path: `/${d.slug}/`, priority: 0.2, changefreq: 'yearly' })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages
  .map(
    (p) => `  <url>
    <loc>${new URL(p.path, SITE.url).href}</loc>
    <lastmod>${p.lastmod ?? today}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority.toFixed(2)}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
