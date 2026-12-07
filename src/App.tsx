import { MessageCircle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer.tsx';
import { Header } from './components/Header.tsx';
import { HomeView } from './components/HomeView.tsx';
import { NotFoundView } from './components/NotFoundView.tsx';
import { ServiceDetailView } from './components/ServiceDetailView.tsx';
import {
  SERVICES,
  buildJsonLdGraph,
  getBusinessOpenStatus,
  getRelatedServices,
  getServiceBySlug,
  getSiteUrl,
  getWhatsAppUrl,
  normalizeService,
  resolveLegacySlugRedirect,
  type BusinessStatus,
  type KraService,
} from './data/services.ts';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') {
    return '/';
  }
  const trimmed = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  const alias = resolveLegacySlugRedirect(trimmed);
  return `/${alias || trimmed}`;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [services, setServices] = useState<KraService[]>(SERVICES);
  const [businessStatus, setBusinessStatus] = useState<BusinessStatus>(() =>
    getBusinessOpenStatus()
  );

  // Sync browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Fetch latest catalog & Nairobi status from serverless endpoints (non-blocking)
  useEffect(() => {
    let active = true;
    fetch('/api/services')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data?.services) && data.services.length > 0) {
          setServices(data.services.map((item: Partial<KraService>) => normalizeService(item)));
        }
      })
      .catch(() => undefined);

    fetch('/api/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.business) {
          setBusinessStatus(data.business);
        }
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  const navigate = useCallback((targetPath: string) => {
    const normalized = normalizePath(targetPath);
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentPath(normalized);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const slug = currentPath === '/' ? '' : currentPath.slice(1);
  const isHome = slug === '';
  const currentService = isHome
    ? null
    : services.find((s) => s.slug === slug) ?? getServiceBySlug(slug) ?? null;
  const isNotFound = !isHome && currentService === null;

  // Keep client-side head metadata & JSON-LD synced during SPA transitions
  useEffect(() => {
    const pageTitle = isNotFound
      ? 'Page Not Found | KRA Services | Mwash Cyber'
      : isHome
        ? 'KRA Services Kenya | KRA PIN, Returns, TCC, eTIMS | Mwash Cyber'
        : currentService!.title;

    const metaDescription = isNotFound
      ? 'The requested KRA service page could not be found. Browse Mwash Cyber KRA services.'
      : isHome
        ? 'Mwash Cyber is a KRA Ushuru Mashinani Service Partner in Kenya. Fast KRA PIN registration, email change, nil returns, P9 returns, TCC, penalty waivers & eTIMS in under 10 minutes from KES 100.'
        : currentService!.meta;

    const metaKeywords = isNotFound
      ? 'KRA services Kenya, Mwash Cyber'
      : isHome
        ? 'KRA services Kenya, KRA PIN registration, KRA PIN retrieval, KRA email change, KRA nil returns, P9 returns Kenya, KRA TCC application, KRA penalty waiver, eTIMS onboarding, KRA PIN checker, Mwash Cyber'
        : (currentService!.keywords ?? []).join(', ');

    const canonicalUrl = isHome ? getSiteUrl('') : getSiteUrl(slug);

    document.title = pageTitle;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    setMeta('meta[name="description"]', 'content', metaDescription);
    setMeta('meta[name="keywords"]', 'content', metaKeywords);
    setMeta(
      'meta[name="robots"]',
      'content',
      isNotFound
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    setMeta('link[rel="canonical"]', 'href', canonicalUrl);
    setMeta('link[rel="alternate"][hreflang="en-KE"]', 'href', canonicalUrl);
    setMeta('link[rel="alternate"][hreflang="x-default"]', 'href', canonicalUrl);
    setMeta('meta[property="og:type"]', 'content', isHome ? 'website' : 'article');
    setMeta('meta[property="og:title"]', 'content', pageTitle);
    setMeta('meta[property="og:description"]', 'content', metaDescription);
    setMeta('meta[property="og:url"]', 'content', canonicalUrl);
    setMeta('meta[name="twitter:title"]', 'content', pageTitle);
    setMeta('meta[name="twitter:description"]', 'content', metaDescription);

    const schemaEl = document.getElementById('json-ld-schema');
    if (schemaEl) {
      schemaEl.textContent = JSON.stringify(
        buildJsonLdGraph(currentService, undefined, services),
        null,
        2
      );
    }
  }, [isHome, isNotFound, currentService, slug, services]);

  const scrollToRequest = () => {
    document.getElementById('request')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 pb-14 text-slate-900 md:pb-0">
      <Header currentPath={currentPath} onNavigate={navigate} />

      <main className="flex-1">
        {isHome ? (
          <HomeView
            services={services}
            businessStatus={businessStatus}
            onNavigate={navigate}
          />
        ) : currentService ? (
          <ServiceDetailView
            service={currentService}
            relatedServices={getRelatedServices(currentService.slug)}
            allServices={services}
            businessStatus={businessStatus}
            onNavigate={navigate}
          />
        ) : (
          <NotFoundView onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />

      {/* Mobile Sticky Bottom Conversion Bar (52px + 48px header <= 15% mobile viewport cap) */}
      {!isNotFound && (
        <div
          aria-label="Quick actions"
          className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 px-3 py-1.5 backdrop-blur-md md:hidden"
        >
          <div className="mx-auto grid max-w-md grid-cols-2 gap-2">
            <button
              type="button"
              onClick={scrollToRequest}
              className="flex h-10 items-center justify-center rounded-xl border border-slate-300 bg-slate-50 px-3 text-xs font-bold text-slate-900 active:scale-[0.98]"
            >
              {currentService ? `Request (KES ${currentService.price})` : 'Submit Request'}
            </button>
            <a
              href={getWhatsAppUrl(currentService?.name || '')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 text-xs font-bold text-white active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Now</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
