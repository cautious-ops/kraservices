import { CheckCircle2, Loader2, MessageCircle } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { type KraService } from '../data/services.ts';

interface QuickRequestFormProps {
  services: KraService[];
  defaultSlug?: string;
}

interface SubmissionSuccess {
  referenceCode: string;
  serviceName: string;
  whatsappUrl: string;
}

export function QuickRequestForm({ services, defaultSlug }: QuickRequestFormProps) {
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceSlug, setServiceSlug] = useState(
    defaultSlug || services[0]?.slug || 'kra-pin-registration'
  );
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<SubmissionSuccess | null>(null);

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

    setSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: clientName.trim(),
          phone: cleanedPhone,
          serviceSlug,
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
      });
    } catch {
      setError('Network error while submitting request. You can still reach us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <h3 className="text-lg font-bold text-slate-900">Request Prepared</h3>
            <p className="mt-1 text-sm text-slate-700">
              Reference{' '}
              <span className="font-mono font-semibold text-slate-900">
                {success.referenceCode}
              </span>{' '}
              for {success.serviceName}. Tap below to open WhatsApp with your details pre-filled.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={success.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Continue on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setSuccess(null);
                  setNotes('');
                }}
                className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
              >
                New Request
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
      <h3 className="text-lg font-bold text-slate-900">Quick Assistance Request</h3>
      <p className="mt-1 text-sm text-slate-600">
        Select the KRA service you need and generate a pre-filled WhatsApp request with a reference
        number.
      </p>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="req-name" className="block text-sm font-medium text-slate-700">
            Your Name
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
          onChange={(e) => setServiceSlug(e.target.value)}
          className="mt-1.5 w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-3.5 text-base text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:text-sm"
        >
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>
              {s.name} — KES {s.price.toLocaleString('en-KE')}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="req-notes" className="block text-sm font-medium text-slate-700">
          Additional Details (Optional)
        </label>
        <textarea
          id="req-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Mention tax year, missing old email, or specific question (do not share passwords here)."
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
            <span>Prepare WhatsApp Request</span>
          )}
        </button>
      </div>
    </form>
  );
}
