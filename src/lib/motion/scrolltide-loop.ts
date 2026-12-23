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
 * Unified Lenis + GSAP ScrollTrigger Coordinator (Idle-Zero Battery Friendly)
 * ---------------------------------------------------------------------------
 * - Desktop (>= 1024px, non-reduced-motion): drives Lenis smooth scrolling and
 *   only broadcasts to subscribers when `scrollY` actually changes (zero layout
 *   reads or DOM mutations while idle).
 * - Mobile / Tablet (< 1024px) or Reduced Motion: uses a passive `scroll` listener
 *   coalesced into a single rAF per scroll event (0% CPU when not scrolling).
 */
class ScrolltideEngine {
  private lenis: Lenis | null = null;
  private rafId = 0;
  private passiveRafId = 0;
  private lastTime = -1;
  private lastBroadcastY = -1;
  private subscribers = new Set<TickSubscriber>();
  private running = false;
  private reducedMotion = false;
  private removeListeners: (() => void) | null = null;

  private broadcast(scrollY: number, now: number, force = false) {
    if (!force && Math.abs(scrollY - this.lastBroadcastY) < 0.25) return;
    const dt =
      this.lastTime < 0 ? 0.016 : Math.min(0.1, Math.max(0, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.lastBroadcastY = scrollY;
    const payload: ScrollTickPayload = { dt, now, scrollY };
    this.subscribers.forEach((fn) => fn(payload));
  }

  start() {
    if (typeof window === 'undefined' || this.running) return;
    this.running = true;

    gsap.registerPlugin(ScrollTrigger);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    this.reducedMotion = mq.matches;

    const useLenis = !this.reducedMotion && window.innerWidth >= 1024;

    if (useLenis) {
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

    const schedulePassiveBroadcast = (force = false) => {
      if (this.passiveRafId) return;
      this.passiveRafId = window.requestAnimationFrame((now) => {
        this.passiveRafId = 0;
        if (!this.running || document.hidden) return;
        const scrollY = this.lenis ? this.lenis.scroll : window.scrollY;
        this.broadcast(scrollY, now, force);
      });
    };

    const onScroll = () => schedulePassiveBroadcast(false);
    const onResize = () => schedulePassiveBroadcast(true);

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize, { passive: true });

    if (useLenis) {
      const loop = (now: number) => {
        if (!this.running) return;
        if (this.lenis && !document.hidden) {
          this.lenis.raf(now);
          this.broadcast(this.lenis.scroll, now, false);
        }
        this.rafId = window.requestAnimationFrame(loop);
      };
      this.rafId = window.requestAnimationFrame(loop);
      schedulePassiveBroadcast(true);
    } else {
      window.addEventListener('scroll', onScroll, { passive: true });
      schedulePassiveBroadcast(true);
    }

    this.removeListeners = () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };

    return () => {
      this.stop();
    };
  }

  refresh() {
    if (typeof window === 'undefined') return;
    window.requestAnimationFrame((now) => {
      ScrollTrigger.refresh();
      const scrollY = this.lenis ? this.lenis.scroll : window.scrollY;
      this.broadcast(scrollY, now, true);
    });
  }

  subscribe(fn: TickSubscriber): () => void {
    this.subscribers.add(fn);
    if (typeof window !== 'undefined') {
      const scrollY = this.lenis ? this.lenis.scroll : window.scrollY;
      fn({ dt: 0.016, now: performance.now(), scrollY });
    }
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
    if (this.removeListeners) {
      this.removeListeners();
      this.removeListeners = null;
    }
    if (this.rafId) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    if (this.passiveRafId) {
      window.cancelAnimationFrame(this.passiveRafId);
      this.passiveRafId = 0;
    }
    if (this.lenis) {
      this.lenis.destroy();
      this.lenis = null;
    }
    this.lastTime = -1;
    this.lastBroadcastY = -1;
  }
}

export const scrolltideEngine = new ScrolltideEngine();
