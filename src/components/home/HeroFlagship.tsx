'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  ShieldCheck,
  Sparkles,
  Globe2,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/site-config';
import { PEXELS_MANIFEST, type PexelsSlotKey } from '@/data/pexels-manifest';
import { useCurrency } from '@/components/layout/CurrencyProvider';
import { ShiningIcon } from '@/components/shared/ShiningIcon';
import { BrushWashBackdrop, PolaroidPaintBloom } from '@/components/shared/BrushWashBackdrop';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeroSlide {
  id: string;
  photoKey: PexelsSlotKey;
  strip: string;
  caption: string;
  pillarHref: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'enterprise',
    photoKey: 'homePol1',
    strip: 'SKILLS, ENTERPRISE & DIGNITY',
    caption: 'Backing neighborhood trade & practical craft',
    pillarHref: '/programs/skills-to-work',
  },
  {
    id: 'digital',
    photoKey: 'homePol2',
    strip: 'SKILLS TO WORK',
    caption: 'Hands-on training linked to real jobs',
    pillarHref: '/programs/skills-to-work',
  },
  {
    id: 'nutrition',
    photoKey: 'homePol3',
    strip: 'FOOD & NUTRITION',
    caption: 'Stronger smallholder harvests & local markets',
    pillarHref: '/programs/food-nutrition',
  },
  {
    id: 'health',
    photoKey: 'heroSlide4',
    strip: 'HEALTHY COMMUNITIES',
    caption: 'Stronger neighborhood primary clinics close to home',
    pillarHref: '/programs/healthy-communities',
  },
];

/**
 * 10X Ed Sheeran Warm Paper Flagship Hero + Interactive Parallax Stacked Polaroid Slider
 * - Clean eyebrow: strictly "FORTUNE, MADE FAIR." (zero geographic eyebrow clutter)
 * - Masked 3-line kinetic editorial serif display entry
 * - Real Pexels stacked Polaroid deck slider with GSAP multi-plane parallax & swipe controls
 * - Zero vector cartoon illustrations
 */
