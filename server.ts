import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import inquiriesHandler from './api/inquiries.ts';
import ogHandler from './api/og.ts';
import robotsHandler from './api/robots.ts';
import servicesHandler from './api/services.ts';
import sitemapHandler from './api/sitemap.ts';
import statusHandler from './api/status.ts';
import { getCatalogServices } from './lib/db.ts';
import { injectRouteSeo } from './lib/seo-html.ts';
import {
  SITE_CONFIG,
  getServiceBySlug,
  getSiteUrl,
  resolveLegacySlugRedirect,
} from './src/data/services.ts';

const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '32kb' }));

  // API & System Routes (Shared directly with Vercel Serverless Functions)
  app.all('/api/services', (req, res) => void servicesHandler(req, res));
  app.all('/api/status', (req, res) => void statusHandler(req, res));
  app.all('/api/inquiries', (req, res) => void inquiriesHandler(req, res));
  app.get('/api/og', (req, res) => ogHandler(req, res));
  app.get('/sitemap.xml', (req, res) => void sitemapHandler(req, res));
  app.get('/robots.txt', (req, res) => robotsHandler(req, res));

  // Legacy PHP URL 301 Redirect
  app.get('/index.php', (req, res) => {
    const rawSlug = typeof req.query.service === 'string' ? req.query.service : '';
    const cleanSlug = rawSlug.replace(/^\/+|\/+$/g, '');
    const alias = cleanSlug ? resolveLegacySlugRedirect(cleanSlug) : null;
    const matched = getServiceBySlug(alias || cleanSlug);
    const baseUrl = process.env.SITE_URL || SITE_CONFIG.SITE_URL;
    const destination = matched ? getSiteUrl(matched.slug, baseUrl) : getSiteUrl('', baseUrl);
    res.redirect(301, destination);
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const parsed = new URL(url, 'http://localhost');
        const pathname = parsed.pathname;

        // Ignore direct file requests with extensions (except HTML or .php legacy URLs)
        if (pathname.includes('.') && !pathname.endsWith('.html') && !pathname.endsWith('.php')) {
          return next();
        }

        const baseUrl = process.env.SITE_URL || SITE_CONFIG.SITE_URL;
        const serviceQuery = parsed.searchParams.get('service');
        if (pathname === '/' && serviceQuery !== null) {
          const clean = serviceQuery.replace(/^\/+|\/+$/g, '');
          const alias = clean ? resolveLegacySlugRedirect(clean) : null;
          const matched = getServiceBySlug(alias || clean);
          return res.redirect(
            301,
            matched ? `/${matched.slug}` : '/'
          );
        }

        const trimmed = pathname.replace(/^\/+|\/+$/g, '');
        const legacyRedirect = trimmed ? resolveLegacySlugRedirect(trimmed) : null;
        if (legacyRedirect) {
          return res.redirect(301, `/${legacyRedirect}`);
        }
        if (pathname.length > 1 && pathname.endsWith('/')) {
          return res.redirect(301, `/${trimmed}`);
        }

        const templatePath = path.resolve(process.cwd(), 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);

        const { services } = await getCatalogServices();
        const { statusCode, html } = injectRouteSeo(template, trimmed, services, baseUrl);

        if (statusCode !== 200 || (req.headers.host || '').toLowerCase().endsWith('.vercel.app')) {
          res.setHeader('X-Robots-Tag', 'noindex, nofollow');
        }
        res.status(statusCode).set({ 'Content-Type': 'text/html; charset=UTF-8' }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(express.static(distDir, { index: false }));

    app.use('*', async (req, res) => {
      const parsed = new URL(req.originalUrl, 'http://localhost');
      const pathname = parsed.pathname;
      const baseUrl = process.env.SITE_URL || SITE_CONFIG.SITE_URL;

      const trimmed = pathname.replace(/^\/+|\/+$/g, '');
      const legacyRedirect = trimmed ? resolveLegacySlugRedirect(trimmed) : null;
      if (legacyRedirect) {
        return res.redirect(301, getSiteUrl(legacyRedirect, baseUrl));
      }
      if (pathname.length > 1 && pathname.endsWith('/')) {
        return res.redirect(301, getSiteUrl(trimmed, baseUrl));
      }

      const templatePath = fs.existsSync(path.join(distDir, '_template.html'))
        ? path.join(distDir, '_template.html')
        : path.join(distDir, 'index.html');
      const template = fs.readFileSync(templatePath, 'utf-8');
      const { services } = await getCatalogServices();
      const { statusCode, html } = injectRouteSeo(template, trimmed, services, baseUrl);

      if (statusCode !== 200 || (req.headers.host || '').toLowerCase().endsWith('.vercel.app')) {
        res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      }
      res
        .status(statusCode)
        .set({
          'Content-Type': 'text/html; charset=UTF-8',
          'Cache-Control':
            statusCode === 200
              ? 'public, s-maxage=3600, stale-while-revalidate=86400'
              : 'no-store',
        })
        .end(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mwash Cyber server listening on http://localhost:${PORT}`);
  });
}

startServer();
