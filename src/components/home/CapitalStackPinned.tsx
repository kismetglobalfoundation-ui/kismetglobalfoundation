'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Landmark, Sparkles, Handshake, RefreshCw, Layers } from 'lucide-react';
import { CAPITAL_STACK_LAYERS } from '@/data/homepage';
import { PEXELS_MANIFEST, type PexelsSlotKey } from '@/data/pexels-manifest';
import { scrolltideEngine } from '@/lib/motion/scrolltide-loop';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';
import { BrushWashBackdrop, PolaroidPaintBloom } from '@/components/shared/BrushWashBackdrop';

const LAYER_VISUALS: { photoKey: PexelsSlotKey; icon: typeof Landmark; tone: IconTone }[] = [
  { photoKey: 'stackEndowment', icon: Landmark, tone: 'indigo' },
  { photoKey: 'stackOpportunity', icon: Sparkles, tone: 'terracotta' },
  { photoKey: 'stackPartnership', icon: Handshake, tone: 'gold' },
  { photoKey: 'stackCapital', icon: RefreshCw, tone: 'teal' },
];

/**
 * 100% Photographic 4-Layer Interactive Capital Stack (Zero Vector SVGs)
 * - Real curated Pexels documentary photos stacked in tactile physical depth
 * - Clicking or scrolling smoothly brings the active layer forward with shining icons
 */
