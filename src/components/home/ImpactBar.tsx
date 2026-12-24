'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Users,
  Coins,
  HeartHandshake,
  Globe2,
  ShieldCheck,
  CheckCircle2,
  MapPin,
  Calendar,
} from 'lucide-react';
import dec23GroupOutsideImg from '@/assets/media/field/dec23-group-outside.jpg';
import { IMPACT_HIGHLIGHTS } from '@/data/homepage';
import {
  VERIFIED_DASHBOARD_METRICS,
  VERIFIED_OUTREACH_RECORDS,
  UN_SDG_HIGHLIGHT_PILLS,
} from '@/data/impact';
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
 * Two-Tier Impact Dashboard on Homepage:
 * - Tier 1: Verified Recorded Outreach (Live Ledger starting with Dec 23, 2026 Lekki Orphanage visit)
 * - Tier 2: Founding Goals & Year-One Targets (Strictly separated from verified records)
 * - Tier 3: UN Sustainable Development Goals (SDGs) Alignment Strip
 */
export function ImpactBar() {
  const inauguralRecord = VERIFIED_OUTREACH_RECORDS[0];

  return (
    <section id="impact" aria-labelledby="impact-heading" className="w-full overflow-hidden">
      {/* TIER 1: VERIFIED RECORDED OUTREACH SPOTLIGHT */}
      <div className="kgf-paper-surface py-16 sm:py-20 border-y border-[#DDD6C7]">
        <div className="kgf-container space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="max-w-3xl space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#E5F0EE] border border-[#1F6E66]/25 px-3.5 py-1 font-data text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F6E66]">
                <span className="h-2 w-2 rounded-full bg-[#1F6E66]" aria-hidden="true" />
                <span>Verified Impact Dashboard · Live Ledger</span>
              </div>
              <h2
                id="impact-heading"
                className="font-editorial text-[clamp(2.1rem,4.3vw,3.45rem)] font-bold text-[#18244B] leading-[1.04] text-balance"
              >
                Verified outreach today. Clear Year-One targets ahead.
              </h2>
              <p className="text-base sm:text-[1.08rem] text-[#46516F] leading-relaxed">
                We separate verified community work from founding targets. Below is our first
                recorded charity outreach, followed by our Year-One goals aligned with the UN
                Sustainable Development Goals for Africa and the Global South.
              </p>
            </div>
            <Link
              href="/impact"
              className="kgf-btn-indigo shrink-0 self-start lg:self-end !min-h-[46px]"
            >
              <span>Open Impact Dashboard</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Verified Outreach Feature Card with Photo Slot 1 (Used Strictly Once Site-Wide) */}
          <div className="kgf-paper-ivory rounded-3xl border border-[#DDD6C7] overflow-hidden shadow-[0_20px_50px_-28px_rgba(24,36,75,0.22)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#18244B] px-3 py-1 font-data font-semibold text-[#D8A63B]">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{inauguralRecord.dateLabel}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-ui font-bold text-[#1F6E66]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{inauguralRecord.cityState}</span>
                    </span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B] leading-tight">
                    {inauguralRecord.hostInstitution}
                  </h3>

                  <p className="text-[0.98rem] text-[#46516F] leading-relaxed">
                    {inauguralRecord.summary}
                  </p>

                  {/* 4 Verified Mini Counters */}
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    {VERIFIED_DASHBOARD_METRICS.map((metric) => (
                      <div
                        key={metric.id}
                        className="rounded-2xl bg-[#F6F2EA] border border-[#DDD6C7]/85 p-3.5 space-y-1"
                      >
                        <p className="font-ui text-lg sm:text-xl font-extrabold text-[#18244B] tabular-nums leading-tight">
                          {metric.figure}
                        </p>
                        <p className="font-data text-[10.5px] font-semibold uppercase tracking-wider text-[#1F6E66]">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-2 pt-1">
                    {inauguralRecord.suppliesDelivered.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[#18244B] font-medium"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#1F6E66] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#DDD6C7]">
                  <div className="flex flex-wrap gap-1.5">
                    {inauguralRecord.alignedSdgs.map((sdg) => (
                      <span
                        key={sdg}
                        className="rounded-full bg-[#E5F0EE] px-2.5 py-1 font-data text-[10.5px] font-semibold text-[#1F6E66]"
                      >
                        {sdg.split(':')[0]}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={inauguralRecord.newsHref}
                    className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#18244B] hover:text-[#1F6E66] transition-colors"
                  >
                    <span>Read Dec 23 Report</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              {/* Documentary Photo Slot 1 — Exclusive to Homepage #impact */}
              <div className="lg:col-span-6 bg-[#18244B] flex flex-col justify-between">
                <figure className="relative h-full min-h-[280px] sm:min-h-[360px] w-full flex flex-col">
                  <div className="relative flex-1 aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={dec23GroupOutsideImg}
                      alt="Founder Obinna Ezeala, Kismet Global Foundation outreach team, and orphanage residents standing together beneath the Sri Sathya Sai Global Council National Headquarters and Orphanage banner in Lekki, Lagos on December 23, 2026"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center"
                      placeholder="blur"
                    />
                  </div>
                  <figcaption className="bg-[#101936] px-5 py-3.5 text-xs font-ui font-medium text-[#F6F2EA]/88 border-t border-[#F6F2EA]/12">
                    Lekki, Lagos · Sri Sathya Sai Global Council Orphanage · Dec 23, 2026 Inaugural
                    Charity Outreach
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TIER 2: FOUNDING GOALS & YEAR-ONE TARGETS (CLEARLY LABELED) */}
      <div className="bg-[#101936] text-[#F6F2EA] py-3.5 px-5 border-b border-[#F6F2EA]/12">
        <div className="kgf-container flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-data font-semibold uppercase tracking-[0.16em] text-[#D8A63B]">
            Founding Goals &amp; Year-One Targets
          </span>
          <span className="text-[#F6F2EA]/80">
            Long-term targets kept strictly separate from verified recorded outreach above.
          </span>
        </div>
      </div>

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

      {/* TIER 3: UN SDG ALIGNMENT STRIP */}
      <div className="bg-[#18244B] text-[#F6F2EA]/92 py-5 px-5 border-t border-[#F6F2EA]/12">
        <div className="kgf-container flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5 text-sm">
            <ShieldCheck className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />
            <span className="font-ui font-bold text-[#F6F2EA]">
              Aligned with UN Sustainable Development Goals:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {UN_SDG_HIGHLIGHT_PILLS.map((pill) => (
                <span
                  key={pill.code}
                  className="rounded-full border border-[#F6F2EA]/20 bg-[#101936] px-2.5 py-0.5 font-data text-[11px] font-semibold text-[#D8A63B]"
                  title={`${pill.code}: ${pill.label}`}
                >
                  {pill.code}
                </span>
              ))}
            </div>
          </div>
          <Link
            href="/impact#sdg-alignment"
            className="inline-flex items-center gap-1.5 font-ui text-sm font-bold text-[#D8A63B] hover:underline shrink-0"
          >
            <span>Explore UN SDG alignment</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
