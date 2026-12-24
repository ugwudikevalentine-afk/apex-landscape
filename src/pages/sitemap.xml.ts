import type { APIRoute } from 'astro';

const SITE_URL = 'https://apex-landscape-demo.vercel.app';

const SITEMAP_PAGES = [
  { url: '', priority: '1.0', changefreq: 'monthly' },
  { url: '/services', priority: '0.9', changefreq: 'monthly' },
  { url: '/services/landscaping', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/hardscaping', priority: '0.8', changefreq: 'monthly' },
  { url: '/services/snow-removal', priority: '0.8', changefreq: 'monthly' },
  { url: '/inspiration', priority: '0.7', changefreq: 'monthly' },
  { url: '/about', priority: '0.7', changefreq: 'monthly' },
  { url: '/estimate', priority: '0.9', changefreq: 'monthly' },
  { url: '/privacy', priority: '0.3', changefreq: 'yearly' }
];

export const GET: APIRoute = async () => {
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAP_PAGES.map(page => `  <url>
    <loc>${SITE_URL}${page.url}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`).join('\n')}
</urlset>`.trim();

  return new Response(sitemapXml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=43200'
    }
  });
};
