'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Heart, Landmark, ShieldCheck, CreditCard, CheckCircle2, Lock, AlertCircle } from 'lucide-react';
import { useCurrency } from '@/components/layout/CurrencyProvider';
import {
  CURRENCY_CONFIGS,
  SUPPORTED_CURRENCIES,
  formatCurrencyAmount,
} from '@/lib/currency';
import { SITE_CONFIG, type SupportedCurrency } from '@/data/site-config';
import { PreLaunchConciergeForm } from '@/components/shared/PreLaunchConciergeForm';

declare global {
  interface Window {
    FlutterwaveCheckout?: (config: Record<string, unknown>) => void;
  }
}

const ALLOCATION_OPTIONS = [
  'Where It Helps Most',
  'Skills to Work',
  'Capital Access (Small-Business Guarantee Pool)',
  'Healthy Communities & Clean Water',
  'Clean Energy & Solar Hubs',
  'Food & Nutrition',
  'Community Relief & Giveaways',
  'Core Endowment',
];

const TIER_LABELS_MONTHLY = ['Community Friend', 'Fair Start Builder', 'Pathway Champion', 'Founding Circle'];
const TIER_LABELS_ONETIME = ['Starter Gift', 'Community Builder', 'Pillar Supporter', 'Founding Patron'];

const MIN_AMOUNTS: Record<SupportedCurrency, number> = {
  NGN: 500,
  USD: 5,
  GBP: 5,
  EUR: 5,
};

const FLW_PUBLIC_KEY = process.env.NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY ?? '';

function loadFlutterwaveScript(): Promise<void> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      reject(new Error('Browser required'));
      return;
    }
    if (typeof window.FlutterwaveCheckout === 'function') {
      resolve();
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.flutterwave.com/v3.js"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', () => reject(new Error('Load failed')), { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.flutterwave.com/v3.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Unable to reach Flutterwave checkout'));
    document.body.appendChild(script);
  });
}

/**
 * Live Flutterwave Inline Checkout + Institutional Pledge Workbench
 * - Supports NGN, USD, GBP, and EUR via Flutterwave v3 Inline Checkout
 * - Uses strictly the public Flutterwave key (NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY)
 * - Also offers an Offline Institutional / Bank Pledge tab for major foundations & sponsors
 */
