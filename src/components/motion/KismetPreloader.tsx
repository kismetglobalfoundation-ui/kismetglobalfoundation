'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const SESSION_ENTERED_KEY = 'kgf_session_entered_v2';
const LAST_PRELOADER_AT_KEY = 'kgf_last_preloader_at_v2';
const PAGE_ARRIVED_AT_KEY = 'kgf_page_arrived_at_v2';
const LAST_ROUTE_KEY = 'kgf_last_route_v2';

/**
 * Therapeutic between-page interval:
 * Triggers the calm logo-only transition curtain when the user spends
 * at least 7 minutes on a page (or 9 minutes since the last preloader)
 * and then navigates to another page—never spamming consecutive clicks.
 */
const PAGE_DWELL_THRESHOLD_MS = 7 * 60 * 1000; // 7 minutes on a page
const GLOBAL_INTERVAL_THRESHOLD_MS = 9 * 60 * 1000; // 9 minutes ceiling (within 7–10 min window)

const IMMERSIVE_FADE_MS = 3550;
const IMMERSIVE_DONE_MS = 4600;
const ROUTE_FADE_MS = 960;
const ROUTE_DONE_MS = 1580;

const TITLE_WORDS = ['KISMET', 'GLOBAL', 'FOUNDATION'] as const;
const TAGLINE_WORDS = ['Empowering', 'lives,', 'transforming', 'communities.'] as const;

/**
 * Normalize pathname for both Next.js routes (`/about`) and standalone Chrome file:// previews (`.../about.html`)
 */
function normalizeRoute(rawPath: string): string {
  const clean = rawPath.replace(/\.html$/i, '').replace(/\/index$/i, '/');
  if (!clean || clean === '/' || clean.endsWith('/html-preview')) return '/';
  const previewIdx = clean.indexOf('/html-preview/');
  if (previewIdx >= 0) {
    return clean.slice(previewIdx + '/html-preview'.length) || '/';
  }
  return clean.startsWith('/') ? clean : `/${clean}`;
}

function safeGetSession(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetSession(key: string, value: string): void {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Ignore restricted storage contexts
  }
}

/**
 * Kismet Spark F1-C Brand Preloader
 * ------------------------------------------------------------------------------------
 * 1. First visit in a browser session (landing on Home `/` or any page first):
 *    - Immersive full-screen centered welcome with an enlarged Kismet Spark emblem,
 *      choreographed kinetic wordmark ("KISMET GLOBAL FOUNDATION") and living
 *      tagline ("Empowering lives, transforming communities."), smoothly ushering into the page after ~3.5s.
 *    - Runs once per session; revisiting Home (`/`) later in the same session uses
 *      the calm route-curtain behavior below.
 * 2. Subsequent between-page transitions within the same session:
 *    - Uses the compact sequential logo-only curtain (`is-route-curtain`).
 *    - Fires only at therapeutic intervals—after spending 7+ minutes on a page
 *      (or 9+ minutes since the previous preloader)—not on every page switch.
 */
