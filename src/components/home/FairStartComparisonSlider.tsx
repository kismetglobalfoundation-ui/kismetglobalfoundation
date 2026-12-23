'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, GripVertical, Sparkles, SlidersHorizontal } from 'lucide-react';
import { PEXELS_MANIFEST, type PexelsSlotKey } from '@/data/pexels-manifest';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';
import { ShiningIcon } from '@/components/shared/ShiningIcon';

interface ComparisonStory {
  id: string;
  tabLabel: string;
  eyebrow: string;
  headline: string;
  subcopy: string;
  beforePhotoKey: PexelsSlotKey;
  afterPhotoKey: PexelsSlotKey;
  beforeTag: string;
  beforeCaption: string;
  afterTag: string;
  afterCaption: string;
  href: string;
  ctaLabel: string;
}

const STORIES: ComparisonStory[] = [
  {
    id: 'skills',
    tabLabel: '01 · Skills',
    eyebrow: 'SKILLS TO WORK',
    headline: 'From waiting for a chance to holding real tools.',
    subcopy:
      'Drag the slider to compare where many young people start with what hands-on training and paid apprenticeships make possible.',
    beforePhotoKey: 'compareSkillsBefore',
    afterPhotoKey: 'compareSkillsAfter',
    beforeTag: 'THE WALL',
    beforeCaption: 'Ready to work, locked out of practical training',
    afterTag: 'FAIR START',
    afterCaption: 'Tools in hand and paid work with local employers',
    href: '/programs/skills-to-work',
    ctaLabel: 'See Skills to Work',
  },
  {
    id: 'capital',
    tabLabel: '02 · Fair Funding',
    eyebrow: 'CAPITAL ACCESS',
    headline: 'From punishing loan rates to a growing shop.',
    subcopy:
      'Fair guarantees lower borrowing costs for local traders—and every repaid loan helps the next neighborhood business.',
    beforePhotoKey: 'compareCapitalBefore',
    afterPhotoKey: 'compareCapitalAfter',
    beforeTag: 'THE WALL',
    beforeCaption: 'Steep informal loans holding back daily trade',
    afterTag: 'FAIR START',
    afterCaption: 'Full shelves, fair terms, and steady family income',
    href: '/programs/capital-access',
    ctaLabel: 'See Capital Access',
  },
  {
    id: 'solar',
    tabLabel: '03 · Clean Solar',
    eyebrow: 'CLEAN ENERGY',
    headline: 'From costly fuel bills to steady sunlight.',
    subcopy:
      'Clean solar systems keep neighborhood clinics lit, vaccines chilled, and small workshops running without noisy generators.',
    beforePhotoKey: 'compareSolarBefore',
    afterPhotoKey: 'compareSolarAfter',
    beforeTag: 'THE WALL',
    beforeCaption: 'Dark evenings and heavy daily generator fuel costs',
    afterTag: 'FAIR START',
    afterCaption: 'Clean solar power cutting bills from day one',
    href: '/programs/clean-energy-resilience',
    ctaLabel: 'See Clean Energy',
  },
];

/**
 * Interactive Draggable Split-Curtain Transformation Slider
 * - Users drag the Sovereign Gold handle (or hover/slide/use arrow keys) to wipe between
 *   the everyday wall and Kismet's fair-start pathway across 3 verified African photo pairs.
 */
