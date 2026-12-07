import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  CalendarClock,
  ChevronDown,
  Clock,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { useMemo, useState, type MouseEvent } from 'react';
import {
  HOME_FAQS,
  KENYA_COUNTIES_SERVED,
  KRA_DEADLINES,
  SERVICE_CATEGORIES,
  SITE_CONFIG,
  getWhatsAppUrl,
  type BusinessStatus,
  type KraService,
} from '../data/services.ts';
import { QuickRequestForm } from './QuickRequestForm.tsx';
import { ServiceIcon } from './ServiceIcon.tsx';

interface HomeViewProps {
  services: KraService[];
  businessStatus: BusinessStatus;
  onNavigate: (path: string) => void;
}

export function HomeView({ services, businessStatus, onNavigate }: HomeViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Services');
  const [searchQuery, setSearchQuery] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const filteredServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory =
        selectedCategory === 'All Services' || service.category === selectedCategory;
      const matchesSearch =
        !q ||
        service.name.toLowerCase().includes(q) ||
        service.intro.toLowerCase().includes(q) ||
        service.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [services, selectedCategory, searchQuery]);

  const handleServiceClick = (event: MouseEvent<HTMLAnchorElement>, slug: string) => {
    event.preventDefault();
    onNavigate(`/${slug}`);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 py-10 text-white sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.26),transparent_44%),radial-gradient(circle_at_bottom_left,rgba(16,185,129,0.14),transparent_38%)]"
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
            className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-emerald-400/25 bg-gradient-to-r from-emerald-500/12 via-slate-900/90 to-blue-500/12 p-4 shadow-lg shadow-black/20 backdrop-blur-md sm:mb-10 sm:flex-row sm:items-center sm:p-5"
          >
            <div className="flex items-start gap-3.5 sm:items-center">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-300">
                <BadgeCheck className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-extrabold tracking-tight text-white sm:text-base">
                  KRA Ushuru Mashinani Service Partner
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
                  Official taxpayer support desk by {SITE_CONFIG.BUSINESS_NAME}
                  <span className="mx-2 text-slate-500" aria-hidden="true">
                    ·
                  </span>
                  {SITE_CONFIG.BUSINESS_LOCATION} &amp; nationwide online assistance
                </p>
              </div>
            </div>

            <span className="font-mono text-xs font-medium text-emerald-300 tabular-nums sm:text-right">
              {businessStatus.label} · {businessStatus.nairobiTime}
            </span>
          </div>

          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-7">
              <h1 className="text-balance text-3xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
                KRA Services in Kenya Made Easier
              </h1>

              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:mt-5 sm:text-lg">
                Get fast assistance in under 10 minutes with KRA PIN registration, PIN retrieval,
                iTax email changes, nil returns, P9 returns, Tax Compliance Certificates, penalty
                waivers, and eTIMS onboarding.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-600 px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-150 hover:bg-emerald-500 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center">
                  <a
                    href="#request"
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-slate-500 hover:bg-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Submit Request</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={SITE_CONFIG.KRA_CHECKER_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-600 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
                  >
                    <span>KRA PIN Checker</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Architectural Rate & Operating Hours Panel */}
            <div className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/85 p-6 shadow-xl shadow-black/20 backdrop-blur-sm sm:p-8 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-300 sm:text-sm">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    <span>{SITE_CONFIG.BUSINESS_HOURS}</span>
                  </span>
                </div>

                <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-slate-800/80 pb-5">
                  <div>
                    <p className="text-xs font-medium text-slate-400">Assistance from</p>
                    <div className="mt-1 font-mono text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-5xl">
                      KES 100
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-medium text-slate-400">Turnaround</p>
                    <p className="mt-1 font-mono text-lg font-bold text-emerald-400 tabular-nums">
                      Under 10 Mins
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  Transparent, affordable cyber assistance for individuals, sole traders, and
                  limited companies across all 47 counties in Kenya.
                </p>
              </div>

              <div className="mt-6 rounded-xl border border-slate-800/90 bg-slate-950/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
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
                <p className="mt-1 text-xs text-slate-400">
                  Operated by {SITE_CONFIG.BUSINESS_NAME} · {services.length} KRA Services Available
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Catalog Section */}
      <section id="services" className="py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                KRA Services We Offer
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Tap any service to view exact fees, turnaround time, National ID &amp; KRA PIN
                requirements, step-by-step process, and FAQs.
              </p>
            </div>

            {/* Instant Search */}
            <div className="relative w-full lg:w-80">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <label htmlFor="service-search" className="sr-only">
                Search KRA services
              </label>
              <input
                id="service-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search e.g. eTIMS, P9, TCC, PIN..."
                className="w-full min-h-[48px] rounded-xl border border-slate-200 bg-white pr-4 pl-10 text-base text-slate-900 shadow-2xs placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm"
              />
            </div>
          </div>

          {/* Mobile-first Edge-Bleed Swipeable Category Tabs */}
          <div className="-mx-4 mt-6 px-4 sm:mx-0 sm:mt-7 sm:px-0">
            <div
              role="tablist"
              aria-label="Filter KRA services by category"
              className="flex snap-x gap-1.5 overflow-x-auto rounded-xl border border-slate-200/80 bg-slate-100/90 p-1.5"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`min-h-[42px] snap-start whitespace-nowrap shrink-0 rounded-lg px-4 py-2 text-xs font-semibold transition-all duration-150 sm:text-sm ${
                      active
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredServices.length === 0 ? (
            <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
              <p className="text-base font-semibold text-slate-900">
                No matching KRA service found
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Try clearing your search or switching back to all services.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Services');
                }}
                className="mt-5 inline-flex min-h-[44px] items-center rounded-xl bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
              >
                Show All Services
              </button>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-8 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => (
                <article
                  key={service.slug}
                  className="group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md hover:shadow-slate-900/5 active:scale-[0.99] sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-slate-500">
                        {service.category}
                      </span>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                        <ServiceIcon icon={service.icon} className="h-5 w-5" />
                      </div>
                    </div>

                    <h3 className="mt-3.5 text-lg font-bold tracking-tight text-slate-900">
                      <a
                        href={`/${service.slug}`}
                        onClick={(e) => handleServiceClick(e, service.slug)}
                        className="after:absolute after:inset-0 hover:text-blue-700 focus-visible:outline-none"
                      >
                        {service.name}
                      </a>
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{service.intro}</p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <div>
                      <span className="block font-mono text-base font-bold text-slate-950 tabular-nums">
                        KES {service.price.toLocaleString('en-KE')}
                      </span>
                      <span className="text-xs text-slate-500">{service.turnaround}</span>
                    </div>

                    <span className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-blue-50 px-3.5 py-1.5 text-xs font-bold text-blue-700 transition-colors group-hover:bg-blue-700 group-hover:text-white sm:text-sm">
                      <span>View Service</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Mwash KRA Checker Cross-Link Callout */}
          <div className="mt-10 flex flex-col items-start justify-between gap-6 rounded-2xl border border-slate-800 bg-slate-950 p-6 text-white sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold text-emerald-400">Online KRA PIN Verification</p>
              <h3 className="mt-1.5 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                Check &amp; Verify Your KRA PIN Using Your National ID
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Don&apos;t have your KRA PIN or unsure of your registration status? Check your KRA
                PIN with your National ID in our KRA PIN Checker to confirm taxpayer details before
                filing returns or applying for a TCC.
              </p>
            </div>
            <a
              href={SITE_CONFIG.KRA_CHECKER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-slate-100 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              <span>Check KRA PIN with ID</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Transparent KRA Service Fees & Turnaround Table (Snippet & Client Conversion Magnet) */}
      <section className="border-y border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              KRA Service Fees &amp; Turnaround in Kenya
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Clear pricing with zero hidden charges. Any statutory taxes or penalties payable to
              KRA are settled separately via M-Pesa Paybill 222222.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3.5">KRA Service</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Estimated Turnaround</th>
                  <th className="px-5 py-3.5 text-right">Service Fee</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {services.map((s) => (
                  <tr key={s.slug} className="transition-colors hover:bg-slate-50/80">
                    <td className="px-5 py-3.5 font-semibold text-slate-900">
                      <a
                        href={`/${s.slug}`}
                        onClick={(e) => handleServiceClick(e, s.slug)}
                        className="hover:text-blue-700 hover:underline underline-offset-4"
                      >
                        {s.name}
                      </a>
                    </td>
                    <td className="px-5 py-3.5 text-slate-600">{s.category}</td>
                    <td className="px-5 py-3.5 text-slate-600">{s.turnaround}</td>
                    <td className="px-5 py-3.5 text-right font-mono font-bold text-slate-950 tabular-nums">
                      KES {s.price.toLocaleString('en-KE')}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <a
                        href={`/${s.slug}`}
                        onClick={(e) => handleServiceClick(e, s.slug)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-700 hover:text-blue-800 hover:underline underline-offset-4"
                      >
                        <span>Details</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* KRA Filing Deadlines & Penalties Guide */}
      <section className="py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              KRA Filing Deadlines &amp; Penalties in Kenya
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Avoid late-filing fines by knowing key KRA due dates. Already missed a deadline? We
              can file pending returns and guide your waiver request.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {KRA_DEADLINES.map((item) => (
              <article
                key={item.obligation}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-blue-700">
                    <CalendarClock className="h-4 w-4" aria-hidden="true" />
                    <span>{item.deadline}</span>
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold text-slate-900">{item.obligation}</h3>
                  <p className="mt-2 text-sm text-slate-600">
                    <strong className="font-semibold text-slate-800">Late Penalty:</strong>{' '}
                    {item.penalty}
                  </p>
                </div>

                <div className="mt-5 border-t border-slate-100 pt-4">
                  <a
                    href={`/${item.relatedSlug}`}
                    onClick={(e) => handleServiceClick(e, item.relatedSlug)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-700 hover:text-blue-800 hover:underline underline-offset-4"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why Use Mwash Cyber & Nationwide Kenya Coverage */}
      <section className="border-y border-slate-200 bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Why Kenyan Taxpayers Choose Mwash Cyber
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Fast, accurate Ushuru Mashinani cyber assistance from Nairobi to every county in Kenya.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">01. All 47 Counties Online</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Based in Nairobi and serving taxpayers across {KENYA_COUNTIES_SERVED.slice(0, 6).join(', ')}, and all 47 Kenyan counties remotely.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <Smartphone className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">02. Instant WhatsApp Delivery</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Receive your official KRA PIN certificate, filing acknowledgement receipt, or TCC PDF
                directly on WhatsApp or email in under 10 minutes.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">03. Error-Free iTax Filing</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                We verify PIN status, P9 figures, and tax obligations before submission to prevent
                costly iTax assessment errors.
              </p>
            </div>
          </div>

          <p className="mt-8 text-xs leading-relaxed text-slate-500 sm:text-sm">
            <strong className="font-semibold text-slate-700">Counties &amp; towns served:</strong>{' '}
            {KENYA_COUNTIES_SERVED.join(' · ')} · Nationwide online support across Kenya.
          </p>
        </div>
      </section>

      {/* Common KRA Questions (SEO FAQ Section) */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <h2 className="text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Frequently Asked Questions About KRA Services in Kenya
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Quick answers on KRA PIN registration, nil returns, deadlines, email recovery, and
              fees.
            </p>
          </div>

          <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
            {HOME_FAQS.map((faq, index) => {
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
      </section>

      {/* Request Assistance Section */}
      <section id="request" className="scroll-mt-20 border-t border-slate-200 bg-white py-12 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
            <div className="lg:col-span-5">
              <h2 className="text-balance text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Start Your KRA Request Online
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                Pick the KRA service you need, enter the required details (like your National ID or
                new iTax email), and send a structured request directly to our WhatsApp desk.
              </p>

              <dl className="mt-6 space-y-3.5 border-t border-slate-200 pt-5 text-sm sm:mt-8 sm:pt-6">
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Service Fees</dt>
                  <dd className="font-mono font-semibold text-slate-900 tabular-nums">
                    KES 100 – KES 500
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Operating Hours</dt>
                  <dd className="text-right font-medium text-slate-900">
                    {SITE_CONFIG.BUSINESS_HOURS}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">Current Status</dt>
                  <dd
                    className={`font-semibold ${
                      businessStatus.isOpen ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {businessStatus.label} ({businessStatus.nairobiTime})
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-slate-500">KRA PIN Verification</dt>
                  <dd>
                    <a
                      href={SITE_CONFIG.KRA_CHECKER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-blue-700 hover:underline underline-offset-4"
                    >
                      KRA PIN Checker
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="lg:col-span-7">
              <QuickRequestForm services={services} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
