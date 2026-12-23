'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { readConsent, writeConsent } from '@/lib/consent';

/**
 * Brand-Matched NDPA 2023 Floating Cookies Pop-Up Banner + Preferences Panel
 * - Centered cleanly above bottom margin so it NEVER overlaps bottom-left Quick Channels
 *   or bottom-right Ask Kismet AI button
 * - Re-openable anytime via footer "Cookie Settings" button (`kgf:open-cookies` event)
 * - Auto-hides on /about (/about#whistleblower) to preserve zero-tracker privacy boundary
 */
export function CookieBanner() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    if (!existing) {
      const timer = window.setTimeout(() => setVisible(true), 600);
      return () => window.clearTimeout(timer);
    }
    setAnalyticsEnabled(Boolean(existing.analytics));
  }, []);

  useEffect(() => {
    const onOpen = () => {
      setShowPrefs(true);
      setVisible(true);
    };
    window.addEventListener('kgf:open-cookies', onOpen);
    return () => window.removeEventListener('kgf:open-cookies', onOpen);
  }, []);

  if (!visible || pathname.startsWith('/about')) {
    return null;
  }

  const handleChoice = (analytics: boolean) => {
    writeConsent(analytics);
    setAnalyticsEnabled(analytics);
    setVisible(false);
    setShowPrefs(false);
  };

  return (
    <aside
      role="dialog"
      aria-label="NDPA Privacy and Cookie Preferences"
      className="kgf-cookie-popup fixed bottom-24 sm:bottom-6 left-1/2 -translate-x-1/2 z-[85] w-[min(92vw,640px)] rounded-3xl border border-[#DDD6C7] bg-[#FFFFFF]/96 backdrop-blur-xl p-5 sm:p-6 text-[#18244B] shadow-[0_28px_70px_-16px_rgba(16,25,54,0.42)] animate-[kgf-bm-rise_0.4s_cubic-bezier(0.16,1,0.3,1)_both]"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#18244B] text-[#D8A63B] shadow-sm">
              <Cookie className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="space-y-1">
              <p className="font-ui text-sm font-extrabold text-[#18244B]">
                We respect your privacy &amp; cookie choices
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[#46516F]">
                We use essential cookies for currency, theme mode, and secure giving. Optional
                privacy-first analytics stay off unless you opt in.{' '}
                <Link
                  href="/legal/ndpa-privacy"
                  className="font-semibold text-[#1F6E66] underline underline-offset-2"
                >
                  Privacy Notice
                </Link>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleChoice(false)}
            aria-label="Dismiss and keep essential cookies only"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#46516F] hover:bg-[#F6F2EA] hover:text-[#18244B] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Expandable Preferences Panel */}
        {showPrefs && (
          <div className="rounded-2xl bg-[#F6F2EA] border border-[#DDD6C7] p-4 space-y-3 text-xs">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-ui font-extrabold text-[#18244B] flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#1F6E66]" aria-hidden="true" />
                  <span>Essential Storage (Always Active)</span>
                </p>
                <p className="text-[#46516F] mt-0.5">
                  Remembers your Dark/Light theme, preferred currency, and cookie consent.
                </p>
              </div>
              <span className="rounded-full bg-[#1F6E66] px-2.5 py-0.5 font-data text-[10px] font-semibold text-[#FFFFFF] shrink-0">
                Required
              </span>
            </div>

            <div className="pt-3 border-t border-[#DDD6C7] flex items-center justify-between gap-3">
              <div>
                <p className="font-ui font-extrabold text-[#18244B]">
                  Privacy-First Analytics (Optional)
                </p>
                <p className="text-[#46516F] mt-0.5">
                  Helps us understand which program pages and free playbooks help visitors most.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={analyticsEnabled}
                onClick={() => setAnalyticsEnabled((v) => !v)}
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                  analyticsEnabled ? 'bg-[#1F6E66]' : 'bg-[#DDD6C7]'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 rounded-full bg-[#FFFFFF] shadow transition-transform ${
                    analyticsEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => setShowPrefs((v) => !v)}
            className="inline-flex min-h-[40px] items-center gap-1.5 font-ui text-xs font-extrabold text-[#46516F] hover:text-[#18244B] cursor-pointer"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{showPrefs ? 'Hide Settings' : 'Customize'}</span>
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleChoice(false)}
              className="kgf-btn-outline !min-h-[42px] !px-4 !text-xs"
            >
              Essential Only
            </button>
            {showPrefs ? (
              <button
                type="button"
                onClick={() => handleChoice(analyticsEnabled)}
                className="kgf-btn-indigo !min-h-[42px] !px-4 !text-xs"
              >
                Save Preferences
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleChoice(true)}
                className="kgf-btn-indigo !min-h-[42px] !px-4 !text-xs"
              >
                Accept All
              </button>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}