export function DonateWorkbench() {
  const { currency, setCurrency } = useCurrency();
  const cfg = CURRENCY_CONFIGS[currency];

  const [mode, setMode] = useState<'flutterwave' | 'pledge'>('flutterwave');
  const [frequency, setFrequency] = useState<'monthly' | 'one_time'>('one_time');
  const [selectedIndex, setSelectedIndex] = useState(1);
  const [customAmount, setCustomAmount] = useState('');
  const [allocation, setAllocation] = useState(ALLOCATION_OPTIONS[0]);

  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [consent, setConsent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [launching, setLaunching] = useState(false);
  const [receipt, setReceipt] = useState<{
    txRef: string;
    transactionId: string;
    amount: string;
    name: string;
  } | null>(null);

  const presets = frequency === 'monthly' ? cfg.monthlyPresets : cfg.oneTimePresets;
  const tierNames = frequency === 'monthly' ? TIER_LABELS_MONTHLY : TIER_LABELS_ONETIME;
  const minAmount = MIN_AMOUNTS[currency];
  const parsedCustom = Number(customAmount);
  const activeAmount =
    customAmount.trim() && !Number.isNaN(parsedCustom) && parsedCustom > 0
      ? parsedCustom
      : presets[selectedIndex] ?? presets[1];

  const formattedAmount = formatCurrencyAmount(activeAmount, currency);

  const handleFlutterwavePay = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (activeAmount < minAmount) {
      setFormError(`Please enter at least ${formatCurrencyAmount(minAmount, currency)} to process an online gift.`);
      return;
    }
    if (!donorName.trim()) {
      setFormError('Please enter your full name or organization.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(donorEmail.trim())) {
      setFormError('Please enter a valid email address for your receipt.');
      return;
    }
    if (!consent) {
      setFormError('Please confirm that you agree to our Privacy Notice & Donor Policy.');
      return;
    }
    if (!FLW_PUBLIC_KEY) {
      setFormError('Online payment checkout is not configured in this preview environment. You can still submit a pledge using the Institutional Pledge tab.');
      return;
    }

    setLaunching(true);
    try {
      await loadFlutterwaveScript();
    } catch {
      setLaunching(false);
      setFormError('Unable to reach the payment checkout right now. Please check your connection or use the Institutional Pledge tab.');
      return;
    }
    setLaunching(false);

    if (typeof window.FlutterwaveCheckout !== 'function') {
      setFormError('Secure checkout did not initialize. Please try again or use Institutional Pledge.');
      return;
    }

    const txRef = `KGF-${Date.now()}-${Math.floor(Math.random() * 10000)}`;

    window.FlutterwaveCheckout({
      public_key: FLW_PUBLIC_KEY,
      tx_ref: txRef,
      amount: activeAmount,
      currency,
      payment_options: 'card, banktransfer, ussd, mobilemoneyghana, applepay',
      customer: {
        email: donorEmail.trim(),
        phone_number: donorPhone.trim() || undefined,
        name: donorName.trim(),
      },
      meta: {
        foundation: SITE_CONFIG.officialName,
        frequency,
        focus_pillar: allocation,
      },
      customizations: {
        title: SITE_CONFIG.officialName,
        description: `${frequency === 'monthly' ? 'Monthly Supporter Gift' : 'Fair Start Donation'} — ${allocation}`,
        logo: `${SITE_CONFIG.siteUrl}/brand/png/kismet-spark-apple-touch-icon-180x180.png`,
      },
      callback: (response: { status?: string; transaction_id?: string | number; tx_ref?: string }) => {
        if (response.status === 'successful' || response.status === 'completed') {
          setReceipt({
            txRef: response.tx_ref || txRef,
            transactionId: String(response.transaction_id || 'CONFIRMED'),
            amount: formattedAmount,
            name: donorName.trim(),
          });
        }
      },
      onclose: () => {
        // User dismissed modal cleanly without error
      },
    });
  };

  return (
    <div className="space-y-10">

      {/* Payment Mode Toggle: Instant Flutterwave vs Institutional Pledge */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-full bg-[#FFFFFF] p-1.5 border border-[#DDD6C7] shadow-sm">
            <button
              type="button"
              onClick={() => setFrequency('one_time')}
              className={`min-h-[42px] rounded-full px-5 py-2 font-ui text-sm font-bold transition-colors cursor-pointer ${
                frequency === 'one_time'
                  ? 'bg-[#18244B] text-[#F6F2EA]'
                  : 'text-[#18244B] hover:bg-[#F6F2EA]'
              }`}
            >
              One-Time
            </button>
            <button
              type="button"
              onClick={() => setFrequency('monthly')}
              className={`min-h-[42px] rounded-full px-5 py-2 font-ui text-sm font-bold transition-colors cursor-pointer ${
                frequency === 'monthly'
                  ? 'bg-[#18244B] text-[#F6F2EA]'
                  : 'text-[#18244B] hover:bg-[#F6F2EA]'
              }`}
            >
              Monthly
            </button>
          </div>

          <div className="inline-flex rounded-full bg-[#FFFFFF] p-1.5 border border-[#DDD6C7] shadow-sm">
            {SUPPORTED_CURRENCIES.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => {
                  setCurrency(code);
                  setCustomAmount('');
                }}
                className={`min-h-[42px] rounded-full px-4 py-1.5 font-ui text-xs font-extrabold transition-colors cursor-pointer ${
                  currency === code
                    ? 'bg-[#1F6E66] text-[#FFFFFF]'
                    : 'text-[#18244B] hover:bg-[#F6F2EA]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className="inline-flex rounded-full bg-[#FFFFFF] p-1.5 border border-[#DDD6C7] self-start shadow-sm">
          <button
            type="button"
            onClick={() => setMode('flutterwave')}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-1.5 font-ui text-xs font-extrabold transition-colors cursor-pointer ${
              mode === 'flutterwave'
                ? 'bg-[#C85A17] text-[#FFFFFF]'
                : 'text-[#18244B] hover:bg-[#F6F2EA]'
            }`}
          >
            <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pay Online Now</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('pledge')}
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-4 py-1.5 font-ui text-xs font-extrabold transition-colors cursor-pointer ${
              mode === 'pledge'
                ? 'bg-[#18244B] text-[#F6F2EA]'
                : 'text-[#18244B] hover:bg-[#F6F2EA]'
            }`}
          >
            <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Institutional Pledge</span>
          </button>
        </div>
      </div>

      {/* 4-Column Tier Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {presets.map((amt, idx) => {
          const isFeatured = idx === 1;
          const isSelected = !customAmount && selectedIndex === idx;
          return (
            <button
              key={amt}
              type="button"
              onClick={() => {
                setSelectedIndex(idx);
                setCustomAmount('');
              }}
              className={`kgf-card-lift relative rounded-3xl p-7 text-left transition-all flex flex-col justify-between gap-6 border-2 cursor-pointer ${
                isSelected
                  ? 'bg-[#1F6E66] text-[#F6F2EA] border-[#1F6E66] shadow-[0_24px_50px_-24px_rgba(31,110,102,0.5)]'
                  : isFeatured
                  ? 'bg-[#EFEAE0] text-[#18244B] border-[#1F6E66]/35'
                  : 'bg-[#FFFFFF] text-[#18244B] border-[#DDD6C7]/80'
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`font-ui text-xs font-extrabold uppercase tracking-wider whitespace-nowrap ${
                      isSelected ? 'text-[#D8A63B]' : 'text-[#1F6E66]'
                    }`}
                  >
                    {tierNames[idx]}
                  </span>
                  {isFeatured && (
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-ui font-extrabold whitespace-nowrap shrink-0 ${
                        isSelected ? 'bg-[#D8A63B] text-[#18244B]' : 'bg-[#18244B] text-[#F6F2EA]'
                      }`}
                    >
                      <Heart className="h-3 w-3 shrink-0" aria-hidden="true" />
                      Most Chosen
                    </span>
                  )}
                </div>

                <p className="font-ui text-3xl sm:text-4xl font-extrabold tabular-nums tracking-tight">
                  {formatCurrencyAmount(amt, currency)}
                </p>
                <p className={`text-xs ${isSelected ? 'text-[#F6F2EA]/85' : 'text-[#46516F]'}`}>
                  {frequency === 'monthly' ? 'Recurring monthly commitment' : 'Instant secure online gift'}
                </p>
              </div>

              <span
                className={`inline-block rounded-full px-4 py-2 text-center font-ui text-xs font-extrabold ${
                  isSelected ? 'bg-[#F6F2EA] text-[#18244B]' : 'bg-[#18244B] text-[#F6F2EA]'
                }`}
              >
                {isSelected ? 'Selected' : 'Choose Amount'}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Checkout / Pledge Split Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6 min-w-0">
          <div className="rounded-3xl bg-[#FFFFFF] p-7 sm:p-8 border border-[#DDD6C7]/75 space-y-5">
            <div>
              <label
                htmlFor="custom-pledge-amount"
                className="block font-ui text-sm font-bold text-[#18244B] mb-2"
              >
                Or enter your own amount ({currency})
              </label>
              <input
                id="custom-pledge-amount"
                type="number"
                min={minAmount}
                placeholder={`Minimum ${formatCurrencyAmount(minAmount, currency)}`}
                value={customAmount}
                onChange={(e) => setCustomAmount(e.target.value)}
                className="w-full min-h-[48px] rounded-xl border border-[#DDD6C7] bg-[#F6F2EA]/60 px-4 py-2.5 text-sm text-[#18244B] tabular-nums"
              />
            </div>

            <div>
              <label
                htmlFor="pledge-allocation"
                className="block font-ui text-sm font-bold text-[#18244B] mb-2"
              >
                Direct your support toward
              </label>
              <select
                id="pledge-allocation"
                value={allocation}
                onChange={(e) => setAllocation(e.target.value)}
                className="w-full min-h-[48px] rounded-xl border border-[#DDD6C7] bg-[#F6F2EA]/60 px-4 py-2.5 text-sm text-[#18244B]"
              >
                {ALLOCATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div aria-live="polite" className="rounded-2xl bg-[#F6F2EA] p-5 space-y-1">
              <p className="font-ui text-xs font-extrabold uppercase tracking-wider text-[#1F6E66]">
                Your Selected Gift
              </p>
              <p className="font-editorial text-3xl font-bold text-[#18244B] tabular-nums">
                {formattedAmount}{' '}
                <span className="font-ui text-sm font-semibold text-[#46516F]">
                  / {frequency === 'monthly' ? 'month' : 'one-time'}
                </span>
              </p>
              <p className="text-xs text-[#46516F]">Focused on: {allocation}</p>
            </div>
          </div>

          <div className="rounded-3xl bg-[#18244B] p-7 text-[#F6F2EA] space-y-3">
            <div className="flex items-center gap-2 text-[#D8A63B] font-ui text-sm font-bold">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Secure Online Giving &amp; Founding Transparency</span>
            </div>
            <p className="text-sm text-[#F6F2EA]/84 leading-relaxed">
              Online donations in NGN, USD, GBP, and EUR are processed securely via Card, Bank
              Transfer, USSD, or Apple Pay pending full settlement of Kismet Global Foundation&apos;s
              permanent institutional accounts. Every gift is logged toward our open Year-One audit.
            </p>
            <p className="pt-1">
              <Link
                href="/governance/donor-acceptance-policy"
                className="font-ui text-xs font-bold text-[#D8A63B] hover:underline"
              >
                Read our Ethical Giving &amp; 20% Donor Cap Policy →
              </Link>
            </p>
          </div>
        </div>

        <div id="donate-checkout" className="lg:col-span-7 min-w-0">
          {mode === 'flutterwave' ? (
            receipt ? (
              <div className="rounded-3xl bg-[#FFFFFF] border border-[#1F6E66]/35 p-8 sm:p-10 shadow-[0_20px_50px_-24px_rgba(31,110,102,0.28)] space-y-5">
                <div className="flex items-center gap-3 text-[#1F6E66]">
                  <CheckCircle2 className="h-8 w-8 shrink-0" aria-hidden="true" />
                  <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#18244B]">
                    Thank you, {receipt.name}!
                  </h2>
                </div>
                <p className="text-base text-[#46516F] leading-relaxed">
                  Your founding gift of <strong className="text-[#18244B]">{receipt.amount}</strong>{' '}
                  for <strong>{allocation}</strong> has been confirmed. An official receipt has been
                  dispatched to your email.
                </p>
                <div className="rounded-2xl bg-[#F6F2EA] p-4 font-data text-xs text-[#18244B] space-y-1">
                  <p>Reference: {receipt.txRef}</p>
                  <p>Confirmation ID: {receipt.transactionId}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setReceipt(null)}
                  className="kgf-btn-indigo"
                >
                  Make Another Gift
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleFlutterwavePay}
                noValidate
                className="rounded-3xl bg-[#FFFFFF] border border-[#DDD6C7]/85 p-7 sm:p-10 shadow-[0_20px_50px_-26px_rgba(24,36,75,0.2)] space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F0EE] px-3 py-1 font-ui text-[11px] font-extrabold uppercase tracking-wider text-[#1F6E66]">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      Secure Online Giving
                    </span>
                    <h2 className="font-editorial text-3xl font-bold text-[#18244B] mt-2">
                      Complete Your {formattedAmount} Gift
                    </h2>
                  </div>
                  <span className="font-data text-[11px] font-semibold text-[#1F6E66]">
                    {FLW_PUBLIC_KEY ? '● Instant Checkout Ready' : '○ Pledge Mode'}
                  </span>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="rounded-2xl bg-[#FDF2EC] border border-[#C85A17]/40 p-4 flex items-start gap-3 text-sm text-[#9A3A0A]"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="flw-name" className="block font-ui text-xs font-extrabold uppercase tracking-wider text-[#18244B] mb-2">
                      Full Name or Organization *
                    </label>
                    <input
                      id="flw-name"
                      type="text"
                      required
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      placeholder="Chidi Nwosu"
                      className="w-full min-h-[48px] rounded-xl border border-[#DDD6C7] bg-[#F6F2EA]/50 px-4 py-2.5 text-sm text-[#18244B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="flw-email" className="block font-ui text-xs font-extrabold uppercase tracking-wider text-[#18244B] mb-2">
                      Email Address (For Receipt) *
                    </label>
                    <input
                      id="flw-email"
                      type="email"
                      required
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-[48px] rounded-xl border border-[#DDD6C7] bg-[#F6F2EA]/50 px-4 py-2.5 text-sm text-[#18244B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="flw-phone" className="block font-ui text-xs font-extrabold uppercase tracking-wider text-[#18244B] mb-2">
                    Phone / WhatsApp Number (Optional)
                  </label>
                  <input
                    id="flw-phone"
                    type="tel"
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full min-h-[48px] rounded-xl border border-[#DDD6C7] bg-[#F6F2EA]/50 px-4 py-2.5 text-sm text-[#18244B]"
                  />
                </div>

                <label className="flex items-start gap-3 cursor-pointer text-xs text-[#46516F] leading-relaxed">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 rounded border-[#DDD6C7] accent-[#1F6E66]"
                  />
                  <span>
                    I confirm this gift complies with Kismet Global Foundation&apos;s{' '}
                    <Link href="/governance/donor-acceptance-policy" className="font-bold text-[#1F6E66] underline">
                      Ethical Giving Policy
                    </Link>{' '}
                    and{' '}
                    <Link href="/legal/ndpa-privacy" className="font-bold text-[#1F6E66] underline">
                      NDPA Privacy Notice
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={launching}
                  className="kgf-cta-primary w-full !min-h-[56px] disabled:opacity-70"
                >
                  <CreditCard className="h-5 w-5" aria-hidden="true" />
                  <span>{launching ? 'Opening Secure Checkout...' : `Donate ${formattedAmount} Now`}</span>
                </button>

                <p className="text-center text-xs text-[#46516F]">
                  Supports Visa, Mastercard, Verve, Bank Transfer, USSD &amp; Apple Pay · 256-bit
                  TLS Encrypted
                </p>
              </form>
            )
          ) : (
            <PreLaunchConciergeForm
              title="Register an Institutional or Bank Pledge"
              subtitle="Prefer direct bank transfer, multi-year coalition funding, or an institutional invoice? Leave your details and our Giving Desk will coordinate personally."
              subjectPrefix={`Institutional Pledge — ${formattedAmount}`}
              submitLabel={`Register ${formattedAmount} Pledge`}
              accentPrimary
              extraSummaryLines={[
                `Pledge Amount: ${formattedAmount} (${frequency === 'monthly' ? 'Monthly' : 'One-Time'})`,
                `Focus Area: ${allocation}`,
              ]}
              fields={[
                { name: 'donorName', label: 'Your Name or Organization', type: 'text', required: true, placeholder: 'Chidi Nwosu' },
                { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
                {
                  name: 'donorType',
                  label: 'Giving As',
                  type: 'select',
                  required: true,
                  options: [
                    'Foundation or Institutional Partner',
                    'Corporate Sponsor',
                    'Diaspora Giving Circle',
                    'In-Kind Equipment / Services',
                  ],
                },
                { name: 'country', label: 'City & Country', type: 'text', placeholder: 'Lagos / London / New York' },
                {
                  name: 'notes',
                  label: 'Notes or Call Request (Optional)',
                  type: 'textarea',
                  placeholder: 'Share any focus pillar or briefing request.',
                },
              ]}
            />
          )}
        </div>
      </div>
    </div>
  );
}
