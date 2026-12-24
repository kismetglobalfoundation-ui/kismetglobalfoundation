import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ShieldCheck,
  Users,
  Coins,
  HeartHandshake,
  Globe2,
  CheckCircle2,
  Calendar,
  MapPin,
  Package,
} from 'lucide-react';
import dec23IndoorTeamImg from '@/assets/media/field/dec23-indoor-team-supplies.jpg';
import { buildPageMetadata } from '@/lib/seo';
import { IMPACT_HIGHLIGHTS, CAPITAL_STACK_LAYERS } from '@/data/homepage';
import {
  VERIFIED_DASHBOARD_METRICS,
  VERIFIED_OUTREACH_RECORDS,
  UN_SDG_INSTITUTIONAL_COPY,
  UN_SDG_ALIGNMENTS,
} from '@/data/impact';
import {
  AnimatedStatNumber,
  EditorialSlider,
  ParallaxPhoto,
  type EditorialSlide,
} from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Impact Dashboard & UN SDG Alignment',
  description:
    'Kismet Global Foundation’s live Impact Dashboard: verified December 23 Lekki orphanage outreach records, Year-One targets, Capital Stack architecture, and UN Sustainable Development Goals alignment.',
  path: '/impact',
});

const ALLOCATION_SHARES = [
  { label: 'Core Program Pillars (6 Frontline Tracks)', share: 60, color: '#1F6E66' },
  { label: 'Core Endowment (Long-Term Operations Bedrock)', share: 25, color: '#18244B' },
  { label: 'Kismet Lab & Open Window (Capped <= 15%)', share: 15, color: '#D8A63B' },
];

const STAT_META = [
  { icon: Users, tone: 'glass' as IconTone, paintClass: 'kgf-paint-teal' },
  { icon: Coins, tone: 'indigo' as IconTone, paintClass: 'kgf-paint-gold' },
  { icon: HeartHandshake, tone: 'gold' as IconTone, paintClass: '' },
  { icon: Globe2, tone: 'teal' as IconTone, paintClass: 'kgf-paper-surface' },
];

const IMPACT_SLIDES: EditorialSlide[] = [
  {
    id: 'impact-skills',
    tag: 'Skills & Jobs · SDG 4 & 8',
    meta: 'Year-One Track · Apprenticeships',
    title: 'Training linked directly to real employer placements.',
    description:
      'Every skills cohort is co-designed with vetted Nigerian training centers and hiring partners so graduates step straight into reliable income.',
    photoKey: 'impactSlide1',
    href: '/programs/skills-to-work',
    ctaLabel: 'See Skills to Work',
    accentHex: '#1F6E66',
  },
  {
    id: 'impact-women',
    tag: 'Women-Led Capital · SDG 1 & 5',
    meta: '50%+ Allocation Commitment',
    title: 'Lowering borrowing costs for small neighborhood businesses.',
    description:
      'First-loss guarantees help local microfinance partners lend at fair terms—recycling every repayment to back the next small business owner.',
    photoKey: 'impactSlide2',
    href: '/programs/capital-access',
    ctaLabel: 'See Capital Access',
    accentHex: '#C85A17',
  },
  {
    id: 'impact-solar',
    tag: 'Clean Energy & Clinics · SDG 3, 7 & 13',
    meta: 'Resilience Corridors',
    title: 'Solar cold-chains & clean power for clinics and farms.',
    description:
      'Clean solar systems keep neighborhood vaccines chilled, extend workshop hours, and protect rural harvests from spoiling before market day.',
    photoKey: 'impactSlide3',
    href: '/programs/clean-energy-resilience',
    ctaLabel: 'See Clean Energy',
    accentHex: '#18244B',
  },
];

const IMPACT_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'imp-hero-1',
    eyebrow: 'IMPACT DASHBOARD',
    headline: 'Verified outreach today. Open',
    highlight: 'audits every year.',
    subcopy:
      'We keep verified charity outreach strictly separate from our Year-One founding targets—and align every pillar with the UN Sustainable Development Goals.',
    photoKey: 'impactHero1',
    primaryCta: { label: 'Verified Outreach Ledger', href: '#verified-outreach' },
    secondaryCta: { label: 'UN SDG Alignment', href: '#sdg-alignment' },
    tabTitle: 'Live Ledger',
  },
  {
    id: 'imp-hero-2',
    eyebrow: '50%+ FOR WOMEN · SDG 5',
    headline: 'Funding that comes back to help',
    highlight: 'the next family.',
    subcopy:
      'At least half of our business guarantees back women-owned shops—recycling every repayment.',
    photoKey: 'impactHero2',
    primaryCta: { label: 'Capital Access', href: '/programs/capital-access' },
    secondaryCta: { label: 'Partner With Us', href: '/partner' },
    tabTitle: 'Women-Led',
  },
  {
    id: 'imp-hero-3',
    eyebrow: '133,000+ REACH TARGET',
    headline: 'Tracking real jobs, clinics,',
    highlight: 'and clean power.',
    subcopy:
      'Kismet Lab documents what works and what falls short so communities and partners see the full picture.',
    photoKey: 'impactHero3',
    primaryCta: { label: 'Kismet Lab', href: '/programs/kismet-lab' },
    secondaryCta: { label: 'Blog & Essays', href: '/blog' },
    tabTitle: 'Open Evidence',
  },
];

