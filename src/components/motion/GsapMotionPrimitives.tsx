'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { PEXELS_MANIFEST, type PexelsSlotKey } from '@/data/pexels-manifest';
import { BrushWashBackdrop, PolaroidPaintBloom } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge, type PaperEdgeTone } from '@/components/shared/RoughPaperEdge';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

/* ==========================================================================
   1. GSAP PARALLAX DOCUMENTARY PHOTO — Real ScrollTrigger Scrubbed Depth
   ========================================================================== */
export function ParallaxPhoto({
  photoKey,
  caption,
  aspect = '16/10',
  speed = 11,
  priority = false,
  className = '',
  rounded = 'rounded-3xl',
}: {
  photoKey: PexelsSlotKey;
  caption?: string;
  aspect?: '4/3' | '16/10' | '16/9' | '4/5' | 'square';
  speed?: number;
  priority?: boolean;
  className?: string;
  rounded?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgWrapRef = useRef<HTMLDivElement>(null);
  const record = PEXELS_MANIFEST[photoKey];

  useEffect(() => {
    const wrap = wrapRef.current;
    const inner = imgWrapRef.current;
    if (!wrap || !inner) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        inner,
        { yPercent: -speed },
        {
          yPercent: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: wrap,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, [speed]);

  if (!record) return null;

  const aspectCls =
    aspect === '16/9'
      ? 'aspect-[16/9]'
      : aspect === '16/10'
      ? 'aspect-[16/10]'
      : aspect === '4/5'
      ? 'aspect-[4/5]'
      : aspect === 'square'
      ? 'aspect-square'
      : 'aspect-[4/3]';

  return (
    <figure
      ref={wrapRef}
      className={`group relative overflow-hidden bg-[#18244B] ${rounded} ${aspectCls} ${className}`}
    >
      <div ref={imgWrapRef} className="absolute -inset-[12%] will-change-transform">
        <Image
          src={record.image}
          alt={record.alt}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 60vw, 48vw"
          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          placeholder="blur"
        />
      </div>
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#101936]/90 via-[#101936]/40 to-transparent px-5 pb-4 pt-12 font-ui text-xs font-semibold text-[#F6F2EA]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

/* ==========================================================================
   3. ED SHEERAN STACKED POLAROID PHOTO COLLAGE (Interactive + GSAP Fan-Out)
   ========================================================================== */
export interface StackedPhotoItem {
  photoKey: PexelsSlotKey;
  caption: string;
  tag?: string;
}

export function StackedPhotoCollage({
  photos,
  className = '',
}: {
  photos: StackedPhotoItem[];
  className?: string;
}) {
  const [frontIdx, setFrontIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setFrontIdx((i) => (i + 1) % photos.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused, photos.length]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        stage,
        { y: 24 },
        {
          y: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, stage);

    return () => ctx.revert();
  }, []);

  const cycleNext = () => setFrontIdx((i) => (i + 1) % photos.length);

  return (
    <div
      ref={stageRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setTilt({ x: 0, y: 0 });
      }}
      onPointerMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        setTilt({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
        });
      }}
      className={`relative mx-auto w-full max-w-[490px] pt-4 pb-12 ${className}`}
    >
      <div className="relative aspect-[4/3.35] w-full [perspective:1100px]">
        <PolaroidPaintBloom variant="burst" className="!-inset-14 sm:!-inset-20 opacity-90" />
        {photos.map((item, idx) => {
          const record = PEXELS_MANIFEST[item.photoKey];
          if (!record) return null;
          const rel = (idx - frontIdx + photos.length) % photos.length;

          const tx = tilt.x;
          const ty = tilt.y;
          const transformMap = [
            `translate3d(${(tx * 7).toFixed(1)}px, ${(ty * 5).toFixed(1)}px, 0px) rotateX(${(-ty * 4).toFixed(1)}deg) rotateY(${(tx * 5).toFixed(1)}deg) rotate(${(-1.5 + tx * 1.5).toFixed(1)}deg) scale(1)`,
            `translate3d(${(18 + tx * 18).toFixed(1)}px, ${(12 + ty * 12).toFixed(1)}px, 0px) rotate(${(4.2 + tx * 3).toFixed(1)}deg) scale(0.95)`,
            `translate3d(${(-16 - tx * 16).toFixed(1)}px, ${(20 + ty * 12).toFixed(1)}px, 0px) rotate(${(-4.8 - tx * 3).toFixed(1)}deg) scale(0.91)`,
          ];
          const zMap = [30, 20, 10];
          const opacityMap = [1, 0.94, 0.86];

          const slot = Math.min(rel, 2);

          return (
            <button
              key={item.photoKey + idx}
              type="button"
              onClick={() => (rel === 0 ? cycleNext() : setFrontIdx(idx))}
              aria-label={`View photo: ${item.caption}`}
              style={{
                transform: transformMap[slot],
                zIndex: zMap[slot],
                opacity: opacityMap[slot],
              }}
              className="kgf-polaroid absolute inset-0 w-full h-full text-left cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_28px_60px_-20px_rgba(24,36,75,0.38)]"
            >
              <div className="relative h-[82%] w-full overflow-hidden rounded-[4px] bg-[#18244B]">
                <Image
                  src={record.image}
                  alt={record.alt}
                  fill
                  sizes="(max-width: 768px) 92vw, 460px"
                  className="object-cover object-center"
                  placeholder="blur"
                />
                {item.tag && rel === 0 && (
                  <span className="absolute top-3 left-3 rounded-full bg-[#18244B]/88 backdrop-blur-md px-3 py-1 font-data text-[10px] font-semibold uppercase tracking-wider text-[#D8A63B]">
                    {item.tag}
                  </span>
                )}
              </div>
              <div className="mt-2.5 px-1 flex items-center justify-between gap-2">
                <span className="font-editorial text-base sm:text-lg font-semibold italic text-[#18244B] truncate">
                  {item.caption}
                </span>
                <span className="font-data text-[10px] font-semibold text-[#46516F] shrink-0">
                  0{idx + 1}/0{photos.length}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tactile Stack Controls */}
      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setFrontIdx((i) => (i - 1 + photos.length) % photos.length)}
          aria-label="Previous stacked photo"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#18244B]/20 bg-[#FFFFFF] text-[#18244B] shadow-sm hover:bg-[#18244B] hover:text-[#F6F2EA] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={cycleNext}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#18244B] px-4 py-2 font-ui text-xs font-bold text-[#F6F2EA] hover:bg-[#1F6E66] transition-colors cursor-pointer"
        >
          <Layers className="h-3.5 w-3.5 text-[#D8A63B]" aria-hidden="true" />
          <span>Flip Stack ({frontIdx + 1}/{photos.length})</span>
        </button>

        <button
          type="button"
          onClick={cycleNext}
          aria-label="Next stacked photo"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#18244B]/20 bg-[#FFFFFF] text-[#18244B] shadow-sm hover:bg-[#18244B] hover:text-[#F6F2EA] transition-colors cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

/* ==========================================================================
   4. AWWWARDS EDITORIAL PHOTO SLIDER — Reusable Across Home & Key Pages
   ========================================================================== */
export interface EditorialSlide {
  id: string;
  tag: string;
  title: string;
  description: string;
  photoKey: PexelsSlotKey;
  href?: string;
  ctaLabel?: string;
  meta?: string;
  accentHex?: string;
}

export function EditorialSlider({
  eyebrow,
  heading,
  slides,
  surface = 'light',
  headerRight,
  topEdgeTone,
  bottomEdgeTone,
}: {
  eyebrow: string;
  heading: string;
  slides: EditorialSlide[];
  surface?: 'light' | 'white' | 'dark';
  headerRight?: ReactNode;
  topEdgeTone?: PaperEdgeTone;
  bottomEdgeTone?: PaperEdgeTone;
}) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const current = slides[active] ?? slides[0];
  const record = PEXELS_MANIFEST[current.photoKey];

  useEffect(() => {
    if (paused || count <= 1) return;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActive((i) => (i + 1) % count);
    }, 6200);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  const prev = () => setActive((i) => (i - 1 + count) % count);
  const next = () => setActive((i) => (i + 1) % count);

  const bgCls =
    surface === 'dark'
      ? 'bg-[#101936] text-[#F6F2EA]'
      : surface === 'white'
      ? 'kgf-paper-ivory text-[#18244B]'
      : 'kgf-paper-surface text-[#18244B]';

  const cardBg =
    surface === 'dark'
      ? 'bg-[#18244B] border-[#F6F2EA]/14 text-[#F6F2EA]'
      : 'bg-[#FFFFFF] border-[#DDD6C7] text-[#18244B]';

  return (
    <section className={`relative overflow-hidden py-24 md:py-28 ${bgCls}`}>
      {topEdgeTone && <RoughPaperEdge position="top" tone={topEdgeTone} seed={1} />}
      {bottomEdgeTone && <RoughPaperEdge position="bottom" tone={bottomEdgeTone} seed={2} />}
      {surface !== 'dark' && (
        <BrushWashBackdrop variant={surface === 'white' ? 'gold' : 'warm'} className="opacity-45" />
      )}
      <div className="kgf-container relative z-10 space-y-10">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl min-w-0 space-y-2.5">
            <p
              className={`font-ui text-xs font-extrabold uppercase tracking-[0.16em] ${
                surface === 'dark' ? 'text-[#D8A63B]' : 'text-[#1F6E66]'
              }`}
            >
              {eyebrow}
            </p>
            <h2 className="font-editorial text-[clamp(2rem,4.4vw,3.35rem)] font-bold leading-[1.06] text-balance">
              {heading}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {headerRight}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous slide"
                className={`inline-flex h-12 w-12 items-center justify-center rounded-full border transition-all cursor-pointer ${
                  surface === 'dark'
                    ? 'border-[#F6F2EA]/25 bg-[#18244B] text-[#F6F2EA] hover:border-[#D8A63B] hover:text-[#D8A63B]'
                    : 'border-[#18244B]/20 bg-[#FFFFFF] text-[#18244B] hover:bg-[#18244B] hover:text-[#F6F2EA]'
                }`}
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next slide"
                className={`inline-flex h-12 w-12 items-center justify-center rounded-full transition-all cursor-pointer ${
                  surface === 'dark'
                    ? 'bg-[#D8A63B] text-[#18244B] hover:bg-[#F3C969]'
                    : 'bg-[#18244B] text-[#F6F2EA] hover:bg-[#1F6E66]'
                }`}
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Main Interactive Slide Frame (Auto-Glides + Hover Pauses + Swipeable) */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (dx > 45) prev();
            if (dx < -45) next();
            touchStartX.current = null;
          }}
          className={`rounded-3xl border overflow-hidden shadow-[0_26px_64px_-28px_rgba(24,36,75,0.25)] ${cardBg}`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Photo Half */}
            <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[360px] lg:min-h-[460px] overflow-hidden bg-[#18244B]">
              {record && (
                <Image
                  key={current.id}
                  src={record.image}
                  alt={record.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center kgf-slide-fade"
                  placeholder="blur"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#101936]/55 via-transparent to-transparent pointer-events-none" />
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span
                  style={{ backgroundColor: current.accentHex ?? '#1F6E66' }}
                  className="rounded-full px-3.5 py-1 font-ui text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF] shadow-sm"
                >
                  {current.tag}
                </span>
              </div>
              <div className="absolute bottom-4 right-4 rounded-full bg-[#101936]/82 backdrop-blur-md px-3.5 py-1.5 font-data text-xs font-semibold text-[#F6F2EA]">
                0{active + 1} / 0{count}
              </div>
            </div>

            {/* Content Half */}
            <div className="lg:col-span-5 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-7 min-w-0">
              <div key={current.id} className="space-y-4 kgf-slide-fade">
                {current.meta && (
                  <p
                    className={`font-data text-xs font-semibold uppercase tracking-wider ${
                      surface === 'dark' ? 'text-[#D8A63B]' : 'text-[#1F6E66]'
                    }`}
                  >
                    {current.meta}
                  </p>
                )}
                <h3 className="font-editorial text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.12] text-balance">
                  {current.title}
                </h3>
                <p
                  className={`text-base sm:text-[1.08rem] leading-relaxed ${
                    surface === 'dark' ? 'text-[#F6F2EA]/85' : 'text-[#46516F]'
                  }`}
                >
                  {current.description}
                </p>
              </div>

              <div className="space-y-5 pt-4 border-t border-current/12">
                {current.href && (
                  <div>
                    <Link
                      href={current.href}
                      className={
                        surface === 'dark'
                          ? 'inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#F6F2EA] px-6 py-2.5 font-ui text-sm font-extrabold text-[#18244B] hover:bg-[#D8A63B] transition-colors'
                          : 'kgf-btn-indigo'
                      }
                    >
                      <span>{current.ctaLabel ?? 'Explore More'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}

                {/* Interactive Thumbnail / Title Selector Strip */}
                <div className="flex items-center gap-2">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onMouseEnter={() => setActive(idx)}
                      onClick={() => setActive(idx)}
                      aria-label={`Jump to slide ${idx + 1}: ${s.title}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        idx === active
                          ? surface === 'dark'
                            ? 'w-10 bg-[#D8A63B]'
                            : 'w-10 bg-[#1F6E66]'
                          : surface === 'dark'
                          ? 'w-2.5 bg-[#F6F2EA]/25 hover:bg-[#F6F2EA]/50'
                          : 'w-2.5 bg-[#18244B]/20 hover:bg-[#18244B]/45'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==========================================================================
   5. GSAP ANIMATED STAT COUNTER (Preserves exact formatting + accessible SSR)
   ========================================================================== */
export function AnimatedStatNumber({ figure, className = '' }: { figure: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const match = figure.match(/^([^0-9]*)([0-9][0-9,]*)([\s\S]*)$/);
    if (!match) return;

    const [, prefix, rawNum, suffix] = match;
    const target = parseInt(rawNum.replace(/,/g, ''), 10);
    if (Number.isNaN(target)) return;
    const useCommas = rawNum.includes(',');

    const obj = { val: 0 };
    const ctx = gsap.context(() => {
      gsap.to(obj, {
        val: target,
        duration: 1.35,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
        onUpdate: () => {
          const rounded = Math.round(obj.val);
          const formatted = useCommas ? rounded.toLocaleString('en-US') : String(rounded);
          el.textContent = `${prefix}${formatted}${suffix}`;
        },
        onComplete: () => {
          el.textContent = figure;
        },
      });
    }, el);

    return () => ctx.revert();
  }, [figure]);

  return (
    <p ref={ref} className={className}>
      {figure}
    </p>
  );
}
