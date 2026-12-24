'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PEXELS_MANIFEST, type PexelsSlotKey } from '@/data/pexels-manifest';

export interface HeroCarouselSlide {
  id: string;
  eyebrow: string;
  headline: string;
  highlight?: string;
  subcopy: string;
  photoKey: PexelsSlotKey;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  tabTitle: string;
}

/**
 * Full-Bleed Cinematic Hero Image Slider & Carousel
 * -------------------------------------------------
 * - `variant="flagship"` for the opening full-viewport section on the Homepage (/)
 * - `variant="page"` for bold full-section hero sliders across key inner pages
 * - Features Ken Burns optical motion, live hover-preview slide rail, auto-advance (pauses on hover),
 *   touch swipe support, and high-contrast editorial typography across all screen sizes.
 */
export function FullBleedHeroCarousel({
  slides,
  variant = 'page',
}: {
  slides: HeroCarouselSlide[];
  variant?: 'flagship' | 'page';
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hydratedSlides, setHydratedSlides] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const current = slides[active] ?? slides[0];

  const prev = () => {
    setHydratedSlides(true);
    setActive((i) => (i - 1 + count) % count);
  };
  const next = () => {
    setHydratedSlides(true);
    setActive((i) => (i + 1) % count);
  };

  // Defer mounting non-LCP carousel slides until after first paint so Slide 0 gets 100% initial bandwidth
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    if (typeof win.requestIdleCallback === 'function') {
      const id = win.requestIdleCallback(() => setHydratedSlides(true), { timeout: 1400 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(() => setHydratedSlides(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (paused || count <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setHydratedSlides(true);
      setActive((i) => (i + 1) % count);
    }, 6400);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  const heightCls =
    variant === 'flagship'
      ? 'min-h-[78svh] sm:min-h-[84svh] lg:min-h-[88svh]'
      : 'min-h-[54svh] sm:min-h-[60svh] lg:min-h-[64svh]';

  return (
    <section
      data-no-reveal="true"
      aria-roledescription="carousel"
      aria-label="Featured Visual Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null;
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return;
        const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
        if (dx > 40) prev();
        if (dx < -40) next();
        touchStartX.current = null;
      }}
      className={`kgf-dark relative w-full overflow-hidden bg-[#101936] text-[#F6F2EA] flex flex-col justify-between ${heightCls}`}
    >
      {/* Crossfading Full-Bleed Pexels Photography Layer */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, idx) => {
          const record = PEXELS_MANIFEST[slide.photoKey];
          if (!record) return null;
          const isCurrent = idx === active;
          if (!hydratedSlides && idx !== 0 && !isCurrent) return null;
          return (
            <div
              key={slide.id}
              aria-hidden={!isCurrent}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isCurrent ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              <Image
                src={record.image}
                alt={record.alt}
                fill
                priority={idx === 0}
                fetchPriority={idx === 0 ? 'high' : 'low'}
                loading={idx === 0 ? 'eager' : 'lazy'}
                sizes="100vw"
                className={`object-cover object-center ${isCurrent ? 'kgf-ken-burns' : ''}`}
                placeholder="blur"
              />
            </div>
          );
        })}

        {/* Editorial Atmospheric Vignette + Organic Dry-Brush Paint Mesh Along Edges */}
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-r from-[#0B1226]/90 via-[#101936]/68 to-[#101936]/24"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-20 bg-gradient-to-t from-[#0B1226]/92 via-transparent to-[#0B1226]/30"
        />
        {/* Real Ed Sheeran-Style Paint Spray & Dry-Brush Bleed Meshing Into Hero Photo Corners */}
        <img
          src="/textures/splash-brush-sweep.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -top-24 -right-24 z-20 w-[300px] sm:w-[540px] lg:w-[680px] h-auto opacity-55 mix-blend-screen rotate-12"
        />
        <img
          src="/textures/splash-earthy-burst.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none select-none absolute -bottom-24 -left-24 z-20 w-[280px] sm:w-[480px] lg:w-[600px] h-auto opacity-45 mix-blend-screen -rotate-12"
        />
      </div>

      {/* Main Editorial Slide Copy */}
      <div className="kgf-container relative z-30 flex-1 flex items-center py-14 sm:py-20">
        <div key={current.id} className="max-w-3xl space-y-5 sm:space-y-6 kgf-slide-fade min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-block max-w-full bg-[#D8A63B] text-[#101936] px-3.5 py-1.5 font-ui text-[11px] font-extrabold uppercase tracking-[0.15em] leading-snug">
              {current.eyebrow}
            </span>
            <span className="font-data text-xs font-semibold text-[#F6F2EA]/80 tabular-nums">
              0{active + 1} / 0{count}
            </span>
          </div>

          {variant === 'flagship' ? (
            <h1 className="font-editorial text-[clamp(2.75rem,6.6vw,5.85rem)] font-bold leading-[0.97] tracking-[-0.03em] text-[#F6F2EA] text-balance">
              {current.headline}{' '}
              {current.highlight && (
                <em className="italic font-semibold text-[#F3C969]">{current.highlight}</em>
              )}
            </h1>
          ) : (
            <h1 className="font-editorial text-[clamp(2.35rem,5.4vw,4.65rem)] font-bold leading-[0.99] tracking-[-0.025em] text-[#F6F2EA] text-balance">
              {current.headline}{' '}
              {current.highlight && (
                <em className="italic font-semibold text-[#F3C969]">{current.highlight}</em>
              )}
            </h1>
          )}

          <p className="max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed text-[#F6F2EA]/88">
            {current.subcopy}
          </p>

          {(current.primaryCta || current.secondaryCta) && (
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              {current.primaryCta && (
                <Link
                  href={current.primaryCta.href}
                  className="kgf-cta-primary !min-h-[52px] !px-7"
                >
                  <span>{current.primaryCta.label}</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              )}
              {current.secondaryCta && (
                <Link
                  href={current.secondaryCta.href}
                  className="kgf-btn-outline-light !min-h-[52px] !px-6"
                >
                  <span>{current.secondaryCta.label}</span>
                </Link>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Interactive Slide Rail + Prev/Next Controls */}
      <div className="relative z-30 border-t border-[#F6F2EA]/16 bg-[#0B1226]/58 backdrop-blur-md">
        <div className="kgf-container py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Interactive Hover-to-Preview Slide Selector Tabs */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-3 flex-1 min-w-0">
            {slides.map((s, idx) => {
              const isCurrent = idx === active;
              return (
                <button
                  key={s.id}
                  type="button"
                  onMouseEnter={() => {
                    setHydratedSlides(true);
                    setActive(idx);
                  }}
                  onClick={() => {
                    setHydratedSlides(true);
                    setActive(idx);
                  }}
                  aria-current={isCurrent ? 'true' : undefined}
                  className={`group min-h-[44px] text-left rounded-xl px-3.5 py-2 transition-all cursor-pointer border ${
                    isCurrent
                      ? 'bg-[#F6F2EA]/16 border-[#D8A63B] text-[#F6F2EA]'
                      : 'bg-transparent border-transparent text-[#F6F2EA]/65 hover:text-[#F6F2EA] hover:bg-[#F6F2EA]/8'
                  }`}
                >
                  <span className="block font-data text-[10px] font-semibold text-[#D8A63B]">
                    0{idx + 1}
                  </span>
                  <span className="block font-ui text-xs font-bold truncate max-w-[170px]">
                    {s.tabTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Tactile Prev/Next Buttons (left-aligned on mobile to stay clear of floating bottom-right chat launchers) */}
          <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous hero slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F2EA]/25 bg-[#18244B]/80 text-[#F6F2EA] hover:border-[#D8A63B] hover:text-[#D8A63B] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next hero slide"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D8A63B] text-[#101936] hover:bg-[#F3C969] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
