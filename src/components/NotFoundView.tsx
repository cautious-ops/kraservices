import { ArrowLeft, MessageCircle } from 'lucide-react';
import type { MouseEvent } from 'react';
import { getWhatsAppUrl } from '../data/services.ts';

interface NotFoundViewProps {
  onNavigate: (path: string) => void;
}

export function NotFoundView({ onNavigate }: NotFoundViewProps) {
  const handleHome = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section className="py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <p className="font-mono text-sm font-semibold text-slate-500">404</p>
        <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
          KRA Service Page Not Found
        </h1>
        <p className="mt-4 text-base text-slate-600">
          The requested KRA service page could not be found. Browse our available KRA services or
          message us directly on WhatsApp for assistance.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => handleHome(e, '/')}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Browse All KRA Services</span>
          </a>

          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
