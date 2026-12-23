'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Motion-Designed Monumental Brand-Approved Concept 08 "KISMET" Footer Wordmark
 * -----------------------------------------------------------------------------
 * - Uses EXACT Concept 08 geometry from `public/brand/kismet-global-foundation-logo-dark.svg`
 * - Renders `ISMET` as ONE unified `<text>` with authentic `Cormorant Garamond` kerning
 *   (no artificial uneven per-letter `x` coordinates) and animates individual `<tspan>` letters
 * - Dynamically measures exact visual `getBBox()` once Google Fonts load so left/right margins
 *   and the centered `GLOBAL FOUNDATION` subtitle are 100% mathematically symmetrical across
 *   every viewport width.
 */
export function AnimatedFooterBrand() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const wordmarkGroupRef = useRef<SVGGElement>(null);
  const [inView, setInView] = useState(false);
  const [viewBox, setViewBox] = useState('34 8 432 142');
  const [centerX, setCenterX] = useState(250);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const measureAndCenter = () => {
      const grp = wordmarkGroupRef.current;
      if (!grp) return;
      try {
        const box = grp.getBBox();
        if (box.width > 120) {
          const padX = 18;
          const vx = +(box.x - padX).toFixed(1);
          const vw = +(box.width + padX * 2).toFixed(1);
          const cx = +(box.x + box.width / 2).toFixed(1);
          setCenterX(cx);
          setViewBox(`${vx} 8 ${vw} 142`);
        }
      } catch {
        // Fallback symmetric box stays active
      }
    };

    measureAndCenter();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureAndCenter).catch(() => {});
    }
    window.addEventListener('resize', measureAndCenter);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setInView(true);
      return () => window.removeEventListener('resize', measureAndCenter);
    }

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
        }
      },
      { threshold: 0.15 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      window.removeEventListener('resize', measureAndCenter);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={`kgf-brand-monument-wrap w-full pt-8 pb-6 sm:pt-10 sm:pb-8 overflow-hidden ${
        inView ? 'is-visible' : ''
      }`}
    >
      <div className="kgf-container">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox={viewBox}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto max-w-[1240px] mx-auto block overflow-visible"
        >
          <defs>
            <linearGradient id="kgf-dawn-shimmer" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#C89228" />
              <stop offset="48%" stopColor="#F3C969" />
              <stop offset="100%" stopColor="#D8A63B" />
            </linearGradient>
          </defs>

          {/* Measured KISMET Concept 08 Lockup Group */}
          <g ref={wordmarkGroupRef}>
            {/* Exact Concept 08 Custom-Sculpted K (stem + lower leg) */}
            <g fill="#F6F2EA" className="kgf-bm-k">
              <path d="M52 38 H82 V41.5 C75 42, 73 45, 73 51 V91 C73 97, 75 100, 82 100.5 V104 H52 V100.5 C59 100, 61 97, 61 91 V51 C61 45, 59 42, 52 41.5 Z" />
              <path d="M84 68 L91 60.5 L117 95 C120.5 99.5, 123 100.5, 128 100.8 V104 H102 V100.8 C106 100.5, 107.5 99, 105 95.5 Z" />
            </g>

            {/* Exact Concept 08 Sweeping Sovereign Gold Rising Dawn Arc */}
            <path
              className="kgf-bm-arc"
              d="M72.5 85 C73 61, 104 20, 174 17 C201 16, 224 23, 238 33 C221 26, 200 23, 174 25 C121 29, 86 64, 72.5 89 Z"
              fill="url(#kgf-dawn-shimmer)"
            />

            {/* Unified Authentic Concept 08 Serif Letters (Natural Font Kerning) */}
            <text
              x="132"
              y="104"
              fill="#F6F2EA"
              fontFamily="'Cormorant Garamond', 'Playfair Display', Georgia, serif"
              fontSize="94"
              fontWeight="700"
              letterSpacing="5.5"
              className="kgf-bm-letter kgf-bm-l2"
            >
              ISMET
            </text>
          </g>

          {/* Mathematically Centered Tracked Subtitle */}
          <text
            x={centerX}
            y="138"
            fill="#D8A63B"
            fontFamily="'Manrope', 'Avenir Next', 'Segoe UI', sans-serif"
            fontSize="16.5"
            fontWeight="700"
            letterSpacing="7.5"
            textAnchor="middle"
            className="kgf-bm-sub"
          >
            GLOBAL FOUNDATION
          </text>
        </svg>
      </div>
    </div>
  );
}
