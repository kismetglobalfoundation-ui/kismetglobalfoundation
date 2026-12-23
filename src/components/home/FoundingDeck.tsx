'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, ShieldCheck, Globe2, HandHeart, Sparkles } from 'lucide-react';
import { FOUNDING_DECK } from '@/data/homepage';
import { PEXELS_MANIFEST } from '@/data/pexels-manifest';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';
import { PolaroidPaintBloom } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const PROMISE_ICONS = [
  { icon: ShieldCheck, tone: 'teal' as IconTone },
  { icon: HandHeart, tone: 'terracotta' as IconTone },
  { icon: Globe2, tone: 'indigo' as IconTone },
  { icon: Sparkles, tone: 'gold' as IconTone },
];

/**
 * Exact Ed Sheeran Foundation "Message from Ed" Hand-Painted Gold Watercolor Band
 * - Full-bleed baked golden ochre watercolor paper (`kgf-paint-gold`)
 * - Ragged-right stacked indigo label-maker tape quote (`kgf-tape-quote`)
 * - Multi-color spray-paint splash blooming directly out from behind the tilted Polaroid duo
 * - Interactive 4-card rotated physical promise deck on the right
 */
export function FoundingDeck() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hoverShift, setHoverShift] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const backPhotoRef = useRef<HTMLDivElement>(null);
  const frontPhotoRef = useRef<HTMLDivElement>(null);

  const current = FOUNDING_DECK[index];
  const iconMeta = PROMISE_ICONS[index % PROMISE_ICONS.length];

  const prev = () => setIndex((i) => (i - 1 + FOUNDING_DECK.length) % FOUNDING_DECK.length);
  const next = () => setIndex((i) => (i + 1) % FOUNDING_DECK.length);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((i) => (i + 1) % FOUNDING_DECK.length);
    }, 5600);
    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      if (frontPhotoRef.current) {
        gsap.fromTo(
          frontPhotoRef.current,
          { y: 18, rotate: -3.5 },
          {
            y: -16,
            rotate: -1,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      }
      if (backPhotoRef.current) {
        gsap.fromTo(
          backPhotoRef.current,
          { y: -14, rotate: 5.5 },
          {
            y: 22,
            rotate: 8.5,
            ease: 'none',
            scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="founding-promises-heading"
      className="kgf-paint-gold relative overflow-hidden py-24 md:py-32 text-[#18244B]"
    >
      <RoughPaperEdge position="top" tone="parchment" seed={1} />
      <RoughPaperEdge position="bottom" tone="parchment" seed={2} />
      {/* Earthy Paint Spray Corner Accents */}
      <img
        src="/textures/splash-brush-sweep.webp"
        loading="lazy"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-24 -right-20 w-[440px] sm:w-[620px] h-auto opacity-55 rotate-12"
      />

      <div className="kgf-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12">
          {/* Left: Exact Ed Sheeran Monospace Caption + Ragged Tape-Strip Statement + Paint-Meshed Polaroid Duo */}
          <div className="lg:col-span-5 space-y-7 min-w-0">
            <p className="font-data text-sm sm:text-base font-semibold uppercase tracking-[0.26em] text-[#18244B]">
              OUR PROMISE
            </p>
            <h2
              id="founding-promises-heading"
              className="text-[clamp(1.65rem,2.7vw,2.4rem)] leading-[1.68] font-extrabold"
            >
              <span className="kgf-tape-quote">
                Real dignity. Open books. Led by local voices.
              </span>
            </h2>

            <div className="relative mx-auto lg:mx-0 max-w-[390px] pt-6 pb-8">
              {/* Explosive Multi-Color Watercolor & Spray-Paint Splash Blooming Behind Polaroids */}
              <PolaroidPaintBloom variant="burst" className="!-inset-16 sm:!-inset-24 opacity-95" />

              {/* Secondary tilted Polaroid peeking behind */}
              <div
                ref={backPhotoRef}
                aria-hidden="true"
                className="hidden sm:block kgf-polaroid absolute -right-7 -top-2 z-10 w-[78%] opacity-95 will-change-transform"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#18244B]">
                  <Image
                    src={PEXELS_MANIFEST.communityGathering.image}
                    alt={PEXELS_MANIFEST.communityGathering.alt}
                    fill
                    sizes="300px"
                    className="object-cover"
                    placeholder="blur"
                  />
                </div>
              </div>

              {/* Front tilted Polaroid (100% unique photoKey: foundingFront) */}
              <div ref={frontPhotoRef} className="relative z-20 kgf-polaroid w-[88%] sm:w-[86%] will-change-transform">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[2px] bg-[#18244B]">
                  <Image
                    src={PEXELS_MANIFEST.foundingFront.image}
                    alt={PEXELS_MANIFEST.foundingFront.alt}
                    fill
                    sizes="(max-width: 768px) 84vw, 340px"
                    className="object-cover"
                    placeholder="blur"
                  />
                </div>
                <p className="mt-2.5 px-1 font-editorial text-lg font-semibold italic text-[#18244B]">
                  Neighborhood-led, never staged
                </p>
              </div>
            </div>
          </div>

          {/* Right: Rotated Interactive Card Deck Slider */}
          <div className="lg:col-span-7 min-w-0">
            <div
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => {
                setPaused(false);
                setHoverShift(0);
              }}
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setHoverShift(((e.clientX - rect.left) / rect.width - 0.5) * 2);
              }}
              className="relative mx-auto max-w-xl pt-4 pb-6"
            >
              <div
                aria-hidden="true"
                style={{ transform: `rotate(${(-3 - hoverShift * 2.5).toFixed(1)}deg) translateX(${(-hoverShift * 8).toFixed(1)}px)` }}
                className="pointer-events-none hidden sm:block absolute inset-x-4 top-6 bottom-16 rounded-3xl bg-[#18244B]/18 transition-transform duration-300"
              />
              <div
                aria-hidden="true"
                style={{ transform: `rotate(${(2 + hoverShift * 2.5).toFixed(1)}deg) translateX(${(hoverShift * 8).toFixed(1)}px)` }}
                className="pointer-events-none hidden sm:block absolute inset-x-2 top-5 bottom-16 rounded-3xl bg-[#FFFFFF]/72 transition-transform duration-300"
              />

              {/* Active Front Card (Textured Parchment Paper Sheet) */}
              <div
                aria-live="polite"
                className="kgf-paper-surface group relative rounded-3xl border border-[#FFFFFF] p-8 sm:p-11 shadow-[0_28px_60px_-24px_rgba(24,36,75,0.38)] min-h-[320px] flex flex-col justify-between gap-7"
              >
                <div key={current.number} className="space-y-5 kgf-slide-fade">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <ShiningIcon icon={iconMeta.icon} tone={iconMeta.tone} size="sm" />
                      <span
                        style={{ backgroundColor: current.accentHex }}
                        className="inline-block rounded-full px-3.5 py-1 font-ui text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF]"
                      >
                        {current.tag}
                      </span>
                    </div>
                    <span className="font-data text-xs font-bold text-[#46516F]">
                      {current.number}
                    </span>
                  </div>

                  <blockquote className="font-editorial text-[clamp(1.55rem,2.8vw,2.15rem)] font-semibold leading-[1.24] text-[#18244B]">
                    &ldquo;{current.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="pt-5 border-t border-[#DDD6C7] flex flex-wrap items-center justify-between gap-4">
                  <p className="font-ui text-sm font-bold text-[#1F6E66]">{current.authorLine}</p>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={prev}
                      aria-label="Previous founding promise"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#18244B]/25 bg-[#FFFFFF] text-[#18244B] hover:bg-[#18244B] hover:text-[#F6F2EA] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={next}
                      aria-label="Next founding promise"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#18244B] text-[#F6F2EA] hover:bg-[#1F6E66] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Progress Dots */}
              <div className="relative z-20 mt-8 flex items-center justify-center gap-2.5">
                {FOUNDING_DECK.map((item, idx) => (
                  <button
                    key={item.number}
                    type="button"
                    aria-label={`View promise ${idx + 1}`}
                    onClick={() => setIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === index ? 'w-10 bg-[#18244B]' : 'w-2.5 bg-[#18244B]/30 hover:bg-[#18244B]/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
