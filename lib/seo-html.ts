import {
  HOME_FAQS,
  KENYA_COUNTIES_SERVED,
  KRA_DEADLINES,
  SERVICES,
  SITE_CONFIG,
  buildJsonLdGraph,
  getBusinessOpenStatus,
  getRelatedServices,
  getSiteUrl,
  getWhatsAppUrl,
  type KraService,
} from '../src/data/services.ts';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeJsonLd(data: unknown): string {
  return JSON.stringify(data, null, 2).replace(/<\//g, '<\\/');
}

export interface RouteSeoResult {
  statusCode: number;
  html: string;
}

/**
 * Renders full, authoritative semantic HTML inside #root before React mounts.
 * Ensures search crawlers (Googlebot, Bingbot) index complete service guides,
 * fee tables, deadlines, common issues, FAQs, and internal/KRA PIN Checker links
 * on the first byte for both `/` and every `/:slug` route.
 */
function renderStaticFallbackBody(
  isHome: boolean,
  service: KraService | null,
  servicesList: KraService[],
  baseUrl?: string
): string {
  const status = getBusinessOpenStatus();

  const headerHtml = `
    <header style="background:#020617;border-bottom:1px solid #1e293b;color:#fff;padding:12px 16px;">
      <div style="max-width:1152px;margin:0 auto;display:flex;justify-content:space-between;align-items:center;gap:16px;">
        <a href="${escapeHtml(getSiteUrl('', baseUrl))}" style="color:#fff;font-weight:800;font-size:17px;text-decoration:none;letter-spacing:-0.02em;">Mwash Cyber</a>
        <nav style="display:flex;gap:16px;font-size:14px;align-items:center;">
          <a href="${escapeHtml(SITE_CONFIG.KRA_CHECKER_URL)}" style="color:#34d399;font-weight:600;text-decoration:none;">KRA PIN Checker</a>
          <a href="${escapeHtml(getWhatsAppUrl(service?.name || ''))}" style="background:#059669;color:#fff;padding:8px 14px;border-radius:10px;font-weight:700;text-decoration:none;">WhatsApp</a>
        </nav>
      </div>
    </header>`;

  const footerHtml = `
    <footer style="background:#020617;color:#cbd5e1;padding:28px 16px;border-top:1px solid #1e293b;">
      <div style="max-width:1152px;margin:0 auto;font-size:13px;">
        <p style="margin:0;">${escapeHtml(SITE_CONFIG.SITE_NAME)} · ${escapeHtml(SITE_CONFIG.BUSINESS_NAME)} · ${escapeHtml(SITE_CONFIG.BUSINESS_LOCATION)}</p>
      </div>
    </footer>`;

  if (isHome) {
    const cards = servicesList
      .map(
        (s) => `
      <article style="background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;">
        <p style="font-size:12px;color:#64748b;margin:0 0 8px;">${escapeHtml(s.category)} · ${escapeHtml(s.turnaround)}</p>
        <h3 style="margin:0 0 8px;font-size:18px;"><a href="${escapeHtml(getSiteUrl(s.slug, baseUrl))}" style="color:#0f172a;text-decoration:none;">${escapeHtml(s.name)}</a></h3>
        <p style="margin:0 0 12px;font-size:14px;color:#475569;">${escapeHtml(s.intro)}</p>
        <p style="margin:0;font-weight:700;color:#0f172a;">KES ${s.price.toLocaleString('en-KE')}</p>
      </article>`
      )
      .join('\n');

    const tableRows = servicesList
      .map(
        (s) => `
      <tr>
        <td style="padding:10px;border-bottom:1px solid #e2e8f0;"><a href="${escapeHtml(getSiteUrl(s.slug, baseUrl))}">${escapeHtml(s.name)}</a></td>
        <td style="padding:10px;border-bottom:1px solid #e2e8f0;">${escapeHtml(s.turnaround)}</td>
        <td style="padding:10px;border-bottom:1px solid #e2e8f0;font-weight:700;">KES ${s.price.toLocaleString('en-KE')}</td>
      </tr>`
      )
      .join('\n');

    const deadlinesHtml = KRA_DEADLINES.map(
      (d) => `
      <article style="background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:16px;">
        <h3 style="margin:0 0 6px;font-size:16px;">${escapeHtml(d.obligation)}</h3>
        <p style="margin:0 0 4px;font-size:14px;"><strong>Deadline:</strong> ${escapeHtml(d.deadline)}</p>
        <p style="margin:0 0 8px;font-size:14px;color:#475569;"><strong>Late Penalty:</strong> ${escapeHtml(d.penalty)}</p>
        <a href="${escapeHtml(getSiteUrl(d.relatedSlug, baseUrl))}" style="font-size:14px;color:#1d4ed8;font-weight:600;">${escapeHtml(d.actionLabel)}</a>
      </article>`
    ).join('\n');

    const homeFaqHtml = HOME_FAQS.map(
      (f) => `<div style="margin-bottom:16px;"><h3 style="margin:0 0 4px;font-size:16px;">${escapeHtml(f.q)}</h3><p style="margin:0;font-size:14px;color:#475569;">${escapeHtml(f.a)}</p></div>`
    ).join('\n');

    return `
      <div style="min-height:100vh;display:flex;flex-direction:column;font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;color:#0f172a;background:#f8fafc;">
        ${headerHtml}
        <main style="flex:1;">
          <section style="background:#020617;color:#fff;padding:40px 16px 56px;">
            <div style="max-width:1152px;margin:0 auto;">
              <div role="note" style="background:rgba(15,23,42,0.92);color:#fff;border:1px solid rgba(52,211,153,0.3);border-radius:16px;padding:16px 20px;margin-bottom:28px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
                <div>
                  <strong style="display:block;font-size:15px;">KRA Ushuru Mashinani Service Partner</strong>
                  <span style="font-size:13px;color:#cbd5e1;">Official taxpayer support desk by ${escapeHtml(SITE_CONFIG.BUSINESS_NAME)} · ${escapeHtml(SITE_CONFIG.BUSINESS_LOCATION)}</span>
                </div>
                <span style="font-size:12px;color:#6ee7b7;font-weight:600;">${escapeHtml(status.label)} · ${escapeHtml(status.nairobiTime)}</span>
              </div>
              <h1 style="margin:0 0 16px;font-size:clamp(28px,5vw,54px);line-height:1.08;font-weight:800;color:#fff;">KRA Services in Kenya Made Easier</h1>
              <p style="font-size:17px;line-height:1.6;color:#cbd5e1;max-width:720px;margin:0 0 24px;">Get fast assistance in under 10 minutes with KRA PIN registration, PIN retrieval, KRA iTax email changes, nil returns, P9 returns, Tax Compliance Certificates, penalty waivers, and eTIMS onboarding.</p>
              <div style="display:flex;flex-wrap:wrap;gap:12px;">
                <a href="${escapeHtml(getWhatsAppUrl())}" style="background:#059669;color:#fff;padding:12px 22px;border-radius:12px;font-weight:700;font-size:14px;text-decoration:none;">Chat on WhatsApp</a>
                <a href="${escapeHtml(SITE_CONFIG.KRA_CHECKER_URL)}" style="border:1px solid #334155;color:#e2e8f0;padding:12px 20px;border-radius:12px;font-weight:600;font-size:14px;text-decoration:none;">Check KRA PIN with ID</a>
              </div>
            </div>
          </section>
          <div style="max-width:1152px;margin:0 auto;padding:40px 16px;">
            <section>
              <h2>KRA Services We Offer</h2>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;">${cards}</div>
            </section>
            <section style="margin-top:40px;">
              <h2>KRA Service Fees &amp; Turnaround in Kenya</h2>
              <table style="width:100%;border-collapse:collapse;background:#fff;border:1px solid #e2e8f0;">
                <thead>
                  <tr>
                    <th style="text-align:left;padding:10px;border-bottom:1px solid #cbd5e1;">KRA Service</th>
                    <th style="text-align:left;padding:10px;border-bottom:1px solid #cbd5e1;">Turnaround</th>
                    <th style="text-align:left;padding:10px;border-bottom:1px solid #cbd5e1;">Service Fee</th>
                  </tr>
                </thead>
                <tbody>${tableRows}</tbody>
              </table>
            </section>
            <section style="margin-top:40px;">
              <h2>KRA Tax Filing Deadlines &amp; Penalties in Kenya</h2>
              <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:16px;">${deadlinesHtml}</div>
            </section>
            <section style="margin-top:40px;">
              <h2>Serving Taxpayers Across All 47 Counties in Kenya</h2>
              <p style="font-size:14px;color:#475569;">${escapeHtml(KENYA_COUNTIES_SERVED.join(' · '))}</p>
            </section>
            <section style="margin-top:40px;">
              <h2>Frequently Asked Questions About KRA Services in Kenya</h2>
              ${homeFaqHtml}
            </section>
          </div>
        </main>
        ${footerHtml}
      </div>
    `;
  }

  if (!service) {
    return `
      <div style="min-height:100vh;display:flex;flex-direction:column;font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;color:#0f172a;background:#f8fafc;">
        ${headerHtml}
        <main style="flex:1;max-width:720px;margin:64px auto;padding:0 24px;text-align:center;">
          <h1>Page Not Found</h1>
          <p>The requested KRA service page could not be found. Browse Mwash Cyber KRA services.</p>
          <p><a href="${escapeHtml(getSiteUrl('', baseUrl))}">Return to KRA Services</a> · <a href="${escapeHtml(SITE_CONFIG.KRA_CHECKER_URL)}">Open Mwash KRA PIN Checker</a></p>
        </main>
        ${footerHtml}
      </div>
    `;
  }

  const related = getRelatedServices(service.slug);

  return `
    <div style="min-height:100vh;display:flex;flex-direction:column;font-family:'Plus Jakarta Sans',system-ui,-apple-system,sans-serif;color:#0f172a;background:#f8fafc;">
      ${headerHtml}
      <main style="flex:1;">
        <section style="background:#020617;color:#fff;padding:36px 16px 52px;">
          <div style="max-width:1152px;margin:0 auto;">
            <div role="note" style="background:rgba(15,23,42,0.92);color:#fff;border:1px solid rgba(52,211,153,0.3);border-radius:16px;padding:14px 18px;margin-bottom:24px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
              <span><strong>KRA Ushuru Mashinani Service Partner</strong> · ${escapeHtml(SITE_CONFIG.SITE_NAME)}</span>
              <span style="font-size:12px;color:#6ee7b7;font-weight:600;">${escapeHtml(status.label)} · ${escapeHtml(status.nairobiTime)}</span>
            </div>
            <p style="margin:0 0 8px;font-size:13px;color:#34d399;font-weight:600;">${escapeHtml(service.category)} · ${escapeHtml(service.turnaround || 'Under 10 mins')}</p>
            <h1 style="margin:0 0 14px;font-size:clamp(26px,4.5vw,48px);line-height:1.1;font-weight:800;color:#fff;">${escapeHtml(service.h1)}</h1>
            <p style="font-size:17px;line-height:1.6;color:#cbd5e1;max-width:740px;margin:0 0 20px;">${escapeHtml(service.intro)}</p>
            <p style="margin:0 0 20px;font-size:15px;color:#e2e8f0;"><strong>Service Fee:</strong> KES ${service.price.toLocaleString('en-KE')} · <strong>Turnaround:</strong> ${escapeHtml(service.turnaround || 'Under 10 mins')}</p>
            <div style="display:flex;flex-wrap:wrap;gap:12px;">
              <a href="${escapeHtml(getWhatsAppUrl(service.name))}" style="background:#059669;color:#fff;padding:12px 22px;border-radius:12px;font-weight:700;font-size:14px;text-decoration:none;">Get Assistance</a>
              <a href="${escapeHtml(SITE_CONFIG.KRA_CHECKER_URL)}" style="border:1px solid #334155;color:#e2e8f0;padding:12px 20px;border-radius:12px;font-weight:600;font-size:14px;text-decoration:none;">Check KRA PIN with ID</a>
            </div>
          </div>
        </section>
        <div style="max-width:960px;margin:0 auto;padding:36px 16px;">
          <nav aria-label="Breadcrumb" style="font-size:14px;margin-bottom:16px;">
            <a href="${escapeHtml(getSiteUrl('', baseUrl))}">KRA Services</a> / <span>${escapeHtml(service.name)}</span>
          </nav>
          <p>${escapeHtml(service.description)}</p>
          ${service.deadlineNote ? `<p><strong>Deadline &amp; Penalty Guide:</strong> ${escapeHtml(service.deadlineNote)}</p>` : ''}
          <h2>Who Is This Service For?</h2>
          <ul>${(service.who ?? []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
          <h2>Common Issues We Help Resolve</h2>
          <ul>${(service.commonIssues ?? []).map((issue) => `<li>${escapeHtml(issue)}</li>`).join('')}</ul>
          <h2>What You May Need</h2>
          <ul>${(service.requirements ?? []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>
          <p>Don&apos;t have your KRA PIN? <a href="${escapeHtml(SITE_CONFIG.KRA_CHECKER_URL)}">Check and verify your KRA PIN using your National ID in Mwash KRA PIN Checker</a>.</p>
          <h2>How the Service Works</h2>
          <ol>${(service.steps ?? []).map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>
          <h2>Frequently Asked Questions</h2>
          ${(service.faqs ?? []).map((faq) => `<h3>${escapeHtml(faq.q)}</h3><p>${escapeHtml(faq.a)}</p>`).join('')}
          <h2>Other KRA Services</h2>
          <ul>${related.map((r) => `<li><a href="${escapeHtml(getSiteUrl(r.slug, baseUrl))}">${escapeHtml(r.name)} (KES ${r.price})</a></li>`).join('')}</ul>
        </div>
      </main>
      ${footerHtml}
    </div>
  `;
}

export function injectRouteSeo(
  templateHtml: string,
  slugInput: string,
  servicesList: KraService[] = SERVICES,
  baseUrl?: string
): RouteSeoResult {
  const cleanSlug = slugInput.replace(/^\/+|\/+$/g, '').toLowerCase();
  const isHome = cleanSlug === '';
  const service = isHome ? null : servicesList.find((s) => s.slug === cleanSlug) ?? null;
  const isNotFound = !isHome && service === null;

  const statusCode = isNotFound ? 404 : 200;

  const pageTitle = isNotFound
    ? 'Page Not Found | KRA Services | Mwash Cyber'
    : isHome
      ? 'KRA Services Kenya | KRA PIN, Returns, TCC, eTIMS | Mwash Cyber'
      : service!.title;

  const metaDescription = isNotFound
    ? 'The requested KRA service page could not be found. Browse Mwash Cyber KRA services.'
    : isHome
      ? 'Mwash Cyber is a KRA Ushuru Mashinani Service Partner in Kenya. Fast KRA PIN registration, email change, nil returns, P9 returns, TCC, penalty waivers & eTIMS in under 10 minutes from KES 100.'
      : service!.meta;

  const metaKeywords = isNotFound
    ? 'KRA services Kenya, Mwash Cyber'
    : isHome
      ? 'KRA services Kenya, KRA PIN registration, KRA PIN retrieval, KRA email change, KRA nil returns, P9 returns Kenya, KRA TCC application, KRA penalty waiver, eTIMS onboarding, KRA PIN checker, Mwash Cyber'
      : (service!.keywords ?? []).join(', ');

  const canonical = isHome ? getSiteUrl('', baseUrl) : getSiteUrl(cleanSlug, baseUrl);
  const robots = isNotFound
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const ogType = isHome ? 'website' : 'article';
  const schemaJson = safeJsonLd(buildJsonLdGraph(service, baseUrl, servicesList));

  let html = templateHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(pageTitle)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/?>/i,
    `<meta name="description" content="${escapeHtml(metaDescription)}" />`
  );
  html = html.replace(
    /<meta\s+name="keywords"[\s\S]*?\/?>/i,
    `<meta name="keywords" content="${escapeHtml(metaKeywords)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"[\s\S]*?\/?>/i,
    `<meta name="robots" content="${escapeHtml(robots)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"[\s\S]*?\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="en-KE"[\s\S]*?\/?>/i,
    `<link rel="alternate" hreflang="en-KE" href="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<link\s+rel="alternate"\s+hreflang="x-default"[\s\S]*?\/?>/i,
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:type"[\s\S]*?\/?>/i,
    `<meta property="og:type" content="${ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/?>/i,
    `<meta property="og:title" content="${escapeHtml(pageTitle)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/?>/i,
    `<meta property="og:description" content="${escapeHtml(metaDescription)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"[\s\S]*?\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(pageTitle)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(metaDescription)}" />`
  );
  html = html.replace(
    /<script id="json-ld-schema" type="application\/ld\+json">[\s\S]*?<\/script>/i,
    `<script id="json-ld-schema" type="application/ld+json">\n${schemaJson}\n    </script>`
  );

  const fallbackBody = renderStaticFallbackBody(isHome, service, servicesList, baseUrl);
  html = html.replace('<div id="root"></div>', `<div id="root">${fallbackBody}</div>`);

  return { statusCode, html };
}
