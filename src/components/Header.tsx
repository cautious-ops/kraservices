import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/services.ts';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Header({ currentPath, onNavigate }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (path.startsWith('#')) {
      setMobileMenuOpen(false);
      if (currentPath !== '/') {
        event.preventDefault();
        onNavigate('/');
        setTimeout(() => {
          document.getElementById(path.slice(1))?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
      return;
    }

    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:gap-8 sm:px-6">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="whitespace-nowrap shrink-0 text-base font-extrabold tracking-tight text-white transition-colors hover:text-emerald-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 sm:text-lg"
        >
          Mwash Cyber
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300"
        >
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className={`whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 ${
              currentPath === '/' ? 'text-white' : ''
            }`}
          >
            KRA Services
          </a>
          <a
            href="/kra-pin-registration"
            onClick={(e) => handleNavClick(e, '/kra-pin-registration')}
            className={`whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 ${
              currentPath === '/kra-pin-registration' ? 'text-white' : ''
            }`}
          >
            KRA PIN
          </a>
          <a
            href="/nil-returns-filing"
            onClick={(e) => handleNavClick(e, '/nil-returns-filing')}
            className={`whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 ${
              currentPath === '/nil-returns-filing' ? 'text-white' : ''
            }`}
          >
            Nil Returns
          </a>
          <a
            href="/etims-onboarding"
            onClick={(e) => handleNavClick(e, '/etims-onboarding')}
            className={`whitespace-nowrap shrink-0 py-1 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400 ${
              currentPath === '/etims-onboarding' ? 'text-white' : ''
            }`}
          >
            eTIMS
          </a>
          <a
            href={SITE_CONFIG.KRA_CHECKER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-1 text-emerald-400 underline-offset-4 transition-colors hover:text-emerald-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-400"
          >
            <span>KRA Checker</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-2 shrink-0 sm:gap-3">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:px-4 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">Chat on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-slate-800 bg-slate-900/70 text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-slate-800 bg-slate-950/98 px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1.5">
            <a
              href="/"
              onClick={(e) => handleNavClick(e, '/')}
              className="flex min-h-[48px] items-center justify-between rounded-xl px-4 text-sm font-semibold text-slate-100 transition-colors hover:bg-slate-900"
            >
              <span>All KRA Services</span>
            </a>
            <a
              href="/kra-pin-registration"
              onClick={(e) => handleNavClick(e, '/kra-pin-registration')}
              className="flex min-h-[48px] items-center justify-between rounded-xl px-4 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-900"
            >
              <span>KRA PIN Registration</span>
              <span className="font-mono text-xs text-slate-400">KES 100</span>
            </a>
            <a
              href="/nil-returns-filing"
              onClick={(e) => handleNavClick(e, '/nil-returns-filing')}
              className="flex min-h-[48px] items-center justify-between rounded-xl px-4 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-900"
            >
              <span>KRA Nil Returns Filing</span>
              <span className="font-mono text-xs text-slate-400">KES 100</span>
            </a>
            <a
              href="/kra-tcc-application"
              onClick={(e) => handleNavClick(e, '/kra-tcc-application')}
              className="flex min-h-[48px] items-center justify-between rounded-xl px-4 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-900"
            >
              <span>Tax Compliance Certificate (TCC)</span>
              <span className="font-mono text-xs text-slate-400">KES 100</span>
            </a>
            <a
              href="/etims-onboarding"
              onClick={(e) => handleNavClick(e, '/etims-onboarding')}
              className="flex min-h-[48px] items-center justify-between rounded-xl px-4 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-900"
            >
              <span>eTIMS Onboarding</span>
              <span className="font-mono text-xs text-slate-400">KES 200</span>
            </a>
            <a
              href={SITE_CONFIG.KRA_CHECKER_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-1 flex min-h-[48px] items-center justify-between rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 text-sm font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              <span>Open Mwash KRA Checker</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
