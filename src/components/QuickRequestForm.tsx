import { ArrowUpRight, CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import { SITE_CONFIG, type KraService } from '../data/services.ts';

interface QuickRequestFormProps {
  services: KraService[];
  defaultSlug?: string;
}

interface DynamicFieldConfig {
  key: string;
  label: string;
  type: 'text' | 'email' | 'select';
  placeholder?: string;
  required?: boolean;
  options?: string[];
  helperCheckerLink?: boolean;
}

const SERVICE_FIELDS: Record<string, DynamicFieldConfig[]> = {
  'kra-pin-registration': [
    {
      key: 'nationalId',
      label: 'National ID Number',
      type: 'text',
      placeholder: 'e.g. 34567890',
      required: true,
    },
    {
      key: 'email',
      label: 'Working Email Address',
      type: 'email',
      placeholder: 'e.g. name@example.com',
      required: true,
    },
    {
      key: 'county',
      label: 'County / Town',
      type: 'text',
      placeholder: 'e.g. Nairobi',
    },
  ],
  'kra-pin-retrieval': [
    {
      key: 'nationalId',
      label: 'National ID Number',
      type: 'text',
      placeholder: 'e.g. 34567890',
      required: true,
    },
    {
      key: 'kraPin',
      label: 'Known KRA PIN (Optional)',
      type: 'text',
      placeholder: 'e.g. A001234567Z',
      helperCheckerLink: true,
    },
    {
      key: 'email',
      label: 'Email to Receive Certificate',
      type: 'email',
      placeholder: 'e.g. name@example.com',
    },
  ],
  'kra-email-change': [
    {
      key: 'nationalId',
      label: 'National ID Number',
      type: 'text',
      placeholder: 'e.g. 34567890',
      required: true,
    },
    {
      key: 'kraPin',
      label: 'KRA PIN',
      type: 'text',
      placeholder: 'e.g. A001234567Z',
      helperCheckerLink: true,
    },
    {
      key: 'newEmail',
      label: 'New Email Address',
      type: 'email',
      placeholder: 'Enter the new email for iTax',
      required: true,
    },
    {
      key: 'oldEmailAccess',
      label: 'Can you access the old email?',
      type: 'select',
      options: ['No, lost access to old email', 'Yes, I still have access'],
    },
  ],
  'nil-returns-filing': [
    {
      key: 'nationalId',
      label: 'National ID Number',
      type: 'text',
      placeholder: 'e.g. 34567890',
      required: true,
    },
    {
      key: 'kraPin',
      label: 'KRA PIN',
      type: 'text',
      placeholder: 'e.g. A001234567Z',
      helperCheckerLink: true,
    },
    {
      key: 'taxYear',
      label: 'Return Year / Period',
      type: 'select',
      options: ['2025', '2024', '2023', '2022 or earlier'],
    },
    {
      key: 'obligation',
      label: 'Tax Obligation',
      type: 'select',
      options: ['Income Tax - Resident Individual', 'Income Tax - Company', 'VAT / PAYE / Other'],
    },
  ],
  'p9-returns': [
    {
      key: 'nationalId',
      label: 'National ID Number',
      type: 'text',
      placeholder: 'e.g. 34567890',
      required: true,
    },
    {
      key: 'kraPin',
      label: 'KRA PIN',
      type: 'text',
      placeholder: 'e.g. A001234567Z',
      helperCheckerLink: true,
    },
    {
      key: 'taxYear',
      label: 'Tax Year',
      type: 'select',
      options: ['2025', '2024', '2023', 'Multiple Years'],
    },
    {
      key: 'hasP9',
      label: 'P9 Form Availability',
      type: 'select',
      options: ['Ready to share on WhatsApp', 'Need guidance getting P9 details'],
    },
  ],
  'individual-kra-returns': [
    {
      key: 'nationalId',
      label: 'National ID Number',
      type: 'text',
      placeholder: 'e.g. 34567890',
      required: true,
    },
    {
      key: 'kraPin',
      label: 'KRA PIN',
      type: 'text',
      placeholder: 'e.g. A001234567Z',
      helperCheckerLink: true,
    },
    {
      key: 'taxYear',
      label: 'Tax Year',
      type: 'select',
      options: ['2025', '2024', '2023', 'Multiple Years'],
    },
    {
      key: 'incomeType',
      label: 'Income Source',
      type: 'select',
      options: ['Employment (P9)', 'Employment + Extra Income', 'No Income (Nil)'],
    },
  ],
  'business-kra-returns': [
    {
      key: 'nationalId',
      label: 'National ID Number',
      type: 'text',
      placeholder: 'e.g. 34567890',
      required: true,
    },
    {
      key: 'kraPin',
      label: 'KRA PIN',
      type: 'text',
      placeholder: 'e.g. A001234567Z',
      helperCheckerLink: true,
    },
    {
      key: 'businessName',
      label: 'Business / Trading Name',
      type: 'text',
      placeholder: 'e.g. Mwash Ventures',
      required: true,
    },
    {
      key: 'taxYear',
      label: 'Return Period / Year',
      type: 'text',
      placeholder: 'e.g. 2025 or Monthly TOT',
    },
  ],
  'company-annual-return': [
    {
      key: 'businessName',
      label: 'Registered Company Name',
      type: 'text',
      placeholder: 'e.g. Acme Kenya Ltd',
      required: true,
    },
    {
      key: 'kraPin',
      label: 'Company KRA PIN',
      type: 'text',
      placeholder: 'e.g. P051234567Z',
      helperCheckerLink: true,
    },
    {
      key: 'nationalId',
      label: 'Director National ID Number',
      type: 'text',
      placeholder: 'e.g. 34567890',
      required: true,
    },
    {
      key: 'taxYear',
      label: 'Financial / Tax Year',
      type: 'select',
      options: ['2025', '2024', '2023', 'Multiple Years'],
    },
  ],
  'kra-tcc-application': [
    {
      key: 'nationalId',
      label: 'National ID Number',
      type: 'text',
      placeholder: 'e.g. 34567890',
      required: true,
    },
    {
      key: 'kraPin',
      label: 'KRA PIN',
      type: 'text',
      placeholder: 'e.g. A001234567Z',
      helperCheckerLink: true,
    },
    {
      key: 'tccPurpose',
      label: 'Purpose of TCC',
      type: 'select',
      options: ['Employment / Job Application', 'Tender / Procurement', 'Business / Bank', 'Other'],
    },
  ],
  'kra-waiver-application': [
    {
      key: 'nationalId',
      label: 'National ID Number',
      type: 'text',
      placeholder: 'e.g. 34567890',
      required: true,
    },
    {
      key: 'kraPin',
      label: 'KRA PIN',
      type: 'text',
      placeholder: 'e.g. A001234567Z',
      helperCheckerLink: true,
    },
    {
      key: 'obligation',
      label: 'Affected Tax Obligation',
      type: 'select',
      options: ['Income Tax - Individual', 'Income Tax - Company', 'VAT', 'PAYE', 'Turnover Tax'],
    },
    {
      key: 'taxYear',
      label: 'Penalty Period / Year',
      type: 'text',
      placeholder: 'e.g. 2022–2024',
    },
  ],
  'etims-onboarding': [
    {
      key: 'nationalId',
      label: 'National ID Number',
      type: 'text',
      placeholder: 'e.g. 34567890',
      required: true,
    },
    {
      key: 'kraPin',
      label: 'KRA PIN',
      type: 'text',
      placeholder: 'e.g. A001234567Z',
      helperCheckerLink: true,
    },
    {
      key: 'businessName',
      label: 'Business Name',
      type: 'text',
      placeholder: 'e.g. Mwash Supplies',
      required: true,
    },
    {
      key: 'email',
      label: 'Business Email Address',
      type: 'email',
      placeholder: 'e.g. business@example.com',
      required: true,
    },
  ],
};

interface SubmissionSuccess {
  referenceCode: string;
  serviceName: string;
  whatsappUrl: string;
  details: Record<string, string>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function QuickRequestForm({ services, defaultSlug }: QuickRequestFormProps) {
  const initialSlug = defaultSlug || services[0]?.slug || 'kra-pin-registration';
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceSlug, setServiceSlug] = useState(initialSlug);
  const [details, setDetails] = useState<Record<string, string>>({});
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

  useEffect(() => {
    if (defaultSlug) {
      setServiceSlug(defaultSlug);
    }
  }, [defaultSlug]);

  const activeFields = SERVICE_FIELDS[serviceSlug] || [];
  const selectedService = services.find((s) => s.slug === serviceSlug);

  const handleServiceChange = (nextSlug: string) => {
    setServiceSlug(nextSlug);
    setError(null);
    // Pre-populate default values for select inputs on the newly selected service
    const nextFields = SERVICE_FIELDS[nextSlug] || [];
    setDetails((prev) => {
      const updated: Record<string, string> = {};
      if (prev.nationalId) updated.nationalId = prev.nationalId;
      if (prev.kraPin) updated.kraPin = prev.kraPin;
      for (const f of nextFields) {
        if (f.type === 'select' && f.options?.length && !updated[f.key]) {
          updated[f.key] = prev[f.key] || f.options[0];
        } else if (prev[f.key]) {
          updated[f.key] = prev[f.key];
        }
      }
      return updated;
    });
  };

  useEffect(() => {
    const fields = SERVICE_FIELDS[serviceSlug] || [];
    setDetails((prev) => {
      let changed = false;
      const next = { ...prev };
      for (const f of fields) {
        if (f.type === 'select' && f.options?.length && !next[f.key]) {
          next[f.key] = f.options[0];
          changed = true;
        }
      }
      return changed ? next : prev;
    });
  }, [serviceSlug]);

  const setFieldValue = (key: string, value: string) => {
    setDetails((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError(null);

    if (clientName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    const cleanedPhone = phone.replace(/[\s()-]/g, '');
    if (!/^(\+?254|0)[17]\d{8}$/.test(cleanedPhone)) {
      setError('Enter a valid Kenyan mobile number (e.g. 0707637143 or +254707637143).');
      return;
    }

    const payloadDetails: Record<string, string> = {};
    for (const field of activeFields) {
      const val = (details[field.key] || '').trim();
      if (field.required && !val) {
        setError(`Please enter your ${field.label.toLowerCase()}.`);
        return;
      }
      if (val && field.type === 'email' && !EMAIL_REGEX.test(val)) {
        setError(`Please enter a valid ${field.label.toLowerCase()}.`);
        return;
      }
      if (val) {
        payloadDetails[field.key] = val;
      }
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: clientName.trim(),
          phone: cleanedPhone,
          serviceSlug,
          details: payloadDetails,
          notes: notes.trim(),
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(data.error || 'Could not submit your request. Please try again.');
        return;
      }

      setSuccess({
        referenceCode: data.referenceCode,
        serviceName: data.serviceName,
        whatsappUrl: data.whatsappUrl,
        details: data.details || payloadDetails,
      });
    } catch {
      setError('Network error while submitting request. You can still reach us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
          <div className="w-full">
            <h3 className="text-lg font-bold text-slate-900">Request Prepared</h3>
            <p className="mt-1 text-sm text-slate-700">
              Reference{' '}
              <span className="font-mono font-semibold text-slate-900">
                {success.referenceCode}
              </span>{' '}
              for <strong>{success.serviceName}</strong>. Tap below to send these details directly
              on WhatsApp.
            </p>

            {Object.keys(success.details).length > 0 && (
              <dl className="mt-4 grid grid-cols-1 gap-2 rounded-xl border border-emerald-200/80 bg-white/80 p-4 text-xs sm:grid-cols-2">
                {Object.entries(success.details).map(([key, value]) => {
                  const fieldLabel =
                    activeFields.find((f) => f.key === key)?.label || key;
                  return (
                    <div key={key}>
                      <dt className="text-slate-500">{fieldLabel}</dt>
                      <dd className="font-medium text-slate-900 break-all">{value}</dd>
                    </div>
                  );
                })}
              </dl>
            )}

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={success.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-500 sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Send on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSuccess(null);
                  setNotes('');
                }}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:w-auto"
              >
                Edit or New Request
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"
      noValidate
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-lg font-bold text-slate-900">Submit Service Details</h3>
        {selectedService && (
          <span className="font-mono text-sm font-bold text-emerald-700 tabular-nums">
            KES {selectedService.price.toLocaleString('en-KE')} · {selectedService.turnaround}
          </span>
        )}
      </div>
      <p className="mt-1 text-sm text-slate-600">
        Fill in the required information for your selected KRA service. Never share your iTax
        password here.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="req-name" className="block text-sm font-medium text-slate-700">
            Your Full Name
          </label>
          <input
            id="req-name"
            type="text"
            required
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            placeholder="e.g. Samuel Mwangi"
            className="mt-1.5 w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm"
          />
        </div>

        <div>
          <label htmlFor="req-phone" className="block text-sm font-medium text-slate-700">
            WhatsApp / Phone Number
          </label>
          <input
            id="req-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0707637143"
            className="mt-1.5 w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="req-service" className="block text-sm font-medium text-slate-700">
          KRA Service Needed
        </label>
        <select
          id="req-service"
          value={serviceSlug}
          onChange={(e) => handleServiceChange(e.target.value)}
          className="mt-1.5 w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm"
        >
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name} — KES {s.price.toLocaleString('en-KE')}
            </option>
          ))}
        </select>
      </div>

      {/* Dynamic Service-Specific Fields */}
      {activeFields.length > 0 && (
        <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-slate-200/80 bg-slate-50/70 p-4 sm:grid-cols-2 sm:p-5">
          {activeFields.map((field) => {
            const inputId = `req-field-${field.key}`;
            return (
              <div key={field.key} className={field.key === 'newEmail' ? 'sm:col-span-2' : ''}>
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor={inputId} className="block text-sm font-medium text-slate-700">
                    {field.label}
                    {field.required && <span className="ml-0.5 text-red-600">*</span>}
                  </label>
                  {field.helperCheckerLink && (
                    <a
                      href={SITE_CONFIG.KRA_CHECKER_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-xs font-semibold text-blue-700 hover:underline underline-offset-4"
                    >
                      <span>Check with ID</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </div>

                {field.type === 'select' ? (
                  <select
                    id={inputId}
                    value={details[field.key] || field.options?.[0] || ''}
                    onChange={(e) => setFieldValue(field.key, e.target.value)}
                    className="mt-1.5 w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm"
                  >
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id={inputId}
                    type={field.type}
                    required={field.required}
                    value={details[field.key] || ''}
                    onChange={(e) => setFieldValue(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    className={`mt-1.5 w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm ${
                      field.key === 'kraPin' || field.key === 'nationalId' ? 'font-mono' : ''
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}

      <div className="mt-4">
        <label htmlFor="req-notes" className="block text-sm font-medium text-slate-700">
          Additional Details (Optional)
        </label>
        <textarea
          id="req-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any extra details or questions (do not enter passwords here)."
          className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm"
        />
      </div>

      {error && (
        <p role="alert" className="mt-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      <div className="mt-5">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.99] disabled:opacity-60 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Preparing Request...</span>
            </>
          ) : (
            <span>Prepare &amp; Send via WhatsApp</span>
          )}
        </button>
      </div>
    </form>
  );
}
