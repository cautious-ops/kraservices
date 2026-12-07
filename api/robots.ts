import type { IncomingMessage, ServerResponse } from 'node:http';
import { SITE_CONFIG, generateRobotsTxt } from '../src/data/services.ts';

export default function handler(_req: IncomingMessage, res: ServerResponse) {
  const baseUrl = process.env.SITE_URL || SITE_CONFIG.SITE_URL;
  const txt = generateRobotsTxt(baseUrl);

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=UTF-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
  res.end(txt);
}
