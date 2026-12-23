import type { SupportedCurrency } from '@/data/site-config';

export interface CurrencyConfig {
  code: SupportedCurrency;
  symbol: string;
  label: string;
  locale: string;
  railLabel: string;
  monthlyPresets: number[];
  oneTimePresets: number[];
  defaultMonthly: number;
  defaultOneTime: number;
  // Indicative planning conversion vs USD strictly for the interactive calculator (never audited accounting)
  planningPerUsd: number;
}

export const CURRENCY_CONFIGS: Record<SupportedCurrency, CurrencyConfig> = {
  NGN: {
    code: 'NGN',
    symbol: '₦',
    label: 'Nigerian Naira (NGN)',
    locale: 'en-NG',
    railLabel: 'Paystack / Flutterwave (Post-KYC) & Direct NGN Wire',
    monthlyPresets: [10000, 25000, 50000, 100000],
    oneTimePresets: [25000, 75000, 150000, 500000],
    defaultMonthly: 25000,
    defaultOneTime: 75000,
    planningPerUsd: 1600,
  },
  USD: {
    code: 'USD',
    symbol: '$',
    label: 'US Dollar (USD)',
    locale: 'en-US',
    railLabel: 'International Card Gateway (Post-KYC) & USD Wire',
    monthlyPresets: [15, 35, 75, 150],
    oneTimePresets: [50, 150, 500, 1000],
    defaultMonthly: 35,
    defaultOneTime: 150,
    planningPerUsd: 1,
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    label: 'British Pound (GBP)',
    locale: 'en-GB',
    railLabel: 'International Card Gateway (Post-KYC) & GBP Wire',
    monthlyPresets: [12, 30, 60, 120],
    oneTimePresets: [40, 120, 400, 800],
    defaultMonthly: 30,
    defaultOneTime: 120,
    planningPerUsd: 0.79,
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    label: 'Euro (EUR)',
    locale: 'en-IE',
    railLabel: 'International Card Gateway (Post-KYC) & EUR SEPA/Wire',
    monthlyPresets: [15, 35, 70, 140],
    oneTimePresets: [50, 140, 450, 900],
    defaultMonthly: 35,
    defaultOneTime: 140,
    planningPerUsd: 0.92,
  },
};

export const SUPPORTED_CURRENCIES: SupportedCurrency[] = ['NGN', 'USD', 'GBP', 'EUR'];

export function isSupportedCurrency(value: string | null | undefined): value is SupportedCurrency {
  return value === 'NGN' || value === 'USD' || value === 'GBP' || value === 'EUR';
}

export function formatCurrencyAmount(amount: number, currency: SupportedCurrency): string {
  const cfg = CURRENCY_CONFIGS[currency];
  return new Intl.NumberFormat(cfg.locale, {
    style: 'currency',
    currency: cfg.code,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Plain-English illustrative pilot allocation equivalence (clearly labeled as Year 1 Pilot Planning Estimate).
 */
export function describePilotAllocation(amount: number, currency: SupportedCurrency): string {
  const usdEquivalent = amount / CURRENCY_CONFIGS[currency].planningPerUsd;
  if (usdEquivalent >= 500) {
    return 'Illustrative Year 1 pilot estimate: contributes toward a small-business first-loss credit guarantee slot or solar micro-hub component.';
  }
  if (usdEquivalent >= 100) {
    return 'Illustrative Year 1 pilot estimate: contributes toward practical technical/digital course materials and apprentice toolkits for learners.';
  }
  if (usdEquivalent >= 30) {
    return 'Illustrative Year 1 pilot estimate: contributes toward primary maternal checkups, clean water maintenance, or school nutrition supplies.';
  }
  return 'Illustrative Year 1 pilot estimate: pools directly with fellow founding supporters into locally led community programs.';
}
