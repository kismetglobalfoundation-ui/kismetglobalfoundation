'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Normalize pathname for both Next.js routes (`/donate`) and standalone Chrome file:// previews (`.../donate.html`)
 */
function normalizeRoute(rawPath: string): string {
  const clean = rawPath.replace(/\.html$/i, '').replace(/\/index$/i, '/');
  if (!clean || clean === '/' || clean.endsWith('/html-preview')) return '/';
  const match = clean.match(/\/(about|programs|impact|donate|contact)$/);
  return match ? `/${match[1]}` : clean;
}

/**
 * ONLY flagship hub pages trigger the logo-only sequential transition curtain.
 * Secondary browsing routes (/news, /blog, /careers, /events, /join, /apply, /partner,
 * /faq, /ebooks, /knowledge, /seminars, /programs/*, /legal/*) reveal instantaneously.
 */
const FLAGSHIP_ROUTE_PAGES = new Set(['/about', '/programs', '/impact', '/donate', '/contact']);

/**
 * Kismet Spark F1-C Brand Preloader & Flagship Between-Page Sequential Logo Transition
 * ------------------------------------------------------------------------------------
 * - Separate `kind` ('entry' | 'route') and `phase` ('showing' | 'fading' | 'gone') states
 *   guarantee zero class-flip glitches when exiting.
 * - Index page (`/`): unhurried 2.5s sequential 7-shard illumination + Sovereign Gold bloom
 *   + brand title/tagline before sweeping smoothly upward into the hero.
 * - Selected flagship pages (`/about`, `/programs`, `/impact`, `/donate`, `/contact`):
 *   ONLY the Kismet Spark logo lighting up sequentially one part after the other (~0.95s)
 *   before gracefully revealing the page.
 * - All other pages: zero preloader — immediate reveal.
 */
export function KismetPreloader() {
  const pathname = usePathname();
  const prevPathRef = useRef<string | null>(null);
  const [kind, setKind] = useState<'entry' | 'route'>('entry');
  const [phase, setPhase] = useState<'showing' | 'fading' | 'gone'>('gone');
  const [animSeed, setAnimSeed] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPhase('gone');
      return;
    }

    const currentRoute = normalizeRoute(
      typeof window !== 'undefined' && window.location.protocol === 'file:'
        ? window.location.pathname
        : pathname
    );

    // Initial load of the document
    if (prevPathRef.current === null) {
      prevPathRef.current = currentRoute;

      if (currentRoute === '/') {
        setKind('entry');
        setPhase('showing');
        setAnimSeed((s) => s + 1);
        const fadeTimer = window.setTimeout(() => setPhase('fading'), 2450);
        const doneTimer = window.setTimeout(() => setPhase('gone'), 3200);
        return () => {
          window.clearTimeout(fadeTimer);
          window.clearTimeout(doneTimer);
        };
      }

      if (FLAGSHIP_ROUTE_PAGES.has(currentRoute)) {
        setKind('route');
        setPhase('showing');
        setAnimSeed((s) => s + 1);
        const fadeTimer = window.setTimeout(() => setPhase('fading'), 920);
        const doneTimer = window.setTimeout(() => setPhase('gone'), 1500);
        return () => {
          window.clearTimeout(fadeTimer);
          window.clearTimeout(doneTimer);
        };
      }

      setPhase('gone');
      return;
    }

    // Client-side SPA route change between pages
    if (prevPathRef.current !== currentRoute) {
      prevPathRef.current = currentRoute;

      if (currentRoute === '/' || FLAGSHIP_ROUTE_PAGES.has(currentRoute)) {
        setKind('route');
        setPhase('showing');
        setAnimSeed((s) => s + 1);
        const fadeTimer = window.setTimeout(() => setPhase('fading'), 920);
        const doneTimer = window.setTimeout(() => setPhase('gone'), 1500);
        return () => {
          window.clearTimeout(fadeTimer);
          window.clearTimeout(doneTimer);
        };
      }

      setPhase('gone');
    }
  }, [pathname]);

  useEffect(() => {
    if (phase === 'showing') {
      document.body.classList.add('kgf-preloader-active');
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
      aria-label="Loading Kismet Global Foundation"
      onClick={() => setPhase('gone')}
      className={`kgf-preloader is-animating ${
        isRouteCurtain ? 'is-route-curtain' : 'is-index-entry'
      } ${phase === 'fading' ? 'is-hidden' : ''}`}
    >
      {!isRouteCurtain && (
        <>
          <div className="kgf-preloader__grid" aria-hidden="true" />
          <div className="kgf-preloader__halo" aria-hidden="true" />
          <div className="kgf-preloader__rings" aria-hidden="true">
            <span className="kgf-radar-ring kgf-radar-ring--1" />
            <span className="kgf-radar-ring kgf-radar-ring--2" />
            <span className="kgf-radar-ring kgf-radar-ring--3" />
          </div>
        </>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-[#1F6E66] via-[#D8A63B] to-[#C85A17]"
      />

      <div className="relative z-10 flex flex-col items-center gap-6">
        <svg
          className={`kgf-preloader__mark ${
            isRouteCurtain ? 'kgf-preloader__mark--route' : 'kgf-preloader__mark--entry'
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
          <div className="kgf-preloader__wording">
            <span className="kgf-preloader__eyebrow">Kismet Global Foundation</span>
            <span className="kgf-preloader__tagline">Fortune, made fair.</span>
          </div>
        )}
      </div>
    </div>
  );
}