export function HeroFlagship() {
  const { currency } = useCurrency();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const count = HERO_SLIDES.length;
  const current = HERO_SLIDES[active];

  const prev = () => setActive((i) => (i - 1 + count) % count);
  const next = () => setActive((i) => (i + 1) % count);

  // Auto-advance hero photo slider gently when not hovered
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

  // GSAP ScrollTrigger Parallax depth on the stacked Polaroid stage
  useEffect(() => {
    const section = sectionRef.current;
    const stack = stackRef.current;
    if (!section || !stack) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.to(stack, {
        y: 44,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story-intro"
      className="kgf-paper-surface relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-28 md:pt-24 md:pb-32"
    >
      {/* Ed Sheeran Sketchy Paint-Brush Watercolor Wash Backdrop */}
      <BrushWashBackdrop variant="warm" />

      <div className="kgf-container relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Clean Eyebrow + Kinetic Serif H1 + Shining CTAs */}
          <div className="lg:col-span-6 xl:col-span-7 min-w-0 space-y-6">
            <div>
              <span className="kgf-label-strip shadow-sm">FORTUNE, MADE FAIR.</span>
            </div>

            <h2 className="font-editorial text-[clamp(2.25rem,min(5.2vw,8.2svh),4.85rem)] font-bold leading-[1.01] tracking-[-0.03em] text-[#18244B] text-balance">
              <span className="kgf-kinetic-mask">
                <span className="kgf-kinetic-line">Where you were born</span>
              </span>
              <span className="kgf-kinetic-mask">
                <span className="kgf-kinetic-line kgf-kinetic-line--2">should never decide</span>
              </span>
              <span className="kgf-kinetic-mask">
                <span className="kgf-kinetic-line kgf-kinetic-line--3">
                  what you can{' '}
                  <em className="italic font-semibold text-[#1F6E66]">become.</em>
                </span>
              </span>
            </h2>

            {/* Crisp architectural Terracotta & Gold accent bar */}
            <div className="flex items-center gap-2 pt-0.5" aria-hidden="true">
              <span className="h-1.5 w-20 rounded-full bg-[#C85A17]" />
              <span className="h-1.5 w-7 rounded-full bg-[#D8A63B]" />
              <span className="h-1.5 w-2.5 rounded-full bg-[#1F6E66]" />
            </div>

            <p className="max-w-xl text-base sm:text-lg md:text-xl leading-relaxed text-[#46516F]">
              {SITE_CONFIG.mission}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href={`/donate?currency=${currency}`}
                className="kgf-cta-primary !min-h-[54px] !px-6 sm:!px-7"
              >
                <span>Support a Fair Start</span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link href="/programs" className="kgf-btn-outline !min-h-[54px] !px-6">
                <span>Explore Programs</span>
              </Link>
              <a
                href={SITE_CONFIG.calcomUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-3 py-1.5 font-ui text-sm font-extrabold text-[#1F6E66] hover:bg-[#E5F0EE]/70 transition-colors"
              >
                <ShiningIcon icon={Calendar} tone="teal" size="sm" />
                <span>Book a Briefing</span>
              </a>
            </div>

            {/* Shining Icon Trust Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-[#DDD6C7]/90">
              <div className="group flex items-center gap-3 rounded-2xl bg-[#FFFFFF]/80 border border-[#DDD6C7]/75 px-3.5 py-2.5">
                <ShiningIcon icon={Compass} tone="indigo" size="sm" />
                <div className="min-w-0">
                  <p className="font-ui text-xs font-extrabold text-[#18244B] leading-tight">6 Simple Tracks</p>
                  <p className="text-[11px] text-[#46516F] truncate">Skills, Funding, Health &amp; Solar</p>
                </div>
              </div>
              <div className="group flex items-center gap-3 rounded-2xl bg-[#FFFFFF]/80 border border-[#DDD6C7]/75 px-3.5 py-2.5">
                <ShiningIcon icon={ShieldCheck} tone="teal" size="sm" />
                <div className="min-w-0">
                  <p className="font-ui text-xs font-extrabold text-[#18244B] leading-tight">Always Free</p>
                  <p className="text-[11px] text-[#46516F] truncate">Zero fees to apply</p>
                </div>
              </div>
              <div className="group flex items-center gap-3 rounded-2xl bg-[#FFFFFF]/80 border border-[#DDD6C7]/75 px-3.5 py-2.5">
                <ShiningIcon icon={Globe2} tone="gold" size="sm" />
                <div className="min-w-0">
                  <p className="font-ui text-xs font-extrabold text-[#18244B] leading-tight">Locally Led</p>
                  <p className="text-[11px] text-[#46516F] truncate">60%+ Global South Board</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Parallax Stacked Polaroid Slider (Real Pexels Photos) */}
          <div className="lg:col-span-6 xl:col-span-5 min-w-0">
            <div
              ref={stackRef}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => {
                setPaused(false);
                setTilt({ x: 0, y: 0 });
              }}
              onPointerMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
                const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
                setTilt({ x: nx, y: ny });
              }}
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
              className="relative mx-auto w-full max-w-[500px] pt-3 pb-4 will-change-transform"
            >
              {/* Stacked Polaroid Photo Deck Meshed Directly Into Earthy Watercolor Spray-Paint Bloom */}
              <div className="relative aspect-[4/3.45] w-full [perspective:1100px]">
                <PolaroidPaintBloom variant="burst" className="!-inset-14 sm:!-inset-20 opacity-95" />
                {HERO_SLIDES.map((slide, idx) => {
                  const record = PEXELS_MANIFEST[slide.photoKey];
                  if (!record) return null;
                  const rel = (idx - active + count) % count;

                  const tx = tilt.x;
                  const ty = tilt.y;
                  const slotStyles = [
                    {
                      transform: `translate3d(${(tx * 8).toFixed(1)}px, ${(ty * 6).toFixed(1)}px, 0px) rotateX(${(-ty * 4.5).toFixed(1)}deg) rotateY(${(tx * 5.5).toFixed(1)}deg) rotate(${(1.4 + tx * 1.4).toFixed(1)}deg) scale(1)`,
                      zIndex: 30,
                      opacity: 1,
                    },
                    {
                      transform: `translate3d(${(16 + tx * 18).toFixed(1)}px, ${(12 + ty * 12).toFixed(1)}px, 0px) rotate(${(5.2 + tx * 3).toFixed(1)}deg) scale(0.95)`,
                      zIndex: 20,
                      opacity: 0.92,
                    },
                    {
                      transform: `translate3d(${(-14 - tx * 16).toFixed(1)}px, ${(18 + ty * 14).toFixed(1)}px, 0px) rotate(${(-4.5 - tx * 3).toFixed(1)}deg) scale(0.91)`,
                      zIndex: 10,
                      opacity: 0.82,
                    },
                    {
                      transform: `translate3d(${(6 + tx * 10).toFixed(1)}px, ${(24 + ty * 10).toFixed(1)}px, 0px) rotate(-1.5deg) scale(0.87)`,
                      zIndex: 5,
                      opacity: 0.55,
                    },
                  ];

                  const st = slotStyles[Math.min(rel, 3)];

                  return (
                    <div
                      key={slide.id}
                      onClick={() => (rel === 0 ? next() : setActive(idx))}
                      role="button"
                      tabIndex={rel === 0 ? 0 : -1}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          next();
                        }
                      }}
                      aria-label={`Hero slide ${idx + 1}: ${slide.caption}`}
                      style={st}
                      className="kgf-polaroid absolute inset-0 w-full h-full cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      <div className="relative h-[80%] w-full overflow-hidden rounded-[4px] bg-[#18244B]">
                        <Image
                          src={record.image}
                          alt={record.alt}
                          fill
                          loading="lazy"
                          sizes="(max-width: 768px) 92vw, 480px"
                          className="object-cover object-center"
                          placeholder="blur"
                        />
                        {rel === 0 && (
                          <div className="absolute top-3 right-3 rounded-full bg-[#101936]/82 backdrop-blur-md px-3 py-1 font-data text-[10px] font-semibold text-[#F6F2EA]">
                            0{active + 1} / 0{count}
                          </div>
                        )}
                      </div>
                      <div className="mt-2.5 px-1 flex items-center justify-between gap-2">
                        <span className="font-editorial text-base sm:text-lg font-semibold italic text-[#18244B] truncate">
                          {slide.caption}
                        </span>
                        <Sparkles className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Dynamic Ed Sheeran Sovereign Gold Label Strip */}
              <div className="relative z-40 -mt-3 sm:-ml-4 inline-block -rotate-1">
                <Link
                  href={current.pillarHref}
                  className="kgf-label-strip kgf-label-strip--gold shadow-lg hover:bg-[#18244B] hover:text-[#F6F2EA] transition-colors"
                >
                  {current.strip} →
                </Link>
              </div>

              {/* Clean Hero Slider Controls */}
              <div className="relative z-40 mt-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-1">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onMouseEnter={() => setActive(idx)}
                      onClick={() => setActive(idx)}
                      aria-label={`Show hero photo ${idx + 1}: ${s.strip}`}
                      className="inline-flex min-h-[36px] items-center justify-center px-1 cursor-pointer"
                    >
                      <span
                        className={`block h-2.5 rounded-full transition-all duration-300 ${
                          idx === active
                            ? 'w-10 bg-[#18244B]'
                            : 'w-2.5 bg-[#18244B]/25 hover:bg-[#18244B]/55'
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous hero photo"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#18244B]/20 bg-[#FFFFFF] text-[#18244B] shadow-sm hover:bg-[#18244B] hover:text-[#F6F2EA] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next hero photo"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#18244B] text-[#F6F2EA] shadow-sm hover:bg-[#1F6E66] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organic Curved Seam into the Color-Blocked Impact Bar */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 68"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 sm:h-14 w-full"
      >
        <path
          d="M0,44 C240,10 520,66 820,30 C1080,4 1280,44 1440,18 L1440,68 L0,68 Z"
          fill="#1F6E66"
        />
      </svg>
    </section>
  );
}
