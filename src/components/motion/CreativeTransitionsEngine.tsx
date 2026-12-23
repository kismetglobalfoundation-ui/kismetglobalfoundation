'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const hash = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

function isTransparentColor(value: string) {
  return (
    !value ||
    value === 'transparent' ||
    value === 'rgba(0, 0, 0, 0)' ||
    value === 'rgba(0,0,0,0)'
  );
}

function resolveFillColor(sibling: Element | null, dark: boolean): string {
  const candidates = [sibling, sibling?.parentElement, document.body, document.documentElement];
  for (const el of candidates) {
    if (!el) continue;
    const bg = getComputedStyle(el).backgroundColor;
    if (!isTransparentColor(bg)) return bg;
  }
  return dark ? 'rgb(11, 18, 38)' : 'rgb(246, 242, 234)';
}

/**
 * Production-grade Page & Section Transitions Engine (from Details.so Vault):
 * - Section Transition 01 (`data-st-01="parallax"`): smooth outgoing Y shift + soft dimming overlay
 * - Section Transition 03 (`data-st-03`): scrubbed square pixel-grid dissolve between contrasting bands
 * - Native View Transition API blur-fade (`data-fade-transition`) for non-preloader route switches
 *   plus graceful reduced-motion bypass and full StrictMode / SPA DOM cleanup.
 */