export function FairStartComparisonSlider() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(52);
  const [dragging, setDragging] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const beforeClipRef = useRef<HTMLDivElement>(null);
  const handleLineRef = useRef<HTMLDivElement>(null);

  const story = STORIES[activeIdx] ?? STORIES[0];
  const beforeRec = PEXELS_MANIFEST[story.beforePhotoKey];
  const afterRec = PEXELS_MANIFEST[story.afterPhotoKey];

  // Observe visibility so the breathing animation ONLY runs while on-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => setInView(entries.some((e) => e.isIntersecting)),
      { rootMargin: '80px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Zero-re-render GPU breathing sweep (mutates clip-path & left via refs, only while visible)
  useEffect(() => {
    if (interacted || !inView) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      if (!document.hidden) {
        const t = (now - start) / 1000;
        const pct = 50 + Math.sin(t * 1.15) * 16;
        if (beforeClipRef.current) {
          beforeClipRef.current.style.clipPath = `inset(0 ${(100 - pct).toFixed(2)}% 0 0)`;
        }
        if (handleLineRef.current) {
          handleLineRef.current.style.left = `${pct.toFixed(2)}%`;
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [interacted, inView, activeIdx]);

  const updateFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(8, Math.min(92, pct)));
  };

  return (
    <section
      ref={sectionRef}
      id="fair-start-slider"
      aria-labelledby="fair-start-slider-heading"
      className="kgf-paper-surface relative overflow-hidden py-24 sm:py-28"
    >
      <RoughPaperEdge position="top" tone="ivory" seed={1} />
      <BrushWashBackdrop variant="gold" />

      <div className="kgf-container relative z-10 space-y-10">
        {/* Top Row: Simple Title + Story Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3 min-w-0">
            <div className="flex items-center gap-3">
              <ShiningIcon icon={SlidersHorizontal} tone="gold" size="sm" />
              <span className="kgf-label-strip">SLIDE TO COMPARE</span>
            </div>
            <h2
              id="fair-start-slider-heading"
              className="font-editorial text-[clamp(2.1rem,4.5vw,3.55rem)] font-bold text-[#18244B] leading-[1.04] text-balance"
            >
              See what a fair start changes.
            </h2>
            <p className="text-base sm:text-lg text-[#46516F] leading-relaxed">
              Drag the gold handle across the photo—or pick a track below.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Choose fair start comparison story"
            className="flex flex-wrap gap-2 shrink-0"
          >
            {STORIES.map((s, idx) => {
              const selected = idx === activeIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onMouseEnter={() => {
                    setActiveIdx(idx);
                    setSplitPct(50);
                  }}
                  onClick={() => {
                    setActiveIdx(idx);
                    setSplitPct(50);
                  }}
                  className={`min-h-[44px] rounded-full px-4 py-2 font-ui text-xs font-extrabold transition-all cursor-pointer border ${
                    selected
                      ? 'bg-[#18244B] text-[#F6F2EA] border-[#18244B] shadow-sm'
                      : 'bg-[#FFFFFF]/90 text-[#18244B] border-[#DDD6C7] hover:bg-[#EFEAE0]'
                  }`}
                >
                  {s.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Split Stage + Crisp Narrative Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:items-center">
          {/* Left 7 Cols: Draggable Split-Curtain Photo Frame */}
          <div className="lg:col-span-7 min-w-0">
            <div
              ref={stageRef}
              onPointerDown={(e) => {
                setInteracted(true);
                setDragging(true);
                e.currentTarget.setPointerCapture(e.pointerId);
                updateFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!dragging) return;
                updateFromClientX(e.clientX);
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              className="kgf-polaroid relative aspect-[4/3] sm:aspect-[16/10.5] w-full select-none touch-none cursor-ew-resize overflow-hidden"
            >
              <div className="relative h-full w-full overflow-hidden rounded-[4px] bg-[#101936]">
                {/* Right / Under Layer: AFTER (Vibrant Fair Start) */}
                {afterRec && (
                  <Image
                    key={`${story.id}-after`}
                    src={afterRec.image}
                    alt={afterRec.alt}
                    fill
                    sizes="(max-width: 1024px) 94vw, 58vw"
                    className="object-cover object-center pointer-events-none"
                    placeholder="blur"
                  />
                )}

                {/* Left / Clipped Layer: BEFORE (Muted Hurdle) */}
                <div
                  ref={beforeClipRef}
                  className="absolute inset-0 pointer-events-none"
                  style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
                >
                  {beforeRec && (
                    <Image
                      key={`${story.id}-before`}
                      src={beforeRec.image}
                      alt={beforeRec.alt}
                      fill
                      sizes="(max-width: 1024px) 94vw, 58vw"
                      className="object-cover object-center grayscale-[48%] contrast-[0.95] brightness-[0.86]"
                      placeholder="blur"
                    />
                  )}
                  <div className="absolute inset-0 bg-[#101936]/22" />
                </div>

                {/* Top Corner Labels */}
                <div className="absolute top-4 left-4 z-10 pointer-events-none">
                  <span className="inline-block rounded-full bg-[#101936]/86 backdrop-blur-md px-3.5 py-1.5 font-data text-[11px] font-semibold uppercase tracking-wider text-[#F6F2EA]">
                    {story.beforeTag}
                  </span>
                </div>
                <div className="absolute top-4 right-4 z-10 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D8A63B] px-3.5 py-1.5 font-data text-[11px] font-bold uppercase tracking-wider text-[#101936] shadow-md">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    <span>{story.afterTag}</span>
                  </span>
                </div>

                {/* Bottom Captions */}
                <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#101936]/88 via-[#101936]/35 to-transparent p-4 sm:p-5 flex items-end justify-between gap-4 pointer-events-none">
                  <p className="max-w-[44%] text-xs sm:text-sm font-medium text-[#F6F2EA]/85 leading-snug">
                    {story.beforeCaption}
                  </p>
                  <p className="max-w-[44%] text-right text-xs sm:text-sm font-bold text-[#F3C969] leading-snug">
                    {story.afterCaption}
                  </p>
                </div>

                {/* Glowing Sovereign Gold Divider Line + Draggable Handle */}
                <div
                  ref={handleLineRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-20 w-[3px] -translate-x-1/2 bg-[#D8A63B] shadow-[0_0_24px_rgba(216,166,59,0.85)]"
                  style={{ left: `${splitPct}%` }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#FFFFFF] bg-[#18244B] text-[#D8A63B] shadow-[0_12px_28px_rgba(16,25,54,0.65)]">
                    <GripVertical className="h-5 w-5" />
                  </div>
                </div>

                {/* Accessible Keyboard Range Control */}
                <input
                  type="range"
                  min={8}
                  max={92}
                  value={Math.round(splitPct)}
                  aria-label={`Slide comparison for ${story.eyebrow}`}
                  onChange={(e) => {
                    setInteracted(true);
                    setSplitPct(Number(e.target.value));
                  }}
                  className="sr-only"
                />
              </div>
            </div>
          </div>

          {/* Right 5 Cols: Clean Story Summary & CTA */}
          <div className="lg:col-span-5 min-w-0">
            <div
              key={story.id}
              className="kgf-slide-fade kgf-paper-ivory rounded-3xl border border-[#DDD6C7]/90 p-7 sm:p-10 shadow-[0_24px_56px_-28px_rgba(24,36,75,0.2)] space-y-5"
            >
              <span className="inline-block rounded-full bg-[#E5F0EE] px-3.5 py-1 font-data text-xs font-semibold uppercase tracking-wider text-[#1F6E66]">
                {story.eyebrow}
              </span>
              <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-[#18244B] leading-[1.08]">
                {story.headline}
              </h3>
              <p className="text-base text-[#46516F] leading-relaxed">{story.subcopy}</p>

              {/* Quick Position Presets */}
              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setInteracted(true);
                    setSplitPct(84);
                  }}
                  className="rounded-full border border-[#DDD6C7] bg-[#F6F2EA] px-3 py-1.5 font-ui text-xs font-bold text-[#18244B] hover:border-[#18244B] transition-colors cursor-pointer"
                >
                  Show Hurdle
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setInteracted(true);
                    setSplitPct(16);
                  }}
                  className="rounded-full border border-[#1F6E66]/35 bg-[#E5F0EE] px-3 py-1.5 font-ui text-xs font-bold text-[#1F6E66] hover:bg-[#1F6E66] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                >
                  Show Fair Start
                </button>
              </div>

              <div className="pt-4 border-t border-[#DDD6C7] flex flex-wrap items-center justify-between gap-3">
                <Link href={story.href} className="kgf-btn-indigo">
                  <span>{story.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="font-data text-xs text-[#46516F] tabular-nums">
                  {String(activeIdx + 1).padStart(2, '0')} / 0{STORIES.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
