export interface ConsentPreferences {
  essential: true;
  analytics: boolean;
  decidedAt: string;
  version: '2026-ndpa-v1';
}

const STORAGE_KEY = 'kgf_ndpa_consent_v1';

export function readConsent(): ConsentPreferences | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<ConsentPreferences>;
    if (typeof parsed.analytics !== 'boolean') return null;
    return {
      essential: true,
      analytics: parsed.analytics,
      decidedAt: typeof parsed.decidedAt === 'string' ? parsed.decidedAt : new Date().toISOString(),
      version: '2026-ndpa-v1',
    };
  } catch {
    return null;
  }
}

export function writeConsent(analytics: boolean): ConsentPreferences {
  const pref: ConsentPreferences = {
    essential: true,
    analytics,
    decidedAt: new Date().toISOString(),
    version: '2026-ndpa-v1',
  };
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(pref));
      window.dispatchEvent(new CustomEvent('kgf:consent-changed', { detail: pref }));
    } catch {
      // Ignore storage quota / private-browsing blocks gracefully
    }
  }
  return pref;
}
