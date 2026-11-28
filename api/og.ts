import type { IncomingMessage, ServerResponse } from 'node:http';

export default function handler(_req: IncomingMessage, res: ServerResponse) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <rect width="1200" height="630" fill="#0F172A"/>
  <circle cx="1040" cy="110" r="260" fill="#1D4ED8" fill-opacity="0.22"/>
  <circle cx="160" cy="540" r="200" fill="#10B981" fill-opacity="0.16"/>
  <rect x="72" y="72" width="1056" height="486" rx="24" stroke="#1E293B" stroke-width="2" fill="#0F172A" fill-opacity="0.72"/>
  <text x="128" y="168" fill="#34D399" font-family="system-ui, -apple-system, sans-serif" font-size="24" font-weight="700" letter-spacing="1.5">KRA USHURU MASHINANI SERVICE PARTNER</text>
  <text x="128" y="275" fill="#FFFFFF" font-family="system-ui, -apple-system, sans-serif" font-size="68" font-weight="800">Mwash Cyber</text>
  <text x="128" y="346" fill="#CBD5E1" font-family="system-ui, -apple-system, sans-serif" font-size="34" font-weight="500">KRA PIN, Nil Returns, P9 Filing, TCC, Waiver &amp; eTIMS</text>
  <text x="128" y="470" fill="#94A3B8" font-family="system-ui, -apple-system, sans-serif" font-size="26" font-weight="500">Nairobi, Kenya  ·  Mon–Sun, 8:00 AM – 9:30 PM  ·  From KES 100</text>
</svg>`;

  res.statusCode = 200;
  res.setHeader('Content-Type', 'image/svg+xml; charset=UTF-8');
  res.setHeader('Cache-Control', 'public, s-maxage=86400, stale-while-revalidate=604800');
  res.end(svg);
}
