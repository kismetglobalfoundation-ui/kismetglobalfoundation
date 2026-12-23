'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  MessageCircle,
  Phone,
  Mail,
  Calendar,
  X,
  Sparkles,
  Send,
  Instagram,
  Twitter,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/site-config';

type ActivePanel = 'none' | 'concierge' | 'anna';

/**
 * Right-Stacked Mutually Exclusive Floating Hub:
 * ----------------------------------------------
 * - Both triggers live neatly on the BOTTOM-RIGHT (`right-5 bottom-5`):
 *   1. Top: Quick Channels Chat Widget orb (WhatsApp, Phone, Book Call, X, Instagram, Email, Telegram)
 *   2. Beneath it: "Ask Anna" AI assistant launcher pill
 * - Mutual exclusion with zero disturbance or interference:
 *   - Opening Quick Channels seamlessly hides "Ask Anna" until Quick Channels closes.
 *   - Opening "Ask Anna" seamlessly hides Quick Channels until "Ask Anna" closes.
 *   - Closing "Ask Anna" suppresses any lingering Elfsight floating bar via `body.kgf-anna-open` CSS scope.
 * - Strictly excluded on /about (/about#whistleblower) and /legal/*.
 */
export function ElfsightChatWidget() {
  const pathname = usePathname();
  const [activePanel, setActivePanel] = useState<ActivePanel>('none');
  const [annaScriptInjected, setAnnaScriptInjected] = useState(false);
  const [footerInView, setFooterInView] = useState(false);
  const [timeLabel, setTimeLabel] = useState('Online Now');

  const isExcluded = SITE_CONFIG.elfsight.chatExcludedPrefixes.some((prefix) =>
    pathname.startsWith(prefix)
  );

  useEffect(() => {
    try {
      setTimeLabel(
        new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
      );
    } catch {
      setTimeLabel('Online Now');
    }
  }, [activePanel]);

  // Reset open panel cleanly on navigation
  useEffect(() => {
    setActivePanel('none');
  }, [pathname]);

  // Sync body class so Elfsight's external floating widget ONLY displays when Ask Anna is actively open
  useEffect(() => {
    if (activePanel === 'anna' && !isExcluded) {
      document.body.classList.add('kgf-anna-open');
    } else {
      document.body.classList.remove('kgf-anna-open');
    }
    return () => document.body.classList.remove('kgf-anna-open');
  }, [activePanel, isExcluded]);

  useEffect(() => {
    if (isExcluded) return;
    const footer = document.getElementById('kgf-site-footer');
    if (!footer) return;

    const io = new IntersectionObserver(
      (entries) => setFooterInView(entries.some((e) => e.isIntersecting)),
      { threshold: 0.05 }
    );
    io.observe(footer);
    return () => io.disconnect();
  }, [isExcluded, pathname]);

  useEffect(() => {
    if (activePanel !== 'anna' || isExcluded) return;
    if (!annaScriptInjected) {
      setAnnaScriptInjected(true);
    }
    if (!document.querySelector(`script[src="${SITE_CONFIG.elfsight.scriptSrc}"]`)) {
      const script = document.createElement('script');
      script.src = SITE_CONFIG.elfsight.scriptSrc;
      script.async = true;
      document.body.appendChild(script);
    }
  }, [activePanel, annaScriptInjected, isExcluded]);

  if (isExcluded) return null;

  const channels = [
    { label: 'WhatsApp', href: SITE_CONFIG.whatsappHref, icon: MessageCircle, external: true },
    { label: 'Call Us', href: SITE_CONFIG.phoneHref, icon: Phone, external: false },
    { label: 'Book Call', href: SITE_CONFIG.calcomUrl, icon: Calendar, external: true },
    { label: 'X / Twitter', href: 'https://x.com/kismetglobalfdn', icon: Twitter, external: true },
    { label: 'Instagram', href: 'https://www.instagram.com/kismetglobalfoundation/', icon: Instagram, external: true },
    { label: 'Email', href: `mailto:${SITE_CONFIG.contactEmail}`, icon: Mail, external: false },
  ];

  const isIdle = activePanel === 'none';

  return (
    <div
      className={`kgf-floating-chat fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3.5 sm:bottom-5 sm:right-5 z-[68] flex flex-col items-end gap-2 sm:gap-2.5 transition-all duration-300 ${
        footerInView && isIdle
          ? 'opacity-0 pointer-events-none translate-y-4'
          : 'opacity-100 translate-y-0'
      }`}
    >
      {/* OPEN STATE 1: Quick Channels Concierge Panel (Ask Anna hidden cleanly) */}
      {activePanel === 'concierge' && (
        <div
          role="dialog"
          aria-label="Connect with Kismet Global Foundation"
          className="w-[min(92vw,356px)] max-h-[calc(100svh-128px)] overflow-y-auto rounded-[22px] border border-[#DDD6C7] bg-[#FFFFFF] shadow-[0_28px_70px_-18px_rgba(24,36,75,0.48)] animate-[kgf-bm-rise_0.28s_cubic-bezier(0.16,1,0.3,1)_both]"
        >
          {/* Sticky Card Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between bg-[#F6F2EA] px-5 py-3.5 border-b border-[#DDD6C7]">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#18244B] text-[#D8A63B] font-editorial text-lg font-bold shadow-sm">
                K
                <span
                  className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#F6F2EA] bg-[#16A34A]"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="font-ui text-sm font-extrabold text-[#18244B] leading-tight">
                  Kismet Concierge
                </p>
                <p className="font-ui text-[11px] font-semibold text-[#46516F]">
                  Direct Channels &amp; Support
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActivePanel('none')}
              aria-label="Close concierge widget"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FFFFFF] text-[#18244B] border border-[#DDD6C7] hover:bg-[#18244B] hover:text-[#F6F2EA] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="bg-[#18244B] p-4 sm:p-5 text-[#F6F2EA] space-y-3.5">
            <p className="text-center font-data text-[10px] uppercase tracking-widest text-[#F6F2EA]/60">
              {timeLabel} · {SITE_CONFIG.whatsappDisplay}
            </p>

            <div className="rounded-2xl rounded-tl-sm bg-[#FFFFFF] p-3.5 text-sm text-[#18244B] shadow-sm leading-relaxed">
              Welcome to <strong>Kismet Global Foundation</strong>. Reach us directly on WhatsApp,
              phone, social channels, or book a call below.
            </div>

            <div className="space-y-2">
              <p className="font-ui text-xs font-bold text-[#D8A63B]">Connect directly via:</p>
              <div className="grid grid-cols-3 gap-2">
                {channels.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <a
                      key={ch.label}
                      href={ch.href}
                      target={ch.external ? '_blank' : undefined}
                      rel={ch.external ? 'noopener noreferrer' : undefined}
                      className="flex flex-col items-center justify-center gap-1.5 rounded-xl bg-[#101936] border border-[#F6F2EA]/12 py-2.5 px-2 text-[#F6F2EA] hover:border-[#D8A63B] hover:bg-[#1F6E66] transition-all"
                    >
                      <Icon className="h-4 w-4 text-[#D8A63B]" aria-hidden="true" />
                      <span className="font-ui text-[11px] font-bold">{ch.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-1 flex flex-col gap-2">
              <a
                href="https://t.me/+AV-wyC3EcxM5YzBk"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl border border-[#F6F2EA]/20 bg-[#F6F2EA]/8 py-2.5 px-3 font-ui text-xs font-bold text-[#F6F2EA] hover:border-[#D8A63B]"
              >
                <Send className="h-3.5 w-3.5 text-[#D8A63B]" aria-hidden="true" />
                <span>Join Telegram Community</span>
              </a>

              <button
                type="button"
                onClick={() => setActivePanel('anna')}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#D8A63B] py-2.5 px-3 font-ui text-xs font-extrabold text-[#18244B] hover:bg-[#E7BC55] transition-colors cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Switch to Ask Anna AI</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* OPEN STATE 2: Ask Anna AI Assistant Panel (Quick Channels hidden cleanly) */}
      {activePanel === 'anna' && (
        <div
          role="dialog"
          aria-label="Ask Anna — Kismet AI Assistant"
          className="w-[min(92vw,376px)] overflow-hidden rounded-[22px] border border-[#D8A63B]/40 bg-[#18244B] text-[#F6F2EA] shadow-[0_28px_70px_-18px_rgba(16,25,54,0.6)] animate-[kgf-bm-rise_0.28s_cubic-bezier(0.16,1,0.3,1)_both]"
        >
          <div className="flex items-center justify-between px-4 py-3 border-b border-[#F6F2EA]/14 bg-[#101936]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D8A63B] text-[#18244B]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-ui text-xs font-extrabold text-[#F6F2EA] leading-tight">
                  Ask Anna
                </p>
                <p className="font-ui text-[10px] text-[#D8A63B]">
                  Kismet AI Guide · Instant Answers
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActivePanel('none')}
              aria-label="Close Ask Anna"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#F6F2EA]/20 bg-[#18244B] text-[#F6F2EA] hover:border-[#D8A63B] hover:text-[#D8A63B] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="p-3 bg-[#FFFFFF] text-[#18244B] min-h-[120px] max-h-[60svh] overflow-y-auto">
            <div
              className={`elfsight-app-${SITE_CONFIG.elfsight.aiChatId}`}
              data-elfsight-app-lazy=""
            />
          </div>
        </div>
      )}

      {/* RIGHT-STACKED LAUNCHER COLUMN */}
      {/* 1. TOP TRIGGER: Quick Channels Chat Widget (hidden cleanly when Ask Anna is open) */}
      {activePanel !== 'anna' && (
        <div className="group relative flex items-center gap-2.5">
          {isIdle && (
            <span className="hidden sm:inline-block pointer-events-none rounded-full bg-[#18244B] px-3.5 py-1.5 font-ui text-xs font-bold text-[#F6F2EA] shadow-lg opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">
              Connect With Us
            </span>
          )}
          <button
            type="button"
            onClick={() => setActivePanel(activePanel === 'concierge' ? 'none' : 'concierge')}
            aria-label={activePanel === 'concierge' ? 'Close Kismet Concierge' : 'Open Kismet Concierge Channels'}
            aria-expanded={activePanel === 'concierge'}
            className={`relative flex h-12 w-12 sm:h-[56px] sm:w-[56px] items-center justify-center rounded-full shadow-[0_14px_34px_-8px_rgba(24,36,75,0.5)] transition-all duration-300 cursor-pointer ${
              activePanel === 'concierge'
                ? 'bg-[#101936] text-[#F6F2EA] border border-[#D8A63B]'
                : 'bg-[#C85A17] text-[#FFFFFF] hover:scale-105 hover:bg-[#AE4C11]'
            }`}
          >
            {activePanel === 'concierge' ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <MessageCircle className="h-6 w-6" aria-hidden="true" />
            )}
            {isIdle && (
              <span
                className="absolute top-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#FFFFFF] bg-[#16A34A] animate-pulse"
                aria-hidden="true"
              />
            )}
          </button>
        </div>
      )}

      {/* 2. BENEATH CHAT WIDGET: "Ask Anna" AI Launcher (hidden cleanly when Concierge is open) */}
      {activePanel !== 'concierge' && (
        <button
          type="button"
          onClick={() => setActivePanel(activePanel === 'anna' ? 'none' : 'anna')}
          aria-label={activePanel === 'anna' ? 'Close Ask Anna AI Assistant' : 'Open Ask Anna AI Assistant'}
          aria-expanded={activePanel === 'anna'}
          className={`group inline-flex min-h-[46px] items-center gap-2 rounded-full border px-4 py-2 font-ui text-xs font-extrabold shadow-[0_14px_34px_-8px_rgba(24,36,75,0.55)] transition-all duration-300 cursor-pointer ${
            activePanel === 'anna'
              ? 'border-[#D8A63B] bg-[#D8A63B] text-[#18244B]'
              : 'border-[#D8A63B]/45 bg-[#18244B] text-[#F6F2EA] hover:bg-[#1F6E66] hover:scale-[1.03]'
          }`}
        >
          {activePanel === 'anna' ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Close Ask Anna</span>
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 text-[#D8A63B]" aria-hidden="true" />
              <span>Ask Anna</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
