'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrolltideEngine } from '@/lib/motion/scrolltide-loop';
import { PEXELS_MANIFEST } from '@/data/pexels-manifest';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const MANIFESTO_WORDS =
  'Talent is everywhere. Fair chances are not. Give people real skills, fair funding, good clinics, and clean power—and they build the rest themselves.'.split(
    ' '
  );

const MARQUEE_ITEMS = [
  'SKILLS TO WORK',
  'CAPITAL ACCESS',
  'HEALTHY COMMUNITIES',
  'CLEAN ENERGY & RESILIENCE',
  'FOOD & NUTRITION',
  'COMMUNITY RELIEF',
  'KISMET LAB',
  'OPEN WINDOW',
];

/**
 * Two26 Scrubbed Manifesto Reveal + Ed Sheeran Parallax Flanking Documentary Frames + Kinetic Ribbon
 */
export function ManifestoReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLParagraphElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>('[data-word]'));
    if (spans.length === 0) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      spans.forEach((s) => {
        s.style.opacity = '1';
      });
      return;
    }

    let prevLitCount = -2;
    const unsub = scrolltideEngine.subscribe(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -120 || rect.top > vh + 120) return;
      const progress = Math.min(1, Math.max(0, (vh * 0.78 - rect.top) / (vh * 0.52)));
      const litCount = Math.floor(progress * spans.length);
      if (litCount === prevLitCount) return;
      prevLitCount = litCount;
      spans.forEach((span, idx) => {
        span.style.opacity = idx <= litCount ? '1' : '0.26';
      });
    });

    const ctx = gsap.context(() => {
      if (leftCardRef.current) {
        gsap.fromTo(
          leftCardRef.current,
          { y: 45, rotate: -6 },
          {
            y: -45,
            rotate: -2,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
      if (rightCardRef.current) {
        gsap.fromTo(
          rightCardRef.current,
          { y: -35, rotate: 6 },
          {
            y: 50,
            rotate: 2,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => {
      unsub();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Our Belief"
      className="kgf-paper-surface relative overflow-hidden border-b border-[#DDD6C7]/70"
    >
      <BrushWashBackdrop variant="teal" />
      {/* Subtle Ed Sheeran Flanking Parallax Polaroids (Wide Desktop only — keeps text 100% crisp) */}
      <div
        ref={leftCardRef}
        aria-hidden="true"
        className="hidden 2xl:block pointer-events-none absolute left-8 top-24 w-44 kgf-polaroid !p-2 opacity-90"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[3px]">
          <Image
            src={PEXELS_MANIFEST.manifestoLeft.image}
            alt=""
            fill
            sizes="180px"
            className="object-cover"
          />
        </div>
      </div>

      <div
        ref={rightCardRef}
        aria-hidden="true"
        className="hidden 2xl:block pointer-events-none absolute right-8 bottom-24 w-44 kgf-polaroid !p-2 opacity-90"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-[3px]">
          <Image
            src={PEXELS_MANIFEST.manifestoRight.image}
            alt=""
            fill
            sizes="180px"
            className="object-cover"
          />
        </div>
      </div>

      <div className="kgf-container py-20 sm:py-28 md:py-36 max-w-5xl text-center relative z-10">
        <span className="kgf-label-strip mb-7">WHY KISMET EXISTS</span>
        <p
          ref={containerRef}
          aria-label={MANIFESTO_WORDS.join(' ')}
          className="font-editorial text-[clamp(1.9rem,4.1vw,3.75rem)] font-semibold leading-[1.18] tracking-[-0.02em] text-[#18244B] text-balance"
        >
          {MANIFESTO_WORDS.map((word, idx) => (
            <span
              key={idx}
              data-word=""
              aria-hidden="true"
              className="inline-block mr-[0.26em] transition-opacity duration-150"
            >
              {word}
            </span>
          ))}
        </p>
      </div>

      {/* Smooth Kinetic Marquee Band */}
      <div
        aria-hidden="true"
        className="overflow-hidden border-y border-[#DDD6C7] bg-[#EFEAE0]/90 py-3.5"
      >
        <div className="kgf-marquee-track flex items-center gap-8">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-8 shrink-0">
              <span className="font-ui text-xs font-extrabold uppercase tracking-[0.18em] text-[#18244B]">
                {item}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#D8A63B]" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