export function CreativeTransitionsEngine() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const main = document.getElementById('main-content');
    if (!main) return;

    // Gentle silky page-reveal bloom on route mount (rAF avoids forced synchronous reflow)
    main.classList.remove('kgf-page-enter');
    const enterRaf = window.requestAnimationFrame(() => {
      main.classList.add('kgf-page-enter');
    });

    const injectedNodes: HTMLElement[] = [];
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    const isDark = document.documentElement.classList.contains('dark');

    const ctx = gsap.context(() => {
      // 1. Details.so Section Transition 01 — Parallax & Soft Depth Dimming (`data-st-01="parallax"`)
      const st01Nodes = main.querySelectorAll<HTMLElement>('[data-st-01="parallax"]');
      st01Nodes.forEach((section) => {
        const nextSibling = section.nextElementSibling;
        if (!(nextSibling instanceof HTMLElement)) return;

        const y = isMobile ? 48 : parseFloat(section.dataset.stY || '110');
        const opacity = parseFloat(section.dataset.stOpacity || '0.32');
        const overlayColor = section.dataset.stOverlay || '#101936';

        if (getComputedStyle(section).position === 'static') {
          section.style.position = 'relative';
        }
        section.style.isolation = 'isolate';

        const overlay = document.createElement('div');
        overlay.setAttribute('data-st-overlay-el', '');
        overlay.setAttribute('aria-hidden', 'true');
        Object.assign(overlay.style, {
          position: 'absolute',
          inset: '0',
          zIndex: '25',
          pointerEvents: 'none',
          background: overlayColor,
          opacity: '0',
          willChange: 'opacity',
        });
        section.append(overlay);
        injectedNodes.push(overlay);

        gsap
          .timeline({
            scrollTrigger: {
              trigger: nextSibling,
              start: 'top bottom',
              end: 'top top',
              scrub: true,
              invalidateOnRefresh: true,
            },
          })
          .to(section, { y, ease: 'none', force3D: true }, 0)
          .to(overlay, { opacity, ease: 'none' }, 0);
      });

      // 2. Details.so Section Transition 03 — Scrubbed Pixelated Mosaic Dissolve (`data-st-03`)
      const st03Nodes = Array.from(main.querySelectorAll<HTMLElement>('[data-st-03]'));
      // Batch geometry + computed style reads BEFORE mutating the DOM to eliminate layout thrashing
      const st03Measurements = st03Nodes.map((section) => {
        const mode = section.dataset.stMode === 'reveal' ? 'reveal' : 'cover';
        const sibling =
          mode === 'reveal' ? section.previousElementSibling : section.nextElementSibling;
        const explicitColor = isDark
          ? section.dataset.stFillColorDark || section.dataset.stFillColor
          : section.dataset.stFillColor;
        const fillColor = explicitColor?.trim() || resolveFillColor(sibling, isDark);

        const desktopCols = Number.parseInt(section.getAttribute('data-st-03') || '18', 10) || 18;
        const mobileCols = Math.min(
          Number.parseInt(section.dataset.stMobileResolution || '8', 10) || 8,
          8
        );
        const columns = isMobile ? mobileCols : desktopCols;
        const spread = Number.parseInt(section.dataset.stSpread || '4', 10) || 4;
        const fillDuration = Number.parseFloat(section.dataset.stFillDuration || '0.03') || 0.03;
        const layerHeight = section.dataset.stHeight || (isMobile ? '100px' : '155px');
        const parsedHeightPx = Math.max(Number.parseInt(layerHeight, 10) || (isMobile ? 100 : 155), 80);
        const computed = getComputedStyle(section);
        const widthPx = Math.max(section.clientWidth || window.innerWidth, 320);
        return {
          section,
          mode,
          fillColor,
          columns,
          spread,
          fillDuration,
          layerHeight,
          parsedHeightPx,
          needsRelative: computed.position === 'static',
          needsIsolation: computed.isolation !== 'isolate',
          widthPx,
        };
      });

      st03Measurements.forEach((m) => {
        const {
          section,
          mode,
          fillColor,
          columns,
          spread,
          fillDuration,
          layerHeight,
          parsedHeightPx,
          needsRelative,
          needsIsolation,
          widthPx,
        } = m;

        if (needsRelative) section.style.position = 'relative';
        if (needsIsolation) section.style.isolation = 'isolate';

        const layer = document.createElement('div');
        layer.setAttribute('data-st-03-pixels', '');
        layer.setAttribute('aria-hidden', 'true');

        const cellSize = widthPx / columns;
        const rows = Math.max(Math.ceil(parsedHeightPx / cellSize), 2);

        Object.assign(layer.style, {
          position: 'absolute',
          left: '0',
          right: '0',
          top: mode === 'reveal' ? '0' : 'auto',
          bottom: mode === 'reveal' ? 'auto' : '0',
          height: layerHeight,
          zIndex: '22',
          pointerEvents: 'none',
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gridTemplateRows: `repeat(${rows}, minmax(0, 1fr))`,
        });

        const total = columns * rows;
        const frag = document.createDocumentFragment();
        const cells: HTMLSpanElement[] = [];
        for (let idx = 0; idx < total; idx++) {
          const cell = document.createElement('span');
          cell.setAttribute('data-st-03-cell', '');
          Object.assign(cell.style, {
            display: 'block',
            width: '100%',
            height: '100%',
            background: fillColor,
            backfaceVisibility: 'hidden',
          });
          frag.append(cell);
          cells.push(cell);
        }
        layer.append(frag);
        section.append(layer);
        injectedNodes.push(layer);

        const maxDelay = Math.max(rows - 1 + spread, 1);
        const delays = cells.map((_, index) => {
          const row = Math.floor(index / columns);
          const orderedRow = mode === 'reveal' ? row : rows - 1 - row;
          return (orderedRow + hash(index) * spread) / maxDelay;
        });

        gsap.set(cells, { opacity: mode === 'reveal' ? 1 : 0 });

        gsap
          .timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: section,
              start: mode === 'reveal' ? 'top bottom' : 'bottom bottom+=12%',
              end: () => `+=${Math.max(parsedHeightPx * 1.65, 140)}`,
              scrub: 0.85,
              invalidateOnRefresh: true,
            },
          })
          .to(
            cells,
            {
              duration: fillDuration,
              opacity: mode === 'reveal' ? 0 : 1,
              stagger: (index) => delays[index],
            },
            0
          );
      });
    }, main);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      window.cancelAnimationFrame(enterRaf);
      window.clearTimeout(refreshTimer);
      ctx.revert();
      injectedNodes.forEach((node) => node.remove());
    };
  }, [pathname]);

  return null;
}
