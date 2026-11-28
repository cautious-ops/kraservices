import type { MouseEvent } from 'react';
import { SITE_CONFIG, getWhatsAppUrl } from '../data/services.ts';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="mt-16 border-t border-slate-800 bg-slate-950 text-slate-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <h3 className="text-lg font-bold text-white">{SITE_CONFIG.SITE_NAME}</h3>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-400">
              KRA Ushuru Mashinani Service Partner assisting taxpayers and businesses with common
              KRA services in Kenya. Operated by {SITE_CONFIG.BUSINESS_NAME}.
            </p>
            <p className="mt-3 text-sm font-medium text-slate-300">
              {SITE_CONFIG.BUSINESS_LOCATION}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Popular Services</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href="/kra-email-change"
                  onClick={(e) => handleLink(e, '/kra-email-change')}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  KRA Email Change
                </a>
              </li>
              <li>
                <a
                  href="/kra-pin-registration"
                  onClick={(e) => handleLink(e, '/kra-pin-registration')}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  KRA PIN Registration
                </a>
              </li>
              <li>
                <a
                  href="/nil-returns-filing"
                  onClick={(e) => handleLink(e, '/nil-returns-filing')}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  KRA Nil Returns
                </a>
              </li>
              <li>
                <a
                  href="/kra-tcc-application"
                  onClick={(e) => handleLink(e, '/kra-tcc-application')}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  KRA TCC Application
                </a>
              </li>
              <li>
                <a
                  href="/etims-onboarding"
                  onClick={(e) => handleLink(e, '/etims-onboarding')}
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  eTIMS Onboarding
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Tools &amp; Contact</h3>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li>
                <a
                  href={SITE_CONFIG.KRA_CHECKER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-300 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Mwash KRA Checker
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-emerald-400 transition-colors hover:text-emerald-300 hover:underline underline-offset-4"
                >
                  WhatsApp (+254 707 637 143)
                </a>
              </li>
              <li className="text-slate-400">{SITE_CONFIG.BUSINESS_HOURS}</li>
              <li className="pt-2 text-xs text-slate-500">
                <a href="/sitemap.xml" className="hover:text-slate-300">
                  Sitemap
                </a>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <a href="/robots.txt" className="hover:text-slate-300">
                  Robots
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800/80 pt-6 text-xs text-slate-400">
          © {new Date().getFullYear()} {SITE_CONFIG.SITE_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
