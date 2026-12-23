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
  const docHeightRef = useRef<number>(1);
  const isFirstMountRef = useRef<boolean>(true);

  useEffect(() => {
    const updateDocHeight = () => {
      docHeightRef.current = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };
    updateDocHeight();

    const ro =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(updateDocHeight) : null;
    ro?.observe(document.documentElement);
    window.addEventListener('resize', updateDocHeight, { passive: true });

    const cleanup = scrolltideEngine.start();
    const unsub = scrolltideEngine.subscribe(({ scrollY }) => {
      const bar = barRef.current;
      if (!bar) return;
      const ratio = Math.min(1, Math.max(0, scrollY / docHeightRef.current));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    });

    return () => {
      unsub();
      cleanup?.();
      ro?.disconnect();
      window.removeEventListener('resize', updateDocHeight);
    };
  }, []);

  // Smooth GSAP Page-Enter (subsequent route switches only — never blocks initial LCP) & Section Reveals
  useEffect(() => {
    if (typeof window === 'undefined') return;
    docHeightRef.current = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );

    const isInitial = isFirstMountRef.current;
    isFirstMountRef.current = false;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const mainEl = document.getElementById('main-content');
    if (!mainEl) return;

    const ctx = gsap.context(() => {
      if (!isInitial) {
        gsap.fromTo(
          mainEl,
          { opacity: 0.78, y: 10 },
          { opacity: 1, y: 0, duration: 0.48, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }

      // Batch geometry reads BEFORE GSAP mutations to avoid forced reflows
      const sections = Array.from(mainEl.querySelectorAll<HTMLElement>('section')).slice(1);
      const vhThreshold = window.innerHeight * 0.92;
      const toAnimate = sections.filter((sec) => {
        if (sec.dataset.noReveal === 'true') return false;
        return sec.getBoundingClientRect().top >= vhThreshold;
      });

      toAnimate.forEach((sec) => {
        gsap.fromTo(
          sec,
          { opacity: 0.08, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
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
      docHeightRef.current = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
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
