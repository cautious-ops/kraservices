import type { IncomingMessage, ServerResponse } from 'node:http';
import { getCatalogServices } from '../lib/db.ts';
import { normalizeService } from '../src/data/services.ts';

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url || '/', 'http://localhost');
  const slug = url.searchParams.get('slug')?.trim().toLowerCase();
  const category = url.searchParams.get('category')?.trim();
  const q = url.searchParams.get('q')?.trim().toLowerCase();

  const { services: rawServices, source } = await getCatalogServices();
  const services = rawServices.map((s) => normalizeService(s));

  if (slug) {
    const match = services.find((s) => s.slug === slug);
    if (!match) {
      res.statusCode = 404;
      res.setHeader('Content-Type', 'application/json; charset=UTF-8');
      res.end(JSON.stringify({ error: 'Service not found' }));
      return;
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=UTF-8');
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
    res.end(JSON.stringify({ service: match, source }));
    return;
  }

  let filtered = services;

  if (category && category !== 'All Services') {
    filtered = filtered.filter((s) => s.category === category);
  }

  if (q) {
    filtered = filtered.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.intro.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.slug.toLowerCase().includes(q)
    );
  }

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=UTF-8');
  res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400');
  res.end(JSON.stringify({ services: filtered, total: filtered.length, source }));
}
