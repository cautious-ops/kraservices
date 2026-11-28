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

const ALLOWED_DETAIL_LABELS: Record<string, string> = {
  nationalId: 'National ID',
  kraPin: 'KRA PIN',
  newEmail: 'New Email Address',
  email: 'Email Address',
  oldEmailAccess: 'Old Email Access',
  taxYear: 'Tax Year / Period',
  obligation: 'Tax Obligation',
  hasP9: 'P9 Form Status',
  incomeType: 'Income Type',
  businessName: 'Business / Company Name',
  tccPurpose: 'TCC Purpose',
  county: 'County',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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

    const rawDetails =
      body.details && typeof body.details === 'object' && !Array.isArray(body.details)
        ? (body.details as Record<string, unknown>)
        : {};

    const sanitizedDetails: Record<string, string> = {};
    for (const key of Object.keys(ALLOWED_DETAIL_LABELS)) {
      const value = rawDetails[key];
      if (typeof value === 'string' && value.trim().length > 0) {
        const cleanVal = value.trim().slice(0, 160);
        if ((key === 'email' || key === 'newEmail') && !EMAIL_PATTERN.test(cleanVal)) {
          res.statusCode = 400;
          res.setHeader('Content-Type', 'application/json; charset=UTF-8');
          res.end(
            JSON.stringify({
              error: `Please enter a valid ${ALLOWED_DETAIL_LABELS[key].toLowerCase()}.`,
            })
          );
          return;
        }
        sanitizedDetails[key] = cleanVal;
      }
    }

    const matchedService = serviceSlug ? getServiceBySlug(serviceSlug) : undefined;
    const serviceName = matchedService ? matchedService.name : 'General KRA Assistance';

    const { referenceCode, persistedToDb } = await saveServiceInquiry({
      serviceSlug: matchedService ? matchedService.slug : 'general',
      serviceName,
      clientName,
      phone: cleanedPhone,
      details: sanitizedDetails,
      notes: notes.slice(0, 500),
    });

    const formattedDetails = Object.entries(sanitizedDetails)
      .map(([k, v]) => `${ALLOWED_DETAIL_LABELS[k] || k}: ${v}`)
      .join(', ');

    const whatsappParts = [
      `Name: ${clientName}`,
      `Phone: ${cleanedPhone}`,
      `Ref: ${referenceCode}`,
    ];
    if (formattedDetails) {
      whatsappParts.push(formattedDetails);
    }
    if (notes) {
      whatsappParts.push(`Notes: ${notes}`);
    }

    const whatsappUrl = getWhatsAppUrl(serviceName, whatsappParts.join(', '));

    res.statusCode = 201;
    res.setHeader('Content-Type', 'application/json; charset=UTF-8');
    res.end(
      JSON.stringify({
        ok: true,
        referenceCode,
        persistedToDb,
        serviceName,
        details: sanitizedDetails,
        whatsappUrl,
      })
    );
  } catch (error) {
    res.statusCode = 400;
    res.setHeader('Content-Type', 'application/json; charset=UTF-8');
    res.end(JSON.stringify({ error: (error as Error).message || 'Invalid request' }));
  }
}
