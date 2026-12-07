import fs from 'node:fs';
import type { IncomingMessage, ServerResponse } from 'node:http';
import path from 'node:path';
import { getCatalogServices } from '../lib/db.ts';
import { injectRouteSeo } from '../lib/seo-html.ts';
import {
  SITE_CONFIG,
  getServiceBySlug,
  getSiteUrl,
  resolveLegacySlugRedirect,
} from '../src/data/services.ts';

function getTemplateHtml(): string {
  const candidates = [
    path.resolve(process.cwd(), 'dist', '_template.html'),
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
  const host = (req.headers.host || '').toLowerCase();
  const isPreviewHost = host.endsWith('.vercel.app') || host.includes('localhost');

  // Always keep canonical domain anchored to production SITE_URL so preview hosts never steal rankings
  const canonicalBaseUrl = process.env.SITE_URL || SITE_CONFIG.SITE_URL;

  if (isPreviewHost) {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  }

  // 1. Preserve 301 equity from legacy /index.php or /?service=<slug>
  const serviceParam = url.searchParams.get('service');
  if (url.pathname === '/index.php' || (url.pathname === '/' && serviceParam !== null)) {
    const rawService = (serviceParam || '').replace(/^\/+|\/+$/g, '');
    const resolvedAlias = rawService ? resolveLegacySlugRedirect(rawService) : null;
    const matched = getServiceBySlug(resolvedAlias || rawService);
    const redirectTarget = matched
      ? getSiteUrl(matched.slug, canonicalBaseUrl)
      : getSiteUrl('', canonicalBaseUrl);

    res.statusCode = 301;
    res.setHeader('Location', redirectTarget);
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.end();
    return;
  }

  const querySlug = url.searchParams.get('slug');
  const rawPath = (querySlug !== null ? querySlug : url.pathname).replace(/^\/+/, '');
  const trimmedSlug = rawPath.replace(/\/+$/, '');

  // 2. 301 redirect legacy .php paths, /services/:slug, and old aliases to canonical slug
  const aliasTarget = trimmedSlug ? resolveLegacySlugRedirect(trimmedSlug) : null;
  if (aliasTarget) {
    res.statusCode = 301;
    res.setHeader('Location', getSiteUrl(aliasTarget, canonicalBaseUrl));
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.end();
    return;
  }

  // 3. 301 redirect trailing slashes on non-root service URLs (e.g., /kra-pin-registration/ -> /kra-pin-registration)
  if (url.pathname.length > 1 && url.pathname.endsWith('/')) {
    res.statusCode = 301;
    res.setHeader('Location', getSiteUrl(trimmedSlug, canonicalBaseUrl));
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.end();
    return;
  }

  const { services } = await getCatalogServices();
  const templateHtml = getTemplateHtml();
  const { statusCode, html } = injectRouteSeo(
    templateHtml,
    trimmedSlug,
    services,
    canonicalBaseUrl
  );

  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'text/html; charset=UTF-8');
  if (statusCode === 200) {
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  } else {
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.setHeader('Cache-Control', 'no-store');
  }
  res.end(html);
}
