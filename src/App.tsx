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
  type BusinessStatus,
  type KraService,
} from './data/services.ts';

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') {
    return '/';
  }
  return `/${pathname.replace(/^\/+|\/+$/g, '').toLowerCase()}`;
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
        if (active && data?.services?.length) {
          setServices(data.services);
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
        ? 'Mwash Cyber KRA services in Kenya. Get assistance with KRA PIN registration, email change, nil returns, P9 returns, TCC, eTIMS and verify details via Mwash KRA Checker.'
        : currentService!.meta;

    const metaKeywords = isNotFound
      ? 'KRA services Kenya, Mwash Cyber'
      : isHome
        ? 'KRA services Kenya, KRA PIN registration, KRA PIN retrieval, KRA email change, KRA nil returns, P9 returns Kenya, KRA TCC application, eTIMS onboarding, KRA checker, Mwash Cyber'
        : currentService!.keywords.join(', ');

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
      isNotFound ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1'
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
      schemaEl.textContent = JSON.stringify(buildJsonLdGraph(currentService, undefined, services), null, 2);
    }
  }, [isHome, isNotFound, currentService, slug, services]);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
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
    </div>
  );
}
