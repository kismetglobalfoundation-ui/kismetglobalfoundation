'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Layers, Sparkles, Users } from 'lucide-react';
import { PEXELS_MANIFEST, type PexelsSlotKey } from '@/data/pexels-manifest';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';
import { BrushWashBackdrop, PolaroidPaintBloom } from '@/components/shared/BrushWashBackdrop';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

interface Chapter {
  step: string;
  tag: string;
  title: string;
  body: string;
  photoKey: PexelsSlotKey;
  caption: string;
  icon: typeof Compass;
  tone: IconTone;
}

const CHAPTERS: Chapter[] = [
  {
    step: '01',
    tag: 'THE PROBLEM',
    title: 'Good people face too many walls.',
    body: 'Hard-working people already have the drive. They just lack fair training, fair loans, good clinics, and steady power.',
    photoKey: 'storyBarriers',
    caption: 'Talent ready for a fair start',
    icon: Compass,
    tone: 'terracotta',
  },
  {
    step: '02',
    tag: 'OUR APPROACH',
    title: 'Real help, not quick handouts.',
    body: 'We team up with local schools, clinics, lenders, and solar crews to build help people can count on.',
    photoKey: 'storyMentorship',
    caption: 'Side-by-side training and tools',
    icon: Sparkles,
    tone: 'teal',
  },
  {
    step: '03',
    tag: 'THE RESULT',
    title: 'Families rise—and lift others.',
    body: 'When a graduate gets hired or a shop grows, repaid funds come right back to help the next neighbor.',
    photoKey: 'storyCelebration',
    caption: 'Neighbors celebrating together',
    icon: Users,
    tone: 'gold',
  },
];

/**
 * Interactive 3-Chapter Stacked Pexels Photography Band (Replaces Flat-Vector Cartoons)
 * - Left: 3 interactive story chapters with shining icon medallions
 * - Right: Tactile Ed Sheeran Stacked Polaroid Deck that flips smoothly to match the active chapter
 */
export function StackedJourneyBand() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 62%',
        end: 'bottom 38%',
        onUpdate: (self) => {
          const next = Math.min(CHAPTERS.length - 1, Math.floor(self.progress * CHAPTERS.length));
          setActiveIdx((prev) => (prev === next ? prev : next));
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-we-work"
      aria-labelledby="stacked-journey-heading"
      className="kgf-paper-surface relative py-20 sm:py-28 md:py-32 overflow-hidden"
    >
      <BrushWashBackdrop variant="gold" />
      <div className="kgf-container relative z-10">
        <div className="max-w-3xl space-y-3 mb-12 md:mb-16">
          <span className="kgf-label-strip">HOW IT WORKS</span>
          <h2
            id="stacked-journey-heading"
            className="font-editorial text-[clamp(2rem,4.5vw,3.45rem)] font-bold text-[#18244B] leading-[1.05] text-balance"
          >
            From locked doors to a fair start.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left: Interactive Chapter Selectors with Shining Icons */}
          <div className="lg:col-span-6 space-y-4 min-w-0">
            {CHAPTERS.map((ch, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={ch.step}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isActive}
                  className={`group w-full text-left rounded-3xl border p-6 sm:p-7 transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'bg-[#FFFFFF] border-[#18244B]/20 shadow-[0_22px_50px_-24px_rgba(24,36,75,0.22)] -translate-y-0.5'
                      : 'bg-[#FFFFFF]/55 border-[#DDD6C7] hover:bg-[#FFFFFF] hover:border-[#18244B]/20'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <ShiningIcon icon={ch.icon} tone={ch.tone} size="md" />
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-data text-[11px] font-semibold uppercase tracking-widest text-[#1F6E66]">
                          {ch.step} · {ch.tag}
                        </span>
                        {isActive && (
                          <span className="rounded-full bg-[#E5F0EE] px-2.5 py-0.5 font-data text-[10px] font-semibold text-[#1F6E66]">
                            Viewing
                          </span>
                        )}
                      </div>
                      <h3 className="font-editorial text-2xl sm:text-[1.7rem] font-bold text-[#18244B] leading-snug">
                        {ch.title}
                      </h3>
                      <p className="text-sm sm:text-[0.95rem] text-[#46516F] leading-relaxed">
                        {ch.body}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}

            <div className="pt-2">
              <Link href="/about" className="kgf-btn-indigo">
                <span>About Kismet</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right: Synchronized Interactive Stacked Polaroid Collage (Live Tilt + Scroll Flip) */}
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
              className="relative mx-auto w-full max-w-[520px] pt-4 pb-6"
            >
              <div className="relative aspect-[4/3.4] w-full [perspective:1100px]">
                <PolaroidPaintBloom variant="sweep" className="!-inset-14 sm:!-inset-20 opacity-90" />
                {CHAPTERS.map((ch, idx) => {
                  const record = PEXELS_MANIFEST[ch.photoKey];
                  if (!record) return null;
                  const rel = (idx - activeIdx + CHAPTERS.length) % CHAPTERS.length;

                  const tx = tilt.x;
                  const ty = tilt.y;
                  const poses = [
                    { transform: `translate3d(${(tx * 8).toFixed(1)}px, ${(ty * 6).toFixed(1)}px, 0) rotateX(${(-ty * 4).toFixed(1)}deg) rotateY(${(tx * 5).toFixed(1)}deg) rotate(${(-1.6 + tx * 1.4).toFixed(1)}deg) scale(1)`, zIndex: 30, opacity: 1 },
                    { transform: `translate3d(${(20 + tx * 18).toFixed(1)}px, ${(14 + ty * 12).toFixed(1)}px, 0) rotate(${(4.8 + tx * 3).toFixed(1)}deg) scale(0.94)`, zIndex: 20, opacity: 0.92 },
                    { transform: `translate3d(${(-18 - tx * 16).toFixed(1)}px, ${(22 + ty * 12).toFixed(1)}px, 0) rotate(${(-5.2 - tx * 3).toFixed(1)}deg) scale(0.89)`, zIndex: 10, opacity: 0.84 },
                  ];

                  return (
                    <button
                      key={ch.step}
                      type="button"
                      onClick={() => setActiveIdx(idx === activeIdx ? (idx + 1) % CHAPTERS.length : idx)}
                      aria-label={`View chapter ${ch.step}: ${ch.caption}`}
                      style={poses[rel]}
                      className="kgf-polaroid absolute inset-0 w-full h-full text-left cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    >
                      <div className="relative h-[82%] w-full overflow-hidden rounded-[4px] bg-[#18244B]">
                        <Image
                          src={record.image}
                          alt={record.alt}
                          fill
                          sizes="(max-width: 1024px) 92vw, 500px"
                          className="object-cover object-center"
                          placeholder="blur"
                        />
                        <span className="absolute top-3 left-3 rounded-full bg-[#18244B]/88 backdrop-blur-md px-3 py-1 font-data text-[10.5px] font-semibold uppercase tracking-wider text-[#D8A63B]">
                          Chapter {ch.step} · {ch.tag}
                        </span>
                      </div>
                      <div className="mt-2.5 px-1 flex items-center justify-between gap-2">
                        <span className="font-editorial text-base sm:text-lg font-semibold italic text-[#18244B] truncate">
                          {ch.caption}
                        </span>
                        <Layers className="h-4 w-4 text-[#1F6E66] shrink-0" aria-hidden="true" />
                      </div>
                    </button>
                  );
                })}
              </div>

              <p className="mt-8 text-center font-ui text-xs font-bold uppercase tracking-wider text-[#46516F]">
                Tap any photo or chapter to flip the stack
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
