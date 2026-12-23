'use client';

import { useState } from 'react';
import { z } from 'zod';
import { CheckCircle2, Copy, Mail, MessageCircle, AlertCircle } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site-config';

export interface ConciergeField {
  name: string;
  label: string;
  type: 'text' | 'email' | 'select' | 'textarea';
  required?: boolean;
  placeholder?: string;
  options?: string[];
}

interface PreLaunchConciergeFormProps {
  title: string;
  subtitle: string;
  subjectPrefix: string;
  submitLabel: string;
  fields: ConciergeField[];
  extraSummaryLines?: string[];
  accentPrimary?: boolean;
  subscribeNewsletter?: boolean;
}

/**
 * Clean, Human-Friendly Message & Pledge Form
 * - Zero robotic technical badges or raw code blocks
 * - Validated cleanly with Zod and hands off seamlessly to Email or WhatsApp
 */
export function PreLaunchConciergeForm({
  title,
  subtitle,
  subjectPrefix,
  submitLabel,
  fields,
  extraSummaryLines = [],
  accentPrimary = false,
  subscribeNewsletter = false,
}: PreLaunchConciergeFormProps) {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    fields.forEach((f) => {
      init[f.name] = f.type === 'select' && f.options?.[0] ? f.options[0] : '';
    });
    return init;
  });
  const [consent, setConsent] = useState(false);
  const [honeypot, setHoneypot] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sentDirectly, setSentDirectly] = useState(false);
  const [welcomeSent, setWelcomeSent] = useState(false);
  const [readySummary, setReadySummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const shape: Record<string, z.ZodTypeAny> = {};
    fields.forEach((f) => {
      if (f.type === 'email') {
        shape[f.name] = f.required
          ? z.string().trim().email('Please enter a valid email address.')
          : z.string().trim().email('Please enter a valid email address.').or(z.literal(''));
      } else {
        shape[f.name] = f.required
          ? z.string().trim().min(2, `Please share your ${f.label.toLowerCase()}.`)
          : z.string().trim();
      }
    });

    const parsed = z.object(shape).safeParse(values);
    const nextErrors: Record<string, string> = {};

    if (!parsed.success) {
      parsed.error.issues.forEach((issue) => {
        const key = String(issue.path[0] ?? '');
        if (key) nextErrors[key] = issue.message;
      });
    }
    if (!consent) {
      nextErrors._consent = 'Please tick the box so we can send your message.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setReadySummary(null);
      setSentDirectly(false);
      setWelcomeSent(false);
      return;
    }

    setErrors({});
    const filledEntries = fields
      .filter((f) => (values[f.name] ?? '').trim().length > 0)
      .map((f) => ({ label: f.label, value: values[f.name].trim(), type: f.type }));

    const lines = [
      `${subjectPrefix} — Kismet Global Foundation`,
      '',
      ...extraSummaryLines,
      ...filledEntries.map((entry) => `${entry.label}: ${entry.value}`),
    ];
    const summaryText = lines.join('\n');

    // Attempt direct delivery via Cloudflare Worker + Resend when hosted over HTTP(S).
    // Falls back seamlessly to Email / WhatsApp / Copy when previewed locally or offline.
    let delivered = false;
    let welcomeDelivered = false;
    if (typeof window !== 'undefined' && window.location.protocol.startsWith('http')) {
      const emailField = filledEntries.find((entry) => entry.type === 'email');
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 9000);
      setSubmitting(true);
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            subjectPrefix,
            pagePath: window.location.pathname,
            extraSummaryLines,
            replyTo: emailField?.value || '',
            subscribeNewsletter,
            subscriber: subscribeNewsletter
              ? {
                  email: emailField?.value || '',
                  fullName: (values.fullName ?? '').trim(),
                  interest: (values.interest ?? '').trim(),
                  location: (values.location ?? '').trim(),
                }
              : undefined,
            _website: honeypot,
            entries: filledEntries.map(({ label, value }) => ({ label, value })),
          }),
        });
        if (res.ok) {
          const json = (await res.json()) as { ok?: boolean; welcomeSent?: boolean };
          if (json.ok) {
            delivered = true;
            welcomeDelivered = Boolean(json.welcomeSent);
          }
        }
      } catch {
        // Offline, local static preview, or endpoint unavailable -> clean fallback below
      } finally {
        window.clearTimeout(timeoutId);
        setSubmitting(false);
      }
    }

    setSentDirectly(delivered);
    setWelcomeSent(welcomeDelivered);
    setReadySummary(summaryText);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (!readySummary) return;
    try {
      await navigator.clipboard.writeText(readySummary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const mailtoUrl = readySummary
    ? `mailto:${SITE_CONFIG.contactEmail}?subject=${encodeURIComponent(subjectPrefix)}&body=${encodeURIComponent(readySummary)}`
    : '#';

  const whatsappUrl = readySummary
    ? `${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(readySummary)}`
    : '#';

  return (
    <div className="rounded-3xl bg-[#FFFFFF] p-7 sm:p-9 shadow-[0_18px_45px_-28px_rgba(24,36,75,0.2)] border border-[#DDD6C7]/75">
      <div className="mb-6">
        <h3 className="font-editorial text-3xl font-semibold text-[#18244B]">{title}</h3>
        <p className="mt-1.5 text-sm text-[#46516F] leading-relaxed">{subtitle}</p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Subtle honeypot trap for automated spam bots (hidden from humans & screen readers) */}
        <div aria-hidden="true" className="hidden">
          <label htmlFor={`form-${subjectPrefix}-website`}>Website</label>
          <input
            id={`form-${subjectPrefix}-website`}
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {fields.map((field) => {
            const isFull = field.type === 'textarea';
            const errorMsg = errors[field.name];
            return (
              <div key={field.name} className={isFull ? 'sm:col-span-2' : ''}>
                <label
                  htmlFor={`form-${subjectPrefix}-${field.name}`}
                  className="block font-ui text-sm font-bold text-[#18244B] mb-1.5"
                >
                  {field.label}
                  {field.required && <span className="text-[#C85A17] ml-0.5">*</span>}
                </label>

                {field.type === 'select' ? (
                  <select
                    id={`form-${subjectPrefix}-${field.name}`}
                    value={values[field.name] ?? ''}
                    onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full min-h-[48px] rounded-xl border border-[#DDD6C7] bg-[#F6F2EA]/60 px-4 py-2.5 text-sm text-[#18244B] focus:border-[#18244B] focus:bg-[#FFFFFF]"
                  >
                    {field.options?.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                ) : field.type === 'textarea' ? (
                  <textarea
                    id={`form-${subjectPrefix}-${field.name}`}
                    rows={4}
                    placeholder={field.placeholder}
                    value={values[field.name] ?? ''}
                    onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full rounded-xl border border-[#DDD6C7] bg-[#F6F2EA]/60 px-4 py-3 text-sm text-[#18244B] focus:border-[#18244B] focus:bg-[#FFFFFF]"
                  />
                ) : (
                  <input
                    id={`form-${subjectPrefix}-${field.name}`}
                    type={field.type}
                    placeholder={field.placeholder}
                    value={values[field.name] ?? ''}
                    onChange={(e) => setValues((prev) => ({ ...prev, [field.name]: e.target.value }))}
                    className="w-full min-h-[48px] rounded-xl border border-[#DDD6C7] bg-[#F6F2EA]/60 px-4 py-2.5 text-sm text-[#18244B] focus:border-[#18244B] focus:bg-[#FFFFFF]"
                  />
                )}

                {errorMsg && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#C85A17]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="pt-1">
          <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#46516F] cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#DDD6C7] accent-[#1F6E66]"
            />
            <span>
              I agree to share this message directly with the Kismet Global Foundation team in line with
              your Privacy Policy.
            </span>
          </label>
          {errors._consent && (
            <p role="alert" className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-[#C85A17]">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors._consent}</span>
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className={`${accentPrimary ? 'kgf-cta-primary' : 'kgf-btn-indigo'} w-full sm:w-auto disabled:opacity-70`}
        >
          {submitting ? 'Sending...' : submitLabel}
        </button>
      </form>

      {readySummary && (
        <div
          role="status"
          aria-live="polite"
          className="mt-6 rounded-2xl bg-[#E5F0EE] p-5 sm:p-6 space-y-4"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-5 w-5 text-[#1F6E66] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-ui font-bold text-sm text-[#18244B]">
                {sentDirectly
                  ? subscribeNewsletter
                    ? "You're on the list—thank you for joining Kismet Updates."
                    : 'Thank you—your note has been sent to our team.'
                  : 'Thank you—your note is ready to send directly to our team.'}
              </p>
              <p className="text-xs text-[#46516F] mt-0.5">
                {sentDirectly
                  ? subscribeNewsletter
                    ? welcomeSent
                      ? "We've sent a welcome note to your inbox and will only write when scholarships, small-business backing, or open playbooks go live."
                      : "Our team has your sign-up and will only write when scholarships, small-business backing, or open playbooks go live."
                    : 'We read every message carefully and reply within 24 business hours. Need a faster chat? Reach us on WhatsApp below.'
                  : 'Pick Email or WhatsApp below and your details will pre-fill automatically.'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {!sentDirectly && (
              <a href={mailtoUrl} className="kgf-btn-indigo !min-h-[44px] !text-sm">
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Open in Email</span>
              </a>
            )}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="kgf-btn-outline !min-h-[44px] !text-sm bg-[#FFFFFF]"
            >
              <MessageCircle className="h-4 w-4 text-[#1F6E66]" aria-hidden="true" />
              <span>Continue on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="kgf-btn-outline !min-h-[44px] !text-sm bg-[#FFFFFF]"
            >
              <Copy className="h-4 w-4" aria-hidden="true" />
              <span>{copied ? 'Copied!' : 'Copy Note'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
