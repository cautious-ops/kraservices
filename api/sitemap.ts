import type { IncomingMessage, ServerResponse } from 'node:http';
import { getCatalogServices } from '../lib/db.ts';
import { getSiteUrl } from '../src/data/services.ts';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const host = req.headers.host;
  const proto = (req.headers['x-forwarded-proto'] as string) || 'https';
  const baseUrl =
    process.env.SITE_URL || (host && !host.includes('localhost') ? `${proto}://${host}` : undefined);

  const { services } = await getCatalogServices();
  const lastmod = new Date().toISOString().split('T')[0];

  const urls = [
    `  <url>\n    <loc>${getSiteUrl('', baseUrl)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>1.0</priority>\n  </url>`,
    ...services.map(
      (service) =>
        `  <url>\n    <loc>${getSiteUrl(service.slug, baseUrl)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.9</priority>\n  </url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>`;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/xml; charset=UTF-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
  res.end(xml);
}
