import type { IncomingMessage, ServerResponse } from 'node:http';
import { pingDatabase } from '../lib/db.ts';
import { getBusinessOpenStatus } from '../src/data/services.ts';

export default async function handler(_req: IncomingMessage, res: ServerResponse) {
  const status = getBusinessOpenStatus();
  const db = await pingDatabase();

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json; charset=UTF-8');
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=120');
  res.end(
    JSON.stringify({
      business: status,
      database: db,
      timestamp: new Date().toISOString(),
    })
  );
}
