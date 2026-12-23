'use client';

import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export type ScrollTickPayload = {
  dt: number;
  now: number;
  scrollY: number;
};

type TickSubscriber = (payload: ScrollTickPayload) => void;

/**
 * Unified Lenis + GSAP ScrollTrigger Coordinator
 * ----------------------------------------------
 * Owns ONE synchronized rAF loop across the application:
 * - Drives Lenis smooth scrolling on desktop non-reduced-motion devices
 * - Syncs Lenis directly to GSAP ScrollTrigger.update() for jitter-free pinning,
 *   horizontal scroll, parallax depth, and stacked photo spreads
 * - Broadcasts lightweight scroll telemetry to subscribers (Manifesto sweep, progress bar)
 */
class ScrolltideEngine {
  private lenis: Lenis | null = null;
  private rafId = 0;
  private lastTime = -1;
  private subscribers = new Set<TickSubscriber>();
  private running = false;
  private reducedMotion = false;

  start() {
    if (typeof window === 'undefined' || this.running) return;
    this.running = true;

    gsap.registerPlugin(ScrollTrigger);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = mq.matches;

    if (!this.reducedMotion && window.innerWidth >= 1024) {
      this.lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      this.lenis.on('scroll', () => {
        ScrollTrigger.update();
      });
    }

    const onVisibility = () => {
      if (document.hidden) {
        this.lastTime = -1;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const loop = (now: number) => {
      if (!this.running) return;
      const dt = this.lastTime < 0 ? 0.016 : Math.min(0.1, Math.max(0, (now - this.lastTime) / 1000));
      this.lastTime = now;

      if (this.lenis && !document.hidden) {
        this.lenis.raf(now);
      }

      if (!document.hidden) {
        const scrollY = this.lenis ? this.lenis.scroll : window.scrollY;
        const payload: ScrollTickPayload = { dt, now, scrollY };
        this.subscribers.forEach((fn) => fn(payload));
      }

      this.rafId = window.requestAnimationFrame(loop);
    };

    this.rafId = window.requestAnimationFrame(loop);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      this.stop();
    };
  }

  refresh() {
    if (typeof window === 'undefined') return;
    window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }

  subscribe(fn: TickSubscriber): () => void {
    this.subscribers.add(fn);
    return () => {
      this.subscribers.delete(fn);
    };
  }

  scrollTo(target: string | number | HTMLElement) {
    if (this.lenis) {
      this.lenis.scrollTo(target);
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target });
    } else if (typeof target === 'string') {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'smooth' });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }

  stop() {
    this.running = false;
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.lenis) {
      this.lenis.destroy();
      this.lenis = null;
    }
    this.lastTime = -1;
  }
}

export const scrolltideEngine = new ScrolltideEngine();
