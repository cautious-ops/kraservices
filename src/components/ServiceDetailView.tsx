import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarClock,
  Check,
  ChevronDown,
  Clock,
  MessageCircle,
} from 'lucide-react';
import { useState, type MouseEvent } from 'react';
import {
  SITE_CONFIG,
  getWhatsAppUrl,
  type BusinessStatus,
  type KraService,
} from '../data/services.ts';
import { QuickRequestForm } from './QuickRequestForm.tsx';
import { ServiceIcon } from './ServiceIcon.tsx';

interface ServiceDetailViewProps {
  service: KraService;
  relatedServices: KraService[];
  allServices: KraService[];
  businessStatus: BusinessStatus;
  onNavigate: (path: string) => void;
}

export function ServiceDetailView({
  service,
  relatedServices,
  allServices,
  businessStatus,
  onNavigate,
}: ServiceDetailViewProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const turnaround = service.turnaround || 'Under 10 mins';
  const commonIssues = Array.isArray(service.commonIssues) ? service.commonIssues : [];
  const who = Array.isArray(service.who) ? service.who : [];
  const requirements = Array.isArray(service.requirements) ? service.requirements : [];
  const steps = Array.isArray(service.steps) ? service.steps : [];
  const faqs = Array.isArray(service.faqs) ? service.faqs : [];
  const safeRelatedServices = Array.isArray(relatedServices) ? relatedServices : [];

  const handleLink = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <>
      {/* Breadcrumb Bar */}
      <div className="border-b border-slate-200 bg-white">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 text-xs text-slate-500 sm:px-6 sm:text-sm"
        >
          <a
            href="/"
            onClick={(e) => handleLink(e, '/')}
            className="font-medium text-slate-700 hover:text-blue-700 hover:underline underline-offset-4"
          >
            KRA Services
          </a>
          <span aria-hidden="true">/</span>
          <span className="truncate font-medium text-slate-900">{service.name}</span>
        </nav>
      </div>

      {/* Service Hero */}
      <section className="relative overflow-hidden bg-slate-950 py-10 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.26),transparent_44%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          {/* Prominent KRA Ushuru Mashinani Service Partner Notice */}
          <div
            role="note"
            aria-label="KRA Ushuru Mashinani Service Partner notice"
            className="mb-7 flex flex-col justify-between gap-3 rounded-2xl border border-emerald-400/25 bg-gradient-to-r from-emerald-500/12 via-slate-900/90 to-blue-500/12 p-4 backdrop-blur-md sm:mb-9 sm:flex-row sm:items-center sm:px-5 sm:py-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                <BadgeCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-extrabold tracking-tight text-white">
                  KRA Ushuru Mashinani Service Partner
                </p>
                <p className="text-xs text-slate-300">
                  {SITE_CONFIG.SITE_NAME} · Guided taxpayer assistance across Kenya
                </p>
              </div>
            </div>
            <span className="font-mono text-xs font-medium text-emerald-300 tabular-nums sm:text-right">
              {businessStatus.label} · {businessStatus.nairobiTime}
            </span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-8">
              <p className="text-xs font-semibold tracking-wide text-emerald-400 sm:text-sm">
                {service.category}
                <span className="mx-2 text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="font-medium text-slate-300">{turnaround}</span>
              </p>

              <h1 className="mt-3 text-balance text-3xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
                {service.h1}
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                {service.intro}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={getWhatsAppUrl(service.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-500 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Get Assistance</span>
                </a>

                <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
                  <a
                    href="#request"
                    className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-900"
                  >
                    Submit Details
                  </a>

                  <a
                    href={SITE_CONFIG.KRA_CHECKER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:text-white"
                  >
                    <span>KRA PIN Checker</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/85 p-6 shadow-xl shadow-black/20 backdrop-blur-sm sm:p-8 lg:col-span-4">
              <div>
                <p className="text-xs font-medium text-slate-400 sm:text-sm">Service Fee</p>
                <div className="mt-2 font-mono text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-5xl">
                  KES {service.price.toLocaleString('en-KE')}
                </div>
                <p className="mt-2 text-sm text-emerald-400 font-medium">
                  Estimated turnaround: {turnaround}
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-slate-800/90 bg-slate-950/60 p-4 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-semibold ${
                      businessStatus.isOpen ? 'text-emerald-400' : 'text-amber-300'
                    }`}
                  >
                    {businessStatus.label}
                  </span>
                  <span className="font-mono text-xs text-slate-400 tabular-nums">
                    {businessStatus.nairobiTime}
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.BUSINESS_HOURS}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Desktop Sticky Action Sidebar */}
      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            {/* Primary Structured Content */}
            <div className="space-y-8 sm:space-y-10 lg:col-span-8">
              {/* Overview & Deadline Alert */}
              <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  {service.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {service.description}
                </p>

                {service.deadlineNote && (
                  <div className="mt-5 flex items-start gap-3 rounded-xl border border-amber-200/90 bg-amber-50/70 p-4">
                    <CalendarClock
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
                      aria-hidden="true"
                    />
                    <div className="text-sm leading-relaxed text-slate-800">
                      <strong className="font-semibold text-slate-950">
                        Deadline &amp; Compliance Note:{' '}
                      </strong>
                      {service.deadlineNote}
                    </div>
                  </div>
                )}
              </article>

              {/* Common Issues We Help Resolve */}
              {commonIssues.length > 0 && (
                <div>
                  <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                    Common Issues We Help Resolve
                  </h2>
                  <div className="mt-3.5 rounded-2xl border border-slate-200 bg-white p-6 sm:mt-4 sm:p-8">
                    <ul className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                      {commonIssues.map((issue) => (
                        <li key={issue} className="flex items-start gap-3">
                          <Check
                            className="mt-1 h-4 w-4 shrink-0 text-emerald-600"
                            aria-hidden="true"
                          />
                          <span>{issue}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Who Is This Service For */}
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  Who Is This Service For?
                </h2>
                <div className="mt-3.5 rounded-2xl border border-slate-200 bg-white p-6 sm:mt-4 sm:p-8">
                  <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {who.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* What You May Need */}
              <div id="requirements" className="scroll-mt-24">
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  What You May Need
                </h2>
                <div className="mt-3.5 rounded-2xl border border-slate-200 bg-white p-6 sm:mt-4 sm:p-8">
                  <ul className="list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-slate-700 sm:text-base">
                    {requirements.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-col justify-between gap-4 rounded-xl border border-blue-200/80 bg-blue-50/70 p-4 sm:flex-row sm:items-center sm:p-5">
                    <div>
                      <p className="text-sm font-bold text-slate-900">
                        Don&apos;t have your KRA PIN?
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                        Check and verify your KRA PIN using your National ID in our KRA PIN Checker,
                        or apply for a new PIN if you have never registered.
                      </p>
                    </div>
                    <a
                      href={SITE_CONFIG.KRA_CHECKER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-blue-700 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-blue-600 sm:text-sm"
                    >
                      <span>Check KRA PIN with ID</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* How the Service Works */}
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  How the Service Works
                </h2>
                <div className="mt-3.5 rounded-2xl border border-slate-200 bg-white p-6 sm:mt-4 sm:p-8">
                  <ol className="space-y-4">
                    {steps.map((step, index) => (
                      <li key={step} className="flex items-start gap-4">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-mono text-xs font-bold text-slate-800 tabular-nums">
                          0{index + 1}
                        </span>
                        <span className="pt-0.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* FAQs */}
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                  Frequently Asked Questions
                </h2>
                <div className="mt-3.5 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white sm:mt-4">
                  {faqs.map((faq, index) => {
                    const isOpen = openFaqIndex === index;
                    return (
                      <div key={faq.q} className="px-5 py-3.5 sm:px-8 sm:py-4">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                          className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left"
                        >
                          <h3 className="text-sm font-bold text-slate-900 sm:text-base">{faq.q}</h3>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-150 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        <p
                          className={`mt-2 pb-1 text-sm leading-relaxed text-slate-600 sm:text-base ${
                            isOpen ? 'block' : 'sr-only'
                          }`}
                        >
                          {faq.a}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Primary Conversion CTA Band */}
              <div className="rounded-2xl bg-slate-950 p-6 text-white sm:p-10">
                <h2 className="text-balance text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Need {service.name} Assistance?
                </h2>
                <p className="mt-2 text-sm text-slate-300 sm:text-base">
                  Contact Mwash Cyber through WhatsApp or submit your details below to get started.
                </p>
                <p className="mt-3 text-sm text-slate-300">
                  Service fee:{' '}
                  <strong className="font-mono text-base font-bold text-white tabular-nums">
                    KES {service.price.toLocaleString('en-KE')}
                  </strong>
                  <span className="mx-2 text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span>Turnaround: {turnaround}</span>
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={getWhatsAppUrl(service.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-emerald-500 sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <a
                    href={SITE_CONFIG.KRA_CHECKER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 px-5 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-500 hover:text-white sm:w-auto"
                  >
                    <span>Check KRA PIN</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Quick Request Form */}
              <div id="request" className="scroll-mt-20">
                <QuickRequestForm services={allServices} defaultSlug={service.slug} />
              </div>
            </div>

            {/* Sticky Desktop Action Sidebar */}
            <aside className="hidden lg:sticky lg:top-24 lg:col-span-4 lg:block">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold text-slate-500">{service.category}</p>
                <h3 className="mt-1 text-lg font-extrabold text-slate-900">{service.name}</h3>
                <div className="mt-4 space-y-2 border-y border-slate-100 py-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-slate-500">Assistance Fee</span>
                    <span className="font-mono text-2xl font-extrabold text-slate-950 tabular-nums">
                      KES {service.price.toLocaleString('en-KE')}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-slate-500">Turnaround</span>
                    <span className="font-semibold text-emerald-700">{turnaround}</span>
                  </div>
                </div>

                <div className="mt-5 space-y-2.5">
                  <a
                    href="#request"
                    className="flex min-h-[46px] w-full items-center justify-center rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-slate-800"
                  >
                    Submit Service Details
                  </a>

                  <a
                    href={getWhatsAppUrl(service.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-emerald-500"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Start on WhatsApp</span>
                  </a>

                  <a
                    href={SITE_CONFIG.KRA_CHECKER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                  >
                    <span>Check KRA PIN</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <p className="font-semibold text-slate-700">
                    {businessStatus.label} · {businessStatus.nairobiTime}
                  </p>
                  <p className="mt-1">{SITE_CONFIG.BUSINESS_HOURS}</p>
                </div>
              </div>
            </aside>
          </div>

          {/* Other KRA Services */}
          <div className="mt-14 border-t border-slate-200 pt-10">
            <h2 className="text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
              Other KRA Services
            </h2>
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
              {safeRelatedServices.map((related) => (
                <article
                  key={related.slug}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md hover:shadow-slate-900/5 active:scale-[0.99]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-slate-500">
                        {related.category}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                        <ServiceIcon icon={related.icon} className="h-5 w-5" />
                      </div>
                    </div>
                    <h3 className="mt-3.5 text-base font-bold text-slate-900">
                      <a
                        href={`/${related.slug}`}
                        onClick={(e) => handleLink(e, `/${related.slug}`)}
                        className="after:absolute after:inset-0 hover:text-blue-700 focus-visible:outline-none"
                      >
                        {related.name}
                      </a>
                    </h3>
                    <p className="mt-1.5 line-clamp-3 text-sm text-slate-600">{related.intro}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
                    <div>
                      <span className="block font-mono text-sm font-bold text-slate-900 tabular-nums">
                        KES {related.price.toLocaleString('en-KE')}
                      </span>
                      <span className="text-[11px] text-slate-500">
                        {related.turnaround || 'Under 10 mins'}
                      </span>
                    </div>
                    <span className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white">
                      <span>View</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
