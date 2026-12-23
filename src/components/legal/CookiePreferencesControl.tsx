'use client';

import { useEffect, useState } from 'react';
import { readConsent, writeConsent, type ConsentPreferences } from '@/lib/consent';

export function CookiePreferencesControl() {
  const [pref, setPref] = useState<ConsentPreferences | null>(null);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    setPref(readConsent());
  }, []);

  const updateChoice = (analytics: boolean) => {
    const next = writeConsent(analytics);
    setPref(next);
    setSavedNotice(
      analytics
        ? 'Saved: Essential cookies + optional privacy-first analytics enabled.'
        : 'Saved: Essential cookies only (optional analytics remain off).'
    );
  };

  return (
    <div id="cookies" className="rounded-lg border border-[#DDD6C7] bg-[#FFFFFF] p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-editorial text-2xl font-semibold text-[#18244B]">
          Manage Your Cookie Preferences
        </h2>
        <span className="font-data text-xs font-semibold uppercase tracking-wider text-[#1F6E66]">
          Status: {pref ? (pref.analytics ? 'Analytics Opted In' : 'Essential Only') : 'Not Yet Set'}
        </span>
      </div>
      <p className="text-sm text-[#46516F]">
        Essential storage keeps your chosen currency and remembers this setting. Optional analytics
        never run unless you explicitly allow them, and are always disabled on confidential
        governance pages.
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => updateChoice(false)}
          className="kgf-btn-outline !min-h-[44px] !text-sm"
        >
          Keep Essential Only
        </button>
        <button
          type="button"
          onClick={() => updateChoice(true)}
          className="kgf-btn-indigo !min-h-[44px] !text-sm"
        >
          Allow Privacy-First Analytics
        </button>
      </div>
      {savedNotice && (
        <p role="status" aria-live="polite" className="text-xs font-semibold text-[#1F6E66]">
          {savedNotice}
        </p>
      )}
    </div>
  );
}