export function CapitalStackPinned() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const unsub = scrolltideEngine.subscribe(() => {
      const stage = stageRef.current;
      if (!stage || window.innerWidth < 1024) return;
      const rect = stage.getBoundingClientRect();
      const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
      if (rect.top <= 0 && rect.bottom >= window.innerHeight) {
        const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
        const idx = Math.min(3, Math.floor(progress * 4));
        setActiveIndex((prev) => (prev === idx ? prev : idx));
      }
    });
    return () => unsub();
  }, []);

  const current = CAPITAL_STACK_LAYERS[activeIndex];
  const currentVisual = LAYER_VISUALS[activeIndex] ?? LAYER_VISUALS[0];

  return (
    <section
      id="capital-stack"
      aria-labelledby="capital-stack-heading"
      className="kgf-paper-surface relative pt-20 sm:pt-24 md:pt-32 overflow-hidden"
    >
      <BrushWashBackdrop variant="warm" />
      <div className="kgf-container relative z-10 mb-10 md:mb-14">
        <div className="max-w-3xl space-y-3">
          <span className="kgf-label-strip">HOW MONEY WORKS</span>
          <h2
            id="capital-stack-heading"
            className="font-editorial text-[clamp(2rem,4.4vw,3.4rem)] font-bold text-[#18244B] leading-[1.06] text-balance"
          >
            Funding that keeps working.
          </h2>
          <p className="text-base sm:text-lg text-[#46516F]">
            Most donations are spent once. Ours are built to last—and keep helping the next family.
          </p>
        </div>
      </div>

      <div ref={stageRef} className="relative lg:min-h-[210svh]">
        <div className="lg:sticky lg:top-20 lg:min-h-[calc(100svh-5rem)] lg:flex lg:items-center py-6 lg:py-10">
          <div className="kgf-container">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              {/* Left: 4-Layer Stacked Real Pexels Documentary Photography Deck (Pointer-Reactive) */}
              <div className="lg:col-span-6 min-w-0">
                <div
                  onPointerMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    setTilt({
                      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
                      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
                    });
                  }}
                  onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                  className="relative mx-auto w-full max-w-[540px] pt-4 pb-10"
                >
                  <div className="relative aspect-[4/3.25] w-full [perspective:1100px]">
                    <PolaroidPaintBloom variant="burst" className="!-inset-14 sm:!-inset-20 opacity-85" />
                    {CAPITAL_STACK_LAYERS.map((layer, idx) => {
                      const vis = LAYER_VISUALS[idx] ?? LAYER_VISUALS[0];
                      const record = PEXELS_MANIFEST[vis.photoKey];
                      if (!record) return null;

                      const rel = (idx - activeIndex + CAPITAL_STACK_LAYERS.length) % CAPITAL_STACK_LAYERS.length;

                      const tx = tilt.x;
                      const ty = tilt.y;
                      const poses = [
                        { transform: `translate3d(${(tx * 7).toFixed(1)}px, ${(ty * 5).toFixed(1)}px, 0) rotateX(${(-ty * 3.5).toFixed(1)}deg) rotateY(${(tx * 4.5).toFixed(1)}deg) rotate(-0.8deg) scale(1)`, zIndex: 40, opacity: 1 },
                        { transform: `translate3d(${(16 + tx * 16).toFixed(1)}px, ${(14 + ty * 10).toFixed(1)}px, 0) rotate(${(2.6 + tx * 2.5).toFixed(1)}deg) scale(0.95)`, zIndex: 30, opacity: 0.9 },
                        { transform: `translate3d(${(-14 - tx * 16).toFixed(1)}px, ${(24 + ty * 12).toFixed(1)}px, 0) rotate(${(-3.2 - tx * 2.5).toFixed(1)}deg) scale(0.9)`, zIndex: 20, opacity: 0.78 },
                        { transform: `translate3d(${(10 + tx * 10).toFixed(1)}px, ${(32 + ty * 10).toFixed(1)}px, 0) rotate(4.2deg) scale(0.85)`, zIndex: 10, opacity: 0.6 },
                      ];

                      return (
                        <button
                          key={layer.id}
                          type="button"
                          onClick={() => setActiveIndex(idx === activeIndex ? (idx + 1) % 4 : idx)}
                          aria-label={`Inspect Layer ${layer.index}: ${layer.name}`}
                          style={poses[rel]}
                          className="group absolute inset-0 w-full h-full overflow-hidden rounded-3xl border-2 border-[#FFFFFF] bg-[#18244B] text-left shadow-[0_26px_60px_-22px_rgba(24,36,75,0.38)] cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        >
                          <Image
                            src={record.image}
                            alt={record.alt}
                            fill
                            sizes="(max-width: 1024px) 92vw, 520px"
                            className="object-cover object-center"
                            placeholder="blur"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#101936]/92 via-[#101936]/25 to-transparent" />

                          {/* Top Floating Layer Tag */}
                          <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <ShiningIcon icon={vis.icon} tone={vis.tone} size="sm" />
                              <span className="rounded-full bg-[#101936]/84 backdrop-blur-md px-3 py-1 font-data text-[10.5px] font-semibold uppercase tracking-wider text-[#D8A63B]">
                                Layer {layer.index}
                              </span>
                            </div>
                            <span
                              style={{ backgroundColor: layer.colorHex }}
                              className="rounded-full px-3 py-1 font-ui text-[11px] font-extrabold text-[#FFFFFF]"
                            >
                              {layer.shareBadge}
                            </span>
                          </div>

                          {/* Bottom Title Caption */}
                          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3">
                            <div>
                              <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#F6F2EA] leading-tight">
                                {layer.name}
                              </p>
                              <p className="text-xs text-[#F6F2EA]/80 mt-1 line-clamp-1">
                                {record.caption}
                              </p>
                            </div>
                            <Layers className="h-5 w-5 text-[#D8A63B] shrink-0" aria-hidden="true" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right: Interactive Layer Tabs & Details Card */}
              <div className="lg:col-span-6 space-y-5 min-w-0">
                <div role="tablist" aria-label="Capital Stack Layers" className="flex flex-wrap gap-2">
                  {CAPITAL_STACK_LAYERS.map((layer, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onMouseEnter={() => setActiveIndex(idx)}
                        onClick={() => setActiveIndex(idx)}
                        className={`min-h-[44px] rounded-full px-4 py-2 font-ui text-xs font-bold transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#18244B] text-[#F6F2EA] shadow-sm'
                            : 'bg-[#FFFFFF] text-[#18244B] border border-[#DDD6C7] hover:bg-[#EFEAE0]'
                        }`}
                      >
                        {layer.index} · {layer.name}
                      </button>
                    );
                  })}
                </div>

                <div
                  role="tabpanel"
                  aria-live="polite"
                  className="kgf-paper-ivory group rounded-3xl border border-[#DDD6C7]/90 p-7 sm:p-10 shadow-[0_20px_48px_-28px_rgba(24,36,75,0.18)] space-y-4"
                >
                  <div key={current.id} className="space-y-4 kgf-slide-fade">
                    <div className="flex items-center gap-3">
                      <ShiningIcon icon={currentVisual.icon} tone={currentVisual.tone} size="md" />
                      <div>
                        <span className="font-ui text-xs font-extrabold uppercase tracking-wider text-[#1F6E66] block">
                          Layer {current.index} · {current.shareBadge}
                        </span>
                        <h3 className="font-editorial text-3xl sm:text-4xl font-bold text-[#18244B]">
                          {current.name}
                        </h3>
                      </div>
                    </div>

                    <p className="font-ui text-base font-bold text-[#18244B] leading-snug">
                      {current.summary}
                    </p>

                    <p className="text-sm sm:text-base text-[#46516F] leading-relaxed">
                      {current.plainEnglish}
                    </p>

                    <p className="pt-3 border-t border-[#DDD6C7] text-xs font-ui font-semibold text-[#46516F]">
                      {current.safeguard}
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      href="/donate"
                      className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#1F6E66] hover:underline"
                    >
                      <span>Direct your founding pledge</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link href="/impact" className="font-ui text-xs font-bold text-[#46516F] hover:text-[#18244B]">
                      Full fund breakdown →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-12 md:h-20" aria-hidden="true" />
    </section>
  );
}
