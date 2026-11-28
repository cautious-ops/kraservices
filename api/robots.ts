import type { IncomingMessage, ServerResponse } from 'node:http';
import { generateRobotsTxt } from '../src/data/services.ts';

export default function handler(req: IncomingMessage, res: ServerResponse) {
  const host = req.headers.host;
  const proto = (req.headers['x-forwarded-proto'] as string) || 'https';
  const baseUrl =
    process.env.SITE_URL || (host && !host.includes('localhost') ? `${proto}://${host}` : undefined);

  const txt = generateRobotsTxt(baseUrl);

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/plain; charset=UTF-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
  res.end(txt);
}