export function KismetPreloader() {
  const pathname = usePathname();
  const prevRouteRef = useRef<string | null>(null);
  const pageEnteredAtRef = useRef<number>(Date.now());
  const lastPreloaderAtRef = useRef<number>(Date.now());

  const [kind, setKind] = useState<'entry' | 'route'>('entry');
  const [phase, setPhase] = useState<'showing' | 'fading' | 'gone'>('gone');
  const [animSeed, setAnimSeed] = useState(0);

  const dismissSmoothly = () => {
    setPhase((current) => (current === 'showing' ? 'fading' : current));
  };

  useIsomorphicLayoutEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const now = Date.now();
    const currentRoute = normalizeRoute(
      window.location.protocol === 'file:' ? window.location.pathname : pathname
    );

    if (reduced) {
      document.documentElement.classList.remove('kgf-entry-pending');
      safeSetSession(SESSION_ENTERED_KEY, '1');
      safeSetSession(LAST_ROUTE_KEY, currentRoute);
      safeSetSession(PAGE_ARRIVED_AT_KEY, String(now));
      safeSetSession(LAST_PRELOADER_AT_KEY, String(now));
      prevRouteRef.current = currentRoute;
      setPhase('gone');
      return;
    }

    const startImmersiveEntry = () => {
      safeSetSession(SESSION_ENTERED_KEY, '1');
      safeSetSession(LAST_ROUTE_KEY, currentRoute);
      const settledAt = now + IMMERSIVE_DONE_MS;
      pageEnteredAtRef.current = settledAt;
      lastPreloaderAtRef.current = settledAt;
      safeSetSession(PAGE_ARRIVED_AT_KEY, String(settledAt));
      safeSetSession(LAST_PRELOADER_AT_KEY, String(settledAt));

      setKind('entry');
      setPhase('showing');
      setAnimSeed((s) => s + 1);
      window.requestAnimationFrame(() => {
        document.documentElement.classList.remove('kgf-entry-pending');
      });

      const fadeTimer = window.setTimeout(() => setPhase('fading'), IMMERSIVE_FADE_MS);
      const doneTimer = window.setTimeout(() => setPhase('gone'), IMMERSIVE_DONE_MS);
      return () => {
        window.clearTimeout(fadeTimer);
        window.clearTimeout(doneTimer);
      };
    };

    const startTherapeuticRouteCurtain = () => {
      safeSetSession(LAST_ROUTE_KEY, currentRoute);
      const settledAt = now + ROUTE_DONE_MS;
      pageEnteredAtRef.current = settledAt;
      lastPreloaderAtRef.current = settledAt;
      safeSetSession(PAGE_ARRIVED_AT_KEY, String(settledAt));
      safeSetSession(LAST_PRELOADER_AT_KEY, String(settledAt));

      setKind('route');
      setPhase('showing');
      setAnimSeed((s) => s + 1);

      const fadeTimer = window.setTimeout(() => setPhase('fading'), ROUTE_FADE_MS);
      const doneTimer = window.setTimeout(() => setPhase('gone'), ROUTE_DONE_MS);
      return () => {
        window.clearTimeout(fadeTimer);
        window.clearTimeout(doneTimer);
      };
    };

    // Case 1: Initial mount in this document
    if (prevRouteRef.current === null) {
      prevRouteRef.current = currentRoute;
      const alreadyEntered = safeGetSession(SESSION_ENTERED_KEY) === '1';

      if (!alreadyEntered) {
        return startImmersiveEntry();
      }
      document.documentElement.classList.remove('kgf-entry-pending');

      // Already entered earlier in this session (e.g. full-page or file:// navigation)
      const storedPrevRoute = safeGetSession(LAST_ROUTE_KEY);
      const storedArrivedAt = Number(safeGetSession(PAGE_ARRIVED_AT_KEY) || now);
      const storedLastPreloader = Number(safeGetSession(LAST_PRELOADER_AT_KEY) || now);

      pageEnteredAtRef.current = storedArrivedAt;
      lastPreloaderAtRef.current = storedLastPreloader;

      const navigatedAcrossPages = Boolean(storedPrevRoute && storedPrevRoute !== currentRoute);
      const pageDwell = now - storedArrivedAt;
      const sinceLastPreloader = now - storedLastPreloader;

      if (
        navigatedAcrossPages &&
        (pageDwell >= PAGE_DWELL_THRESHOLD_MS || sinceLastPreloader >= GLOBAL_INTERVAL_THRESHOLD_MS)
      ) {
        return startTherapeuticRouteCurtain();
      }

      // Update current route & arrival timestamp cleanly without showing preloader
      safeSetSession(LAST_ROUTE_KEY, currentRoute);
      if (navigatedAcrossPages) {
        pageEnteredAtRef.current = now;
        safeSetSession(PAGE_ARRIVED_AT_KEY, String(now));
      }
      setPhase('gone');
      return;
    }

    // Case 2: Client-side SPA transition between pages within the same session
    if (prevRouteRef.current !== currentRoute) {
      prevRouteRef.current = currentRoute;

      const storedArrivedAt = Number(safeGetSession(PAGE_ARRIVED_AT_KEY) || pageEnteredAtRef.current);
      const storedLastPreloader = Number(
        safeGetSession(LAST_PRELOADER_AT_KEY) || lastPreloaderAtRef.current
      );

      const pageDwell = now - Math.min(pageEnteredAtRef.current, storedArrivedAt);
      const sinceLastPreloader = now - Math.min(lastPreloaderAtRef.current, storedLastPreloader);

      if (
        pageDwell >= PAGE_DWELL_THRESHOLD_MS ||
        sinceLastPreloader >= GLOBAL_INTERVAL_THRESHOLD_MS
      ) {
        return startTherapeuticRouteCurtain();
      }

      // Normal fast navigation (< 7 min): stay out of the user's way & reset dwell clock for new page
      pageEnteredAtRef.current = now;
      safeSetSession(LAST_ROUTE_KEY, currentRoute);
      safeSetSession(PAGE_ARRIVED_AT_KEY, String(now));
      setPhase('gone');
    }
  }, [pathname]);

  // Finish fading -> gone if user dismisses early by click or Escape
  useEffect(() => {
    if (phase !== 'fading') return;
    const t = window.setTimeout(() => setPhase('gone'), kind === 'entry' ? 1050 : 620);
    return () => window.clearTimeout(t);
  }, [phase, kind]);

  useEffect(() => {
    if (phase === 'showing') {
      document.body.classList.add('kgf-preloader-active');
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') dismissSmoothly();
      };
      window.addEventListener('keydown', onKey);
      return () => {
        document.body.classList.remove('kgf-preloader-active');
        window.removeEventListener('keydown', onKey);
      };
    } else {
      document.body.classList.remove('kgf-preloader-active');
    }
    return () => document.body.classList.remove('kgf-preloader-active');
  }, [phase]);

  if (phase === 'gone') return null;

  const isRouteCurtain = kind === 'route';

  return (
    <div
      key={animSeed}
      role="status"
      aria-live="polite"
      aria-label="Entering Kismet Global Foundation"
      onClick={dismissSmoothly}
      className={`kgf-preloader is-animating ${
        isRouteCurtain ? 'is-route-curtain' : 'is-immersive-entry'
      } ${phase === 'fading' ? 'is-hidden' : ''}`}
    >
      {!isRouteCurtain && (
        <>
          <div className="kgf-preloader__grid" aria-hidden="true" />
          <div className="kgf-preloader__halo kgf-preloader__halo--immersive" aria-hidden="true" />
          <div className="kgf-preloader__rings" aria-hidden="true">
            <span className="kgf-radar-ring kgf-radar-ring--1" />
            <span className="kgf-radar-ring kgf-radar-ring--2" />
            <span className="kgf-radar-ring kgf-radar-ring--3" />
          </div>
        </>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 bg-gradient-to-r from-[#1F6E66] via-[#D8A63B] to-[#C85A17]"
      />

      <div
        className={`kgf-preloader__stage relative z-10 flex flex-col items-center justify-center text-center px-6 ${
          isRouteCurtain ? 'gap-6' : 'gap-7 sm:gap-9 max-w-4xl mx-auto'
        }`}
      >
        <svg
          className={`kgf-preloader__mark ${
            isRouteCurtain ? 'kgf-preloader__mark--route' : 'kgf-preloader__mark--immersive'
          }`}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 200 200"
          fill="none"
          aria-hidden="true"
        >
          <path
            id="pillar-top"
            className="kgf-shard kgf-preloader__ink"
            d="M 74.10 23.80 Q 74.10 16.60 68.55 21.19 L 43.85 41.61 Q 40.00 44.80 40.00 49.80 L 40.00 90.50 Q 40.00 95.10 44.60 95.10 L 48.60 95.10 Q 53.20 95.10 56.45 91.85 L 70.56 77.74 Q 74.10 74.20 74.10 69.20 Z"
          />
          <path
            id="pillar-bottom"
            className="kgf-shard kgf-preloader__ink"
            d="M 44.60 104.90 Q 40.00 104.90 40.00 109.50 L 40.00 150.20 Q 40.00 155.20 43.85 158.39 L 68.55 178.81 Q 74.10 183.40 74.10 176.20 L 74.10 130.80 Q 74.10 125.80 70.56 122.26 L 56.45 108.15 Q 53.20 104.90 48.60 104.90 Z"
          />
          <path
            id="leg-right"
            className="kgf-shard kgf-preloader__ink"
            d="M 111.49 108.59 Q 108.10 105.20 104.71 108.59 L 87.44 125.86 Q 83.90 129.40 83.90 134.40 L 83.90 169.60 Q 83.90 177.60 89.56 171.94 L 128.81 132.69 Q 132.20 129.30 128.81 125.91 Z"
          />
          <path
            id="dawn-spear"
            className="kgf-shard kgf-preloader__gold"
            d="M 152.17 27.54 Q 159.80 16.40 148.59 23.93 L 86.08 65.92 Q 82.10 68.60 85.49 71.99 L 103.61 90.11 Q 107.00 93.50 109.71 89.54 Z"
          />
          <path
            id="spark-diamond"
            className="kgf-shard kgf-preloader__gold"
            d="M 142.25 80.95 Q 139.00 77.70 135.75 80.95 L 119.95 96.75 Q 116.70 100.00 119.95 103.25 L 135.75 119.05 Q 139.00 122.30 142.25 119.05 L 158.05 103.25 Q 161.30 100.00 158.05 96.75 Z"
          />
          <circle
            id="human-head"
            className="kgf-shard kgf-preloader__gold"
            cx="80.45"
            cy="88.85"
            r="5.75"
          />
          <path
            id="human-y"
            className="kgf-shard kgf-preloader__ink"
            d="M 81.66 99.60 Q 80.45 100.30 79.24 99.60 L 68.73 93.55 Q 67.00 92.55 65.58 93.96 L 62.51 97.00 Q 60.95 98.55 62.81 99.72 L 74.91 107.31 Q 76.10 108.05 76.10 109.45 L 76.10 115.70 Q 76.10 117.30 77.26 118.40 L 79.00 120.07 Q 80.45 121.45 81.90 120.07 L 83.64 118.40 Q 84.80 117.30 84.80 115.70 L 84.80 109.45 Q 84.80 108.05 85.99 107.31 L 98.09 99.72 Q 99.95 98.55 98.39 97.00 L 95.32 93.96 Q 93.90 92.55 92.17 93.55 Z"
          />
        </svg>

        {!isRouteCurtain && (
          <div className="kgf-preloader__wording kgf-preloader__wording--immersive">
            {/* Kinetic Monumental Title */}
            <div className="kgf-preloader__title" aria-label="Kismet Global Foundation">
              {TITLE_WORDS.map((word, idx) => (
                <span key={word} className="kgf-preloader__word-mask">
                  <span
                    className={`kgf-preloader__title-word kgf-preloader__title-word--${idx + 1} ${
                      idx === 0 ? 'kgf-preloader__title-word--shimmer' : ''
                    }`}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </div>

            {/* Expanding Sovereign Gold Dawn Horizon Rule */}
            <div className="kgf-preloader__horizon" aria-hidden="true">
              <span className="kgf-preloader__horizon-line" />
              <span className="kgf-preloader__horizon-gem" />
              <span className="kgf-preloader__horizon-line" />
            </div>

            {/* Living Kinetic Tagline */}
            <p className="kgf-preloader__tagline kgf-preloader__tagline--immersive">
              {TAGLINE_WORDS.map((word, idx) => (
                <span key={word} className="kgf-preloader__word-mask">
                  <span
                    className={`kgf-preloader__tag-word kgf-preloader__tag-word--${idx + 1} ${
                      idx === 3 ? 'kgf-preloader__tag-word--gold' : ''
                    }`}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
