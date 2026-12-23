'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrolltideEngine } from '@/lib/motion/scrolltide-loop';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function ScrolltideProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanup = scrolltideEngine.start();
    const unsub = scrolltideEngine.subscribe(({ scrollY }) => {
      const bar = barRef.current;
      if (!bar) return;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollY / docH));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    });

    return () => {
      unsub();
      cleanup?.();
    };
  }, []);

  // Smooth GSAP Page-Enter & Scroll-Driven Section Reveal Transitions on every route
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mainEl = document.getElementById('main-content');
    if (!mainEl) return;

    const ctx = gsap.context(() => {
      // Smooth page reveal entry
      gsap.fromTo(
        mainEl,
        { opacity: 0.72, y: 12 },
        { opacity: 1, y: 0, duration: 0.58, ease: 'power3.out', clearProps: 'transform,opacity' }
      );

      // Gentle smooth reveal for below-the-fold sections
      const sections = Array.from(mainEl.querySelectorAll<HTMLElement>('section')).slice(1);
      sections.forEach((sec) => {
        if (sec.dataset.noReveal === 'true') return;
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.92) return;

        gsap.fromTo(
          sec,
          { opacity: 0.08, y: 34 },
          {
            opacity: 1,
            y: 0,
            duration: 0.78,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: sec,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    }, mainEl);

    const timer = window.setTimeout(() => {
      scrolltideEngine.refresh();
    }, 260);

    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [pathname]);

  return (
    <>
      {/* Subtle Reading Progress Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-[75] h-[3px] bg-transparent"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-gradient-to-r from-[#1F6E66] via-[#D8A63B] to-[#C85A17]"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
      {children}
    </>
  );
}
