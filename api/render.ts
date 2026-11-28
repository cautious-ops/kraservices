import fs from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import path from 'node:path';
import { getCatalogServices } from '../lib/db.ts';
import { injectRouteSeo } from '../lib/seo-html.ts';
import { getServiceBySlug, getSiteUrl } from '../src/data/services.ts';

function getTemplateHtml(): string {
  const candidates = [
    path.resolve(process.cwd(), 'dist', 'index.html'),
    path.resolve(process.cwd(), 'index.html'),
  ];
  for (const filePath of candidates) {
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath, 'utf-8');
    }
  }
  return '<!doctype html><html><head><title>Mwash Cyber</title></head><body><div id="root"></div></body></html>';
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url || '/', 'http://localhost');
  const host = req.headers.host;
  const proto = (req.headers['x-forwarded-proto'] as string) || 'https';
  const baseUrl =
    process.env.SITE_URL || (host && !host.includes('localhost') ? `${proto}://${host}` : undefined);

  // Preserve 301 redirect from legacy /index.php?service=<slug> URLs
  if (url.pathname === '/index.php') {
    const legacySlug = url.searchParams.get('service')?.replace(/^\/+|\/+$/g, '') || '';
    const matched = legacySlug ? getServiceBySlug(legacySlug) : undefined;
    const redirectTarget = matched ? getSiteUrl(matched.slug, baseUrl) : getSiteUrl('', baseUrl);
    res.statusCode = 301;
    res.setHeader('Location', redirectTarget);
    res.end();
    return;
  }

  const querySlug = url.searchParams.get('slug');
  const slug = (querySlug ?? url.pathname).replace(/^\/+|\/+$/g, '');

  const { services } = await getCatalogServices();
  const templateHtml = getTemplateHtml();
  const { statusCode, html } = injectRouteSeo(templateHtml, slug, services, baseUrl);

  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'text/html; charset=UTF-8');
  if (statusCode === 200) {
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  } else {
    res.setHeader('Cache-Control', 'no-store');
  }
  res.end(html);
}
