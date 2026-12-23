'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowLeft } from 'lucide-react';
import { BrandMark } from '@/components/layout/BrandMark';
import { SITE_CONFIG } from '@/data/site-config';

const DIGIT_4 = [
  '10001',
  '10001',
  '10001',
  '11111',
  '00001',
  '00001',
  '00001',
];

const DIGIT_0 = [
  '01110',
  '10001',
  '10011',
  '10101',
  '11001',
  '10001',
  '01110',
];

const PATTERN_404 = DIGIT_4.map((row, r) => `${row}00${DIGIT_0[r]}00${DIGIT_4[r]}`);

/**
 * Renalytica-Inspired Interactive Dot-Matrix Canvas 404 Stage
 * Harmonized strictly to KGF Midnight Indigo + Terracotta/Sovereign Gold radial palette
 */
export function Matrix404Stage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [clock, setClock] = useState('00:00:00.000');

  useEffect(() => {
    const prevTitle = document.title;
    const prevOverflow = document.body.style.overflow;
    document.title = '404 — Page Not Found | Kismet Global Foundation';
    document.body.style.overflow = 'hidden';

    const interval = window.setInterval(() => {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      const ss = String(now.getSeconds()).padStart(2, '0');
      const ms = String(now.getMilliseconds()).padStart(3, '0');
      setClock(`${hh}:${mm}:${ss}.${ms}`);
    }, 67);
    return () => {
      window.clearInterval(interval);
      document.title = prevTitle;
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let pointer = { x: -9999, y: -9999 };
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(300, canvas.clientWidth);
      const h = Math.max(220, canvas.clientHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      pointer = { x: -9999, y: -9999 };
    };

    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    window.addEventListener('resize', resize);

    const render = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cols = 31;
      const rows = 13;
      const cellX = w / (cols + 1);
      const cellY = h / (rows + 1);

      const patW = PATTERN_404[0].length;
      const patH = PATTERN_404.length;
      const startCol = Math.floor((cols - patW) / 2);
      const startRow = Math.floor((rows - patH) / 2);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let bx = (c + 1) * cellX;
          let by = (r + 1) * cellY;

          const pr = r - startRow;
          const pc = c - startCol;
          const isLit =
            pr >= 0 && pr < patH && pc >= 0 && pc < patW && PATTERN_404[pr][pc] === '1';

          if (!reduced) {
            const dx = bx - pointer.x;
            const dy = by - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 110 && dist > 0.1) {
              const push = (1 - dist / 110) * 18;
              bx += (dx / dist) * push;
              by += (dy / dist) * push;
            }
          }

          if (isLit) {
            const pulse = reduced ? 1 : 0.85 + 0.2 * Math.sin(t * 2.5 + c * 0.4 + r * 0.6);
            const radius = Math.min(cellX, cellY) * 0.34 * pulse;
            ctx.beginPath();
            ctx.arc(bx, by, radius, 0, Math.PI * 2);
            ctx.fillStyle = (c + r) % 5 === 0 ? '#D8A63B' : '#F6F2EA';
            ctx.shadowColor = 'rgba(216, 166, 59, 0.55)';
            ctx.shadowBlur = 12;
            ctx.fill();
            ctx.shadowBlur = 0;
          } else {
            ctx.beginPath();
            ctx.arc(bx, by, 2.2, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(246, 242, 234, 0.18)';
            ctx.fill();
          }
        }
      }

      if (!reduced) {
        t += 0.025;
        raf = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[120] flex min-h-screen flex-col justify-between overflow-y-auto text-[#F6F2EA]"
      style={{
        background:
          'radial-gradient(circle at 50% 42%, #C85A17 0%, #6E2813 28%, #18244B 64%, #0B1124 100%)',
      }}
    >
      {/* Top Telemetry Bar (non-landmark div so root layout keeps single banner landmark) */}
      <div className="kgf-container flex items-center justify-between py-6 border-b border-[#F6F2EA]/16">
        <Link href="/" aria-label="Kismet Global Foundation Home">
          <BrandMark variant="wordmark" surface="dark" />
        </Link>
        <div className="inline-flex items-center gap-2 rounded-full border border-[#F6F2EA]/20 bg-[#101936]/75 px-3.5 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#D8A63B] animate-pulse" aria-hidden="true" />
          <span className="font-data text-[11px] font-semibold tracking-wider text-[#F6F2EA]">
            KGF // 404_PAGE_NOT_FOUND
          </span>
        </div>
      </div>

      {/* Central Interactive Matrix Stage */}
      <section aria-labelledby="not-found-heading" className="kgf-container flex-1 flex flex-col items-center justify-center py-8 text-center space-y-6">
        <h1 id="not-found-heading" className="sr-only">
          404 — Page Not Found
        </h1>
        <div className="w-full max-w-3xl flex items-center justify-center sm:justify-between font-data text-[11px] uppercase tracking-[0.16em] text-[#F6F2EA]/72">
          <span className="hidden sm:inline">HTTP // 404_NIL</span>
          <span>KISMET GLOBAL FOUNDATION</span>
          <span className="hidden sm:inline tabular-nums">SYNC // {clock}</span>
        </div>

        <div className="w-full max-w-3xl h-[clamp(220px,40vh,380px)] rounded-2xl border border-[#F6F2EA]/14 bg-[#0B1124]/30 backdrop-blur-[2px] overflow-hidden">
          <canvas
            ref={canvasRef}
            aria-label="404 Not Found interactive matrix display"
            className="h-full w-full block cursor-crosshair"
          />
        </div>

        <div className="space-y-5 max-w-lg">
          <p className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F6F2EA]">
            The page you are looking for doesn&apos;t exist or has moved.
          </p>

          <div>
            <Link
              href="/"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#F6F2EA] px-8 py-3 font-ui text-base font-extrabold text-[#18244B] shadow-xl hover:bg-[#D8A63B] hover:-translate-y-0.5 transition-all"
            >
              <span>Go to Home</span>
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 pt-2 font-data text-xs text-[#F6F2EA]/80">
            <Link href="/programs" className="hover:text-[#D8A63B] transition-colors">
              Explore Programs →
            </Link>
            <span className="opacity-35">//</span>
            <button
              type="button"
              onClick={() => window.history.back()}
              className="inline-flex items-center gap-1 hover:text-[#D8A63B] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Return to Previous Page</span>
            </button>
            <span className="opacity-35">//</span>
            <Link href="/contact" className="hover:text-[#D8A63B] transition-colors">
              Contact Desk
            </Link>
          </div>
        </div>
      </section>

      {/* Compact Footer Bar */}
      <div className="kgf-container flex flex-col sm:flex-row items-center justify-between gap-3 py-5 border-t border-[#F6F2EA]/14 text-xs text-[#F6F2EA]/68">
        <p>© {new Date().getFullYear()} {SITE_CONFIG.officialName} · Lagos, Nigeria</p>
        <div className="flex flex-wrap items-center gap-4">
          <Link href="/about" className="hover:text-[#D8A63B]">About</Link>
          <Link href="/donate" className="hover:text-[#D8A63B]">Donate</Link>
          <Link href="/news" className="hover:text-[#D8A63B]">News</Link>
          <Link href="/careers" className="hover:text-[#D8A63B]">Careers</Link>
          <Link href="/faq" className="hover:text-[#D8A63B]">FAQ</Link>
        </div>
      </div>
    </div>
  );
}