export default function ImpactPage() {
  const inauguralRecord = VERIFIED_OUTREACH_RECORDS[0];

  return (
    <div className="kgf-paper-surface">
      <FullBleedHeroCarousel variant="page" slides={IMPACT_HERO_SLIDES} />

      {/* Split Parallax Impact Context */}
      <section className="kgf-paper-surface relative pt-16 pb-16 md:pt-24 md:pb-20 overflow-hidden">
        <BrushWashBackdrop variant="teal" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5 min-w-0">
              <span className="kgf-label-strip">OPEN ACCOUNTABILITY</span>
              <h2 className="font-editorial text-[clamp(2.2rem,4.6vw,3.85rem)] font-bold text-[#18244B] leading-[1.03] text-balance">
                Honest records from our very first outreach.
              </h2>
              <p className="text-lg sm:text-[1.18rem] text-[#46516F] leading-[1.68]">
                This dashboard tracks Kismet Global Foundation’s verified community activity first,
                then displays our Year-One founding targets and UN Sustainable Development Goals
                alignment clearly below—so supporters never have to guess what is already done and
                what we are working toward.
              </p>
            </div>
            <div className="lg:col-span-6 min-w-0">
              <ParallaxPhoto
                photoKey="impactParallax"
                caption="Measuring real household & enterprise outcomes openly"
                aspect="16/10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* TIER 1: VERIFIED RECORDED OUTREACH DASHBOARD */}
      <section
        id="verified-outreach"
        className="kgf-paper-warm relative scroll-mt-24 py-20 md:py-24 overflow-hidden border-t border-[#DDD6C7]"
      >
        <BrushWashBackdrop variant="warm" className="opacity-60" />
        <div className="kgf-container relative z-10 space-y-10">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E5F0EE] border border-[#1F6E66]/25 px-3.5 py-1 font-data text-[11px] font-semibold uppercase tracking-[0.15em] text-[#1F6E66]">
              <span className="h-2 w-2 rounded-full bg-[#1F6E66]" aria-hidden="true" />
              <span>Tier 1 · Verified Recorded Outreach (Live Ledger)</span>
            </div>
            <h2 className="font-editorial text-[clamp(2.1rem,4.2vw,3.4rem)] font-bold text-[#18244B] leading-[1.05]">
              Inaugural Charity Outreach — Lekki, Lagos
            </h2>
            <p className="text-base sm:text-[1.1rem] text-[#46516F] leading-relaxed">
              Logged directly from Founder Obinna Ezeala’s December 23, 2026 charity visit. Every
              future outreach and funded pilot will be added to this public ledger with verified
              dates, locations, and itemized records.
            </p>
          </div>

          {/* 4 Verified Counters */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_DASHBOARD_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="kgf-paper-ivory rounded-2xl border border-[#DDD6C7] p-6 space-y-2 shadow-[0_14px_34px_-24px_rgba(24,36,75,0.2)]"
              >
                <p className="font-data text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1F6E66]">
                  {metric.label}
                </p>
                <p className="font-ui text-3xl font-extrabold text-[#18244B] tabular-nums">
                  {metric.figure}
                </p>
                <p className="text-sm text-[#46516F] leading-relaxed">{metric.detail}</p>
              </div>
            ))}
          </div>

          {/* Verified Record Detail Card + Photo Slot 3 (4:3 Landscape, object-left framing) */}
          <div className="kgf-paper-ivory rounded-3xl border border-[#DDD6C7] overflow-hidden shadow-[0_22px_54px_-28px_rgba(24,36,75,0.26)]">
            <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-6 bg-[#18244B] flex flex-col">
                <figure className="relative flex-1 flex flex-col">
                  <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden">
                    <Image
                      src={dec23IndoorTeamImg}
                      alt="Founder Obinna Ezeala, Kismet Global Foundation team, orphanage staff representative, and a seated orphanage resident on the left gathered with donated bags of rice, cartons of Indomie noodles, and vegetable oil at Sri Sathya Sai Global Council Orphanage in Lekki, Lagos"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-left"
                      placeholder="blur"
                    />
                  </div>
                  <figcaption className="bg-[#101936] px-5 py-3.5 text-xs font-ui font-medium text-[#F6F2EA]/88 border-t border-[#F6F2EA]/12">
                    Lekki, Lagos · Sri Sathya Sai Global Council Orphanage · Verified Dec 23 food
                    &amp; essentials delivery with orphanage staff and resident
                  </figcaption>
                </figure>
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-5">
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

                  <div className="space-y-2">
                    <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B] leading-snug">
                      {inauguralRecord.hostInstitution}
                    </h3>
                    <p className="text-xs font-data text-[#46516F] leading-relaxed">
                      {inauguralRecord.address}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-3.5 text-sm border-y border-[#DDD6C7] py-4">
                    <div>
                      <dt className="font-data text-[11px] font-semibold uppercase tracking-wider text-[#9A6C13]">
                        Outreach Lead
                      </dt>
                      <dd className="font-ui font-bold text-[#18244B] mt-0.5">
                        {inauguralRecord.lead}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-data text-[11px] font-semibold uppercase tracking-wider text-[#9A6C13]">
                        People Reached
                      </dt>
                      <dd className="text-[#46516F] mt-0.5">{inauguralRecord.peopleReached}</dd>
                    </div>
                  </dl>

                  <div className="space-y-2.5">
                    <p className="inline-flex items-center gap-1.5 font-data text-[11px] font-semibold uppercase tracking-wider text-[#1F6E66]">
                      <Package className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Verified Supplies Delivered</span>
                    </p>
                    <ul className="space-y-2">
                      {inauguralRecord.suppliesDelivered.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm sm:text-[0.98rem] text-[#18244B] font-medium"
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
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#DDD6C7]">
                  <div className="flex flex-wrap gap-1.5">
                    {inauguralRecord.alignedSdgs.map((sdg) => (
                      <span
                        key={sdg}
                        className="rounded-full bg-[#E5F0EE] border border-[#1F6E66]/20 px-2.5 py-1 font-data text-[10.5px] font-semibold text-[#1F6E66]"
                      >
                        {sdg}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={inauguralRecord.newsHref}
                    className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#18244B] hover:text-[#1F6E66] transition-colors"
                  >
                    <span>Read full Dec 23 outreach report</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TIER 2: FOUNDING GOALS & YEAR-ONE TARGETS */}
      <div
        id="founding-targets"
        className="bg-[#101936] text-[#F6F2EA] py-6 px-5 border-t border-[#F6F2EA]/12"
      >
        <div className="kgf-container flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#D8A63B]">
            Tier 2 · Founding Goals &amp; Year-One Targets
          </p>
          <p className="text-sm text-[#F6F2EA]/80">
            Planning targets for Year One — kept completely separate from the verified Dec 23 record
            above.
          </p>
        </div>
      </div>

      {/* Hand-Painted Watercolor Metrics */}
      <section className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 overflow-hidden">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        {IMPACT_HIGHLIGHTS.map((stat, idx) => {
          const meta = STAT_META[idx] ?? STAT_META[0];
          return (
            <div
              key={stat.id}
              style={{ backgroundColor: stat.bgHex, color: stat.textHex }}
              className={`group px-6 py-16 sm:px-7 xl:px-9 flex flex-col justify-between gap-6 overflow-hidden min-w-0 ${meta.paintClass}`}
            >
              <div className="space-y-4">
                <ShiningIcon icon={meta.icon} tone={meta.tone} size="md" />
                <AnimatedStatNumber
                  figure={stat.figure}
                  className="font-ui text-[clamp(2.15rem,3vw,3.3rem)] font-extrabold tabular-nums leading-[1] whitespace-nowrap"
                />
                <span
                  style={{ backgroundColor: stat.stripBg, color: stat.stripText }}
                  className="inline-block px-3 py-1 font-ui text-[11px] font-extrabold uppercase tracking-wider"
                >
                  {stat.label}
                </span>
              </div>
              <p className="text-[0.98rem] sm:text-base leading-relaxed opacity-92">{stat.detail}</p>
            </div>
          );
        })}
      </section>

      {/* Interactive Impact Spotlight Slider */}
      <EditorialSlider
        eyebrow="Where Funding Goes"
        heading="How Year-One resources reach real households."
        slides={IMPACT_SLIDES}
        surface="dark"
        bottomEdgeTone="parchment"
      />

      {/* TIER 3: UN SUSTAINABLE DEVELOPMENT GOALS (SDGs) ALIGNMENT MATRIX */}
      <section
        id="sdg-alignment"
        className="kgf-paper-surface relative scroll-mt-24 overflow-hidden pt-20 pb-8 md:pt-28"
      >
        <BrushWashBackdrop variant="teal" className="opacity-55" />
        <div className="kgf-container relative z-10 space-y-12">
          <div className="max-w-3xl space-y-4">
            <span className="kgf-label-strip">{UN_SDG_INSTITUTIONAL_COPY.eyebrow}</span>
            <h2 className="font-editorial text-[clamp(2.15rem,4.4vw,3.55rem)] font-bold text-[#18244B] leading-[1.04] text-balance">
              {UN_SDG_INSTITUTIONAL_COPY.heading}
            </h2>
            <p className="text-base sm:text-[1.14rem] text-[#46516F] leading-[1.72]">
              {UN_SDG_INSTITUTIONAL_COPY.lead}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {UN_SDG_ALIGNMENTS.map((row) => (
              <div
                key={row.trackIndex}
                className="kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-6 sm:p-8 flex flex-col justify-between gap-5 shadow-[0_16px_40px_-26px_rgba(24,36,75,0.2)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6C13]">
                      Track {row.trackIndex}
                    </span>
                    {row.slug && (
                      <Link
                        href={`/programs/${row.slug}`}
                        className="inline-flex items-center gap-1 font-ui text-xs font-extrabold text-[#1F6E66] hover:underline"
                      >
                        <span>Explore Track</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-[1.8rem] font-bold text-[#18244B]">
                    {row.trackName}
                  </h3>
                  <p className="text-[0.98rem] text-[#46516F] leading-relaxed">
                    {row.focusSummary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-3 border-t border-[#DDD6C7]/80">
                  {row.sdgs.map((sdg) => (
                    <span
                      key={`${row.trackIndex}-${sdg.code}`}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F0EE] border border-[#1F6E66]/20 px-3 py-1 text-xs"
                    >
                      <span className="font-data font-bold text-[#18244B]">{sdg.code}</span>
                      <span className="font-ui font-semibold text-[#1F6E66]">{sdg.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="kgf-paper-surface relative overflow-hidden py-16 md:py-24">
        <BrushWashBackdrop variant="warm" className="opacity-65" />
        <div className="kgf-container relative z-10 space-y-16">
          {/* Verified 100% Allocation Breakdown */}
          <div className="kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-7 sm:p-12 shadow-[0_18px_46px_-26px_rgba(24,36,75,0.2)] space-y-8">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#1F6E66]">
                Target Fund Architecture (100% Accounted For)
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#18244B]">
                How Founding Funds Are Structured to Last
              </h2>
            </div>

            <div
              role="img"
              aria-label="Target allocation: 60% Core Program Pillars, 25% Core Endowment, 15% Kismet Lab and Open Window"
              className="flex h-9 w-full overflow-hidden rounded-full bg-[#EFEAE0]"
            >
              {ALLOCATION_SHARES.map((seg) => (
                <div
                  key={seg.label}
                  style={{ width: `${seg.share}%`, backgroundColor: seg.color }}
                  className="h-full transition-all"
                />
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {ALLOCATION_SHARES.map((seg) => (
                <div key={seg.label} className="rounded-2xl bg-[#F6F2EA] border border-[#DDD6C7]/75 p-5 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full" style={{ backgroundColor: seg.color }} aria-hidden="true" />
                    <span className="font-ui text-2xl font-extrabold text-[#18244B] tabular-nums">
                      {seg.share}%
                    </span>
                  </div>
                  <p className="font-ui text-[0.95rem] font-bold text-[#18244B]">{seg.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Capital Stack Summary */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {CAPITAL_STACK_LAYERS.map((layer) => (
              <div
                key={layer.id}
                className="kgf-card-lift kgf-paper-ivory rounded-3xl p-7 sm:p-9 space-y-3.5 border border-[#DDD6C7]"
              >
                <span
                  style={{ backgroundColor: layer.colorHex }}
                  className="inline-block rounded-full px-3.5 py-1 font-ui text-xs font-extrabold uppercase text-[#FFFFFF]"
                >
                  {layer.index} · {layer.shareBadge}
                </span>
                <h3 className="font-editorial text-3xl font-bold text-[#18244B]">{layer.name}</h3>
                <p className="text-[0.98rem] sm:text-[1.04rem] text-[#46516F] leading-relaxed">
                  {layer.plainEnglish}
                </p>
              </div>
            ))}
          </div>

          <div className="group rounded-3xl bg-[#18244B] p-8 sm:p-11 text-[#F6F2EA] flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-[0_24px_56px_-26px_rgba(16,25,54,0.48)]">
            <div className="flex items-start gap-4 max-w-2xl">
              <ShiningIcon icon={ShieldCheck} tone="gold" size="md" />
              <div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold">
                  Every annual audit will publish openly—wins and misses alike.
                </h2>
                <p className="text-base text-[#F6F2EA]/85 mt-1.5 leading-relaxed">
                  Explore our governance policies, Board charter, and ethical giving standards anytime.
                </p>
              </div>
            </div>
            <Link href="/about#compliance-vault" className="kgf-cta-primary shrink-0">
              <span>Open Governance Vault</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
