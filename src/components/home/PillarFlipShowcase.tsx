'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, RefreshCw } from 'lucide-react';
import { CORE_PILLARS, CROSS_CUTTING_ARMS } from '@/data/programs';
import { PEXELS_MANIFEST } from '@/data/pexels-manifest';
import { PILLAR_ICONS } from '@/components/shared/PillarIcon';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';

const CARD_TONES: IconTone[] = ['teal', 'gold', 'terracotta', 'teal', 'gold', 'terracotta', 'indigo'];

/**
 * 3D Flipping Pillar Showcase (Replaces Pinned Horizontal Scroll)
 * ---------------------------------------------------------------
 * - Flips cleanly between every Core Pillar + Kismet Lab & Open Window with perspective 3D card flip
 * - Hovering any pillar pill flips immediately (no click required!), plus gentle auto-flip (pauses on hover),
 *   pointer 3D tilt on the documentary photograph, and swipe/arrow controls.
 * - Zero scroll-hijacking and 100% responsive across every viewport width.
 */
export function PillarFlipShowcase() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const touchStartX = useRef<number | null>(null);

  const items = [
    ...CORE_PILLARS.map((p) => ({
      slug: p.slug,
      index: p.index,
      name: p.name,
      tagline: p.tagline,
      summary: p.summary,
      goal: p.impactGoal,
      photoKey: p.photoKey,
      accent: p.accentColor,
      badge: `Pillar ${p.index}`,
    })),
    {
      slug: CROSS_CUTTING_ARMS[0].slug,
      index: '07',
      name: 'Kismet Lab & Open Window',
      tagline: 'Open research and quick grants for good local ideas.',
      summary:
        'We share honest notes on what works—and back bright neighborhood ideas that deserve a first chance.',
      goal: '100% open-access playbooks & evidence',
      photoKey: 'openWindow' as const,
      accent: '#D8A63B',
      badge: 'Cross-Cutting Arms',
    },
  ];

  const count = items.length;
  const current = items[active] ?? items[0];
  const record = PEXELS_MANIFEST[current.photoKey];
  const CurrentIcon = PILLAR_ICONS[current.slug] ?? Sparkles;
  const currentTone = CARD_TONES[active % CARD_TONES.length];

  const prev = () => setActive((i) => (i - 1 + count) % count);
  const next = () => setActive((i) => (i + 1) % count);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % count);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  return (
    <section
      id="pillar-flip-showcase"
      aria-labelledby="pillar-flip-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setTilt({ x: 0, y: 0 });
      }}
      className="kgf-dark relative overflow-hidden bg-[#101936] text-[#F6F2EA] py-20 sm:py-28"
    >
      {/* Soft warm radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-1/4 h-[440px] w-[440px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(216,166,59,0.28) 0%, rgba(31,110,102,0.16) 55%, transparent 72%)',
        }}
      />

      <div className="kgf-container relative z-10 space-y-8 sm:space-y-10">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl min-w-0 space-y-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#D8A63B]/35 bg-[#18244B] px-3.5 py-1 font-data text-[11px] font-semibold uppercase tracking-widest text-[#D8A63B]">
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>What We Do · Hover or Tap Any Track</span>
            </div>
            <h2
              id="pillar-flip-heading"
              className="font-editorial text-[clamp(2rem,4.4vw,3.45rem)] font-bold leading-[1.05] text-[#F6F2EA] text-balance"
            >
              Six simple ways we help.
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-data text-xs font-semibold tracking-widest text-[#D8A63B] tabular-nums">
              0{active + 1} / 0{count}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label="Flip to previous pillar"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F2EA]/25 bg-[#18244B] text-[#F6F2EA] hover:border-[#D8A63B] hover:text-[#D8A63B] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Flip to next pillar"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#D8A63B] text-[#101936] hover:bg-[#F3C969] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Interactive Hover-to-Flip Pillar Selector Strip */}
        <div
          role="tablist"
          aria-label="Flip between Kismet Global Foundation pillars"
          className="flex flex-wrap gap-2"
        >
          {items.map((item, idx) => {
            const isSelected = idx === active;
            const Icon = PILLAR_ICONS[item.slug] ?? Sparkles;
            return (
              <button
                key={item.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onMouseEnter={() => setActive(idx)}
                onClick={() => setActive(idx)}
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-full px-4 py-2 font-ui text-xs font-bold transition-all cursor-pointer border ${
                  isSelected
                    ? 'bg-[#D8A63B] text-[#101936] border-[#D8A63B] shadow-md scale-[1.02]'
                    : 'bg-[#18244B]/80 text-[#F6F2EA]/82 border-[#F6F2EA]/16 hover:border-[#D8A63B]/60 hover:text-[#F6F2EA]'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {item.index} · {item.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3D Flipping Main Pillar Stage */}
        <div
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
          className="[perspective:1500px]"
        >
          <article
            key={current.slug}
            role="tabpanel"
            aria-live="polite"
            className="kgf-card-flip-in group rounded-3xl border border-[#F6F2EA]/16 bg-[#18244B] overflow-hidden shadow-[0_32px_80px_-24px_rgba(0,0,0,0.7)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 Columns: Pointer-Reactive Full Documentary Image */}
              <div
                onPointerMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setTilt({
                    x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
                    y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
                  });
                }}
                onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                className="lg:col-span-7 relative min-h-[280px] sm:min-h-[380px] lg:min-h-[480px] overflow-hidden bg-[#101936]"
              >
                {record && (
                  <div
                    className="absolute inset-0 transition-transform duration-300 ease-out will-change-transform"
                    style={{
                      transform: `scale(1.06) translate3d(${(-tilt.x * 10).toFixed(1)}px, ${(-tilt.y * 8).toFixed(1)}px, 0)`,
                    }}
                  >
                    <Image
                      src={record.image}
                      alt={record.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center"
                      placeholder="blur"
                    />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#101936]/75 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-5 left-5 flex items-center gap-3">
                  <ShiningIcon icon={CurrentIcon} tone={currentTone} size="md" />
                  <span className="rounded-full bg-[#101936]/86 backdrop-blur-md px-3.5 py-1.5 font-data text-xs font-semibold uppercase tracking-wider text-[#D8A63B]">
                    {current.badge}
                  </span>
                </div>
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#101936]/84 backdrop-blur-md px-4 py-1.5 font-data text-xs font-semibold text-[#F6F2EA]">
                    {current.goal}
                  </span>
                </div>
              </div>

              {/* Right 5 Columns: Crisp Narrative + Flip Controls */}
              <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-7 min-w-0">
                <div className="space-y-4">
                  <p className="font-data text-xs font-semibold uppercase tracking-widest text-[#D8A63B]">
                    Track {current.index} of 0{count}
                  </p>
                  <h3 className="font-editorial text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.06] text-[#F6F2EA]">
                    {current.name}
                  </h3>
                  <p className="font-ui text-base font-bold text-[#F3C969] leading-snug">
                    {current.tagline}
                  </p>
                  <p className="text-sm sm:text-base text-[#F6F2EA]/84 leading-relaxed">
                    {current.summary}
                  </p>
                </div>

                <div className="space-y-5 pt-5 border-t border-[#F6F2EA]/14">
                  <div className="flex flex-wrap items-center gap-3">
                    <Link
                      href={`/programs/${current.slug}`}
                      className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#F6F2EA] px-6 py-2.5 font-ui text-sm font-extrabold text-[#18244B] hover:bg-[#D8A63B] transition-colors"
                    >
                      <span>Explore This Pillar</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      onClick={next}
                      className="inline-flex min-h-[48px] items-center gap-1.5 rounded-full border border-[#F6F2EA]/25 px-5 py-2.5 font-ui text-xs font-bold text-[#F6F2EA] hover:border-[#D8A63B] hover:text-[#D8A63B] transition-colors cursor-pointer"
                    >
                      <span>Flip to Next →</span>
                    </button>
                  </div>

                  {/* Animated Progress Track */}
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F6F2EA]/14">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#1F6E66] via-[#D8A63B] to-[#C85A17] transition-all duration-500"
                      style={{ width: `${((active + 1) / count) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
