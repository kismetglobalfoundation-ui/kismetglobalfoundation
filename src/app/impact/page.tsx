import Link from 'next/link';
import { ArrowRight, ShieldCheck, Users, Coins, HeartHandshake, Globe2 } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { IMPACT_HIGHLIGHTS, CAPITAL_STACK_LAYERS } from '@/data/homepage';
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
  title: 'Annual Impact & Transparency',
  description:
    'Kismet Global Foundation’s Year-One impact commitments, Capital Stack allocation model, and open external audit standards.',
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
    tag: 'Skills & Jobs',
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
    tag: 'Women-Led Capital',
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
    tag: 'Clean Energy & Clinics',
    meta: 'Rural Resilience Corridors',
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
    eyebrow: 'OUR IMPACT',
    headline: 'Plain goals today. Honest',
    highlight: 'audits every year.',
    subcopy:
      'We never mix up goals with results. Here is exactly where every naira and dollar goes.',
    photoKey: 'impactHero1',
    primaryCta: { label: 'Support Year One', href: '/donate' },
    secondaryCta: { label: 'Public Records', href: '/about#compliance-vault' },
    tabTitle: 'Open Proof',
  },
  {
    id: 'imp-hero-2',
    eyebrow: '50%+ FOR WOMEN',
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
    eyebrow: '133,000+ PEOPLE GOAL',
    headline: 'Tracking real jobs, clinics,',
    highlight: 'and clean power.',
    subcopy:
      'Kismet Lab shares what works and what falls short—in plain everyday English.',
    photoKey: 'impactHero3',
    primaryCta: { label: 'Kismet Lab', href: '/programs/kismet-lab' },
    secondaryCta: { label: 'Field Blog', href: '/blog' },
    tabTitle: 'Real Results',
  },
];

export default function ImpactPage() {
  return (
    <div className="kgf-paper-surface">
      <FullBleedHeroCarousel variant="page" slides={IMPACT_HERO_SLIDES} />

      {/* Split Parallax Impact Context */}
      <section className="kgf-paper-surface relative pt-16 pb-20 md:pt-24 md:pb-24 overflow-hidden">
        <BrushWashBackdrop variant="teal" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5 min-w-0">
              <span className="kgf-label-strip">OPEN ACCOUNTABILITY</span>
              <h2 className="font-editorial text-[clamp(2.2rem,4.6vw,3.85rem)] font-bold text-[#18244B] leading-[1.03] text-balance">
                Clear goals now. Open audits every year.
              </h2>
              <p className="text-lg sm:text-[1.18rem] text-[#46516F] leading-[1.68]">
                We are in our founding year, so we keep our Year-One goals separate from audited
                results—and show how every fund is split upfront.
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

      {/* Ed Sheeran Hand-Painted Watercolor Metrics with Rough Torn Top Edge */}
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

      <section className="kgf-paper-surface relative overflow-hidden py-20 md:py-28">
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
