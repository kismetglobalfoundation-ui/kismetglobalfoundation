'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import { CORE_PILLARS, CROSS_CUTTING_ARMS, type ProgramSlug } from '@/data/programs';
import { PEXELS_MANIFEST, type PexelsSlotKey } from '@/data/pexels-manifest';
import { PILLAR_ICONS } from '@/components/shared/PillarIcon';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

const PILLAR_TONES: IconTone[] = ['teal', 'gold', 'terracotta', 'teal', 'gold', 'terracotta'];

const FOCUS_UNIQUE_PHOTOS: Record<ProgramSlug, PexelsSlotKey> = {
  'skills-to-work': 'focusSkills',
  'capital-access': 'focusCapital',
  'healthy-communities': 'focusHealth',
  'clean-energy-resilience': 'focusSolar',
  'food-nutrition': 'focusFood',
  'charity-giveaways': 'focusRelief',
  'kismet-lab': 'kismetLab',
  'open-window': 'openWindow',
};

/**
 * Barr Foundation Inspired "Our Focus" Split Showcase + Shining Pillar Icons (Unique Focus Photography)
 */
export function ProgramsShowcase() {
  const [selectedSlug, setSelectedSlug] = useState(CORE_PILLARS[0].slug);
  const activeIdx = Math.max(0, CORE_PILLARS.findIndex((p) => p.slug === selectedSlug));
  const active = CORE_PILLARS[activeIdx] ?? CORE_PILLARS[0];
  const activeFocusKey = FOCUS_UNIQUE_PHOTOS[active.slug] ?? active.photoKey;
  const activeRecord = PEXELS_MANIFEST[activeFocusKey];
  const ActiveIcon = PILLAR_ICONS[active.slug] ?? Sparkles;

  return (
    <section
      id="programs"
      aria-labelledby="programs-focus-heading"
      className="kgf-paper-ivory relative overflow-hidden py-24 sm:py-28 md:py-32"
    >
      <RoughPaperEdge position="top" tone="parchment" seed={2} />
      <BrushWashBackdrop variant="teal" className="opacity-45" />
      <div className="kgf-container relative z-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Barr Focus Selector List with Shining Pillar Icons */}
          <div className="lg:col-span-5 space-y-6 min-w-0">
            <div>
              <p className="font-ui text-xs font-extrabold uppercase tracking-[0.16em] text-[#1F6E66] mb-3">
                Our Focus
              </p>
              <h2
                id="programs-focus-heading"
                className="font-editorial text-[clamp(2rem,4vw,3.2rem)] font-bold text-[#18244B] leading-[1.06] text-balance"
              >
                Six ways we open doors.
              </h2>
            </div>

            <div role="tablist" aria-label="Program pillars" className="divide-y divide-[#DDD6C7]">
              {CORE_PILLARS.map((pillar, i) => {
                const isSelected = pillar.slug === active.slug;
                const Icon = PILLAR_ICONS[pillar.slug] ?? Sparkles;
                return (
                  <button
                    key={pillar.slug}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onMouseEnter={() => setSelectedSlug(pillar.slug)}
                    onClick={() => setSelectedSlug(pillar.slug)}
                    className={`group flex w-full min-h-[62px] items-center justify-between gap-3 py-3 text-left transition-colors cursor-pointer ${
                      isSelected ? 'text-[#18244B]' : 'text-[#46516F]/75 hover:text-[#18244B]'
                    }`}
                  >
                    <span className="flex items-center gap-3.5 min-w-0">
                      <ShiningIcon
                        icon={Icon}
                        tone={isSelected ? PILLAR_TONES[i % PILLAR_TONES.length] : 'paper'}
                        size="sm"
                      />
                      <span
                        className={`font-editorial text-xl sm:text-2xl xl:text-[1.75rem] transition-all truncate ${
                          isSelected ? 'font-bold translate-x-1' : 'font-semibold'
                        }`}
                      >
                        {pillar.name}
                      </span>
                    </span>
                    <ArrowRight
                      className={`h-5 w-5 shrink-0 transition-all ${
                        isSelected ? 'opacity-100 text-[#1F6E66] translate-x-0' : 'opacity-0 -translate-x-2'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Barr Featured Documentary Split Card */}
          <div className="lg:col-span-7 min-w-0">
            <div
              role="tabpanel"
              aria-live="polite"
              className="group relative overflow-hidden rounded-3xl bg-[#18244B] text-[#F6F2EA] shadow-[0_26px_60px_-24px_rgba(24,36,75,0.35)]"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6 relative z-10 min-w-0">
                  <div key={active.slug} className="space-y-4 kgf-slide-fade">
                    <div className="flex items-center gap-3">
                      <ShiningIcon
                        icon={ActiveIcon}
                        tone={PILLAR_TONES[activeIdx % PILLAR_TONES.length]}
                        size="sm"
                      />
                      <span
                        style={{ backgroundColor: active.accentColor }}
                        className="inline-block rounded-full px-3.5 py-1 font-ui text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF]"
                      >
                        Pillar {active.index}
                      </span>
                    </div>
                    <h3 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight">
                      {active.name}
                    </h3>
                    <p className="text-sm sm:text-base text-[#F6F2EA]/86 leading-relaxed">
                      {active.summary}
                    </p>
                    <p className="font-data text-xs font-semibold text-[#D8A63B]">
                      {active.impactGoal}
                    </p>
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/programs/${active.slug}`}
                      className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F6F2EA] px-6 py-2.5 font-ui text-sm font-extrabold text-[#18244B] hover:bg-[#D8A63B] transition-colors"
                    >
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>

                <div className="md:col-span-6 relative min-h-[260px] md:min-h-[440px] overflow-hidden bg-[#101936]">
                  {activeRecord && (
                    <Image
                      key={activeFocusKey}
                      src={activeRecord.image}
                      alt={activeRecord.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 35vw"
                      className="object-cover object-center kgf-slide-fade transition-transform duration-700 group-hover:scale-105"
                      placeholder="blur"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Special Initiatives: Kismet Lab & Open Window */}
        <div className="mt-14 pt-12 border-t border-[#DDD6C7] grid grid-cols-1 gap-6 md:grid-cols-2">
          {CROSS_CUTTING_ARMS.map((arm, idx) => {
            const Icon = PILLAR_ICONS[arm.slug] ?? Sparkles;
            return (
              <Link
                key={arm.slug}
                href={`/programs/${arm.slug}`}
                className="kgf-card-lift group rounded-2xl bg-[#F6F2EA] p-6 sm:p-7 flex items-center justify-between gap-5 border border-[#DDD6C7]/85 min-w-0"
              >
                <div className="flex items-start gap-4 min-w-0">
                  <ShiningIcon icon={Icon} tone={idx === 0 ? 'indigo' : 'gold'} size="md" />
                  <div className="space-y-1.5 min-w-0">
                    <span className="font-ui text-xs font-extrabold uppercase tracking-[0.14em] text-[#1F6E66]">
                      Special Initiative
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#18244B] group-hover:text-[#1F6E66] transition-colors">
                      {arm.name}
                    </h3>
                    <p className="text-sm text-[#46516F] max-w-md">{arm.tagline}</p>
                  </div>
                </div>
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#FFFFFF] border border-[#DDD6C7] text-[#18244B] group-hover:bg-[#18244B] group-hover:text-[#F6F2EA] transition-colors">
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
