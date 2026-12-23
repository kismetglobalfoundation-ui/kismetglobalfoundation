'use client';

import Link from 'next/link';
import { ArrowRight, Users, Coins, HeartHandshake, Globe2, ShieldCheck } from 'lucide-react';
import { IMPACT_HIGHLIGHTS } from '@/data/homepage';
import { ScrollReveal } from '@/components/motion/ScrollReveal';
import { AnimatedStatNumber } from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';

const STAT_META = [
  { icon: Users, tone: 'glass' as IconTone, paintClass: 'kgf-paint-teal' },
  { icon: Coins, tone: 'indigo' as IconTone, paintClass: 'kgf-paint-gold' },
  { icon: HeartHandshake, tone: 'gold' as IconTone, paintClass: '' },
  { icon: Globe2, tone: 'teal' as IconTone, paintClass: 'kgf-paper-surface' },
];

/**
 * Ed Sheeran Huge Bold Hand-Painted Watercolor Color-Blocked Impact Panels
 */
export function ImpactBar() {
  return (
    <section id="impact" aria-labelledby="impact-heading" className="w-full overflow-hidden">
      <h2 id="impact-heading" className="sr-only">
        Our Year-One Commitments
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {IMPACT_HIGHLIGHTS.map((stat, i) => {
          const meta = STAT_META[i] ?? STAT_META[0];
          return (
            <div
              key={stat.id}
              style={{ backgroundColor: stat.bgHex, color: stat.textHex }}
              className={`group relative px-6 py-14 sm:px-8 xl:px-10 sm:py-20 flex flex-col justify-between gap-6 overflow-hidden min-w-0 ${meta.paintClass}`}
            >
              <ScrollReveal delayMs={i * 75} className="relative z-10 space-y-4 min-w-0">
                <div className="flex items-center justify-between gap-3">
                  <ShiningIcon icon={meta.icon} tone={meta.tone} size="md" />
                  <span className="font-data text-xs font-semibold uppercase tracking-widest opacity-70">
                    0{i + 1}
                  </span>
                </div>

                <AnimatedStatNumber
                  figure={stat.figure}
                  className="font-ui text-[clamp(2.3rem,3.4vw,3.7rem)] font-extrabold tracking-tight tabular-nums leading-[0.96] whitespace-nowrap pt-1"
                />

                <div>
                  <span
                    style={{ backgroundColor: stat.stripBg, color: stat.stripText }}
                    className="inline-block px-3.5 py-1.5 font-ui text-xs font-extrabold uppercase tracking-[0.13em]"
                  >
                    {stat.label}
                  </span>
                </div>

                <p className="text-[0.98rem] sm:text-[1.04rem] leading-relaxed opacity-95 max-w-xs pt-1 font-medium">
                  {stat.detail}
                </p>
              </ScrollReveal>
            </div>
          );
        })}
      </div>

      <div className="bg-[#18244B] text-[#F6F2EA]/92 py-4 px-5 flex flex-col sm:flex-row items-center justify-center gap-3 text-center text-sm">
        <span className="inline-flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />
          <span>
            We are in our founding year. Our first full audit publishes openly at the end of Year One.
          </span>
        </span>
        <Link
          href="/impact"
          className="inline-flex items-center gap-1 font-ui font-bold text-[#D8A63B] hover:underline shrink-0"
        >
          <span>See full impact plan</span>
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
