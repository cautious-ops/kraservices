import type { IncomingMessage, ServerResponse } from 'node:http';
import { saveServiceInquiry } from '../lib/db.ts';
import { getServiceBySlug, getWhatsAppUrl } from '../src/data/services.ts';

async function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  const maybeExpressReq = req as IncomingMessage & { body?: unknown };
  if (maybeExpressReq.body && typeof maybeExpressReq.body === 'object') {
    return maybeExpressReq.body as Record<string, unknown>;
  }

  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += String(chunk);
      if (raw.length > 32_768) {
        reject(new Error('Request payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    res.setHeader('Content-Type', 'application/json; charset=UTF-8');
    res.end(JSON.stringify({ error: 'Method not allowed' }));
    return;
  }

  try {
    const body = await readJsonBody(req);
    const serviceSlug = String(body.serviceSlug || '').trim();
    const clientName = String(body.clientName || '').trim();
    const phone = String(body.phone || '').trim();
    const notes = String(body.notes || '').trim();

    if (clientName.length < 2 || clientName.length > 120) {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json; charset=UTF-8');
      res.end(JSON.stringify({ error: 'Please provide your full name (at least 2 characters).' }));
      return;
    }

    const cleanedPhone = phone.replace(/[\s()-]/g, '');
    if (!/^(\+?254|0)[17]\d{8}$/.test(cleanedPhone)) {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json; charset=UTF-8');
      res.end(
        JSON.stringify({
          error: 'Please enter a valid Kenyan mobile number (e.g. 0707637143 or +254707637143).',
        })
      );
      return;
    }

    const matchedService = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;
    const serviceName = matchedService ? matchedService.name : 'General KRA Assistance';

    const { referenceCode, persistedToDb } = await saveServiceInquiry({
      serviceSlug: matchedService ? matchedService.slug : 'general',
      serviceName,
      clientName,
      phone: cleanedPhone,
      notes: notes.slice(0, 500),
    });

    const whatsappMessageNotes = `Name: ${clientName}, Phone: ${cleanedPhone}, Ref: ${referenceCode}${notes ? `, Details: ${notes}` : ''}`;
    const whatsappUrl = getWhatsAppUrl(serviceName, whatsappMessageNotes);

    res.statusCode = 201;
    res.setHeader('Content-Type', 'application/json; charset=UTF-8');
    res.end(
      JSON.stringify({
        ok: true,
        referenceCode,
        persistedToDb,
        serviceName,
        whatsappUrl,
      })
    );
  } catch (error) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json; charset=UTF-8');
    res.end(JSON.stringify({ error: (error as Error).message || 'Invalid request' }));
  }
}
