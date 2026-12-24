import Link from 'next/link';
import { ArrowRight, Sparkles, Users, CheckCircle2 } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { CORE_PILLARS, CROSS_CUTTING_ARMS } from '@/data/programs';
import { VOLUNTEER_CORPS_META, VOLUNTEER_CORPS_TRACKS } from '@/data/volunteer-corps';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';
import { PILLAR_ICONS } from '@/components/shared/PillarIcon';
import {
  ParallaxPhoto,
  StackedPhotoCollage,
} from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';
import { OutreachGallerySection } from '@/components/gallery/OutreachGallerySection';
import { PROGRAMS_GALLERY_MOMENTS } from '@/data/gallery';

export const metadata = buildPageMetadata({
  title: 'Our Programs',
  description:
    'Explore Kismet Global Foundation’s six core pillars—Skills to Work, Capital Access, Healthy Communities, Clean Energy, Food & Nutrition, and Community Relief—plus Kismet Lab and Open Window.',
  path: '/programs',
});

const PILLAR_TONES: IconTone[] = ['teal', 'gold', 'terracotta', 'teal', 'gold', 'terracotta'];

const PROGRAMS_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'prog-hero-1',
    eyebrow: 'WHAT WE DO',
    headline: 'Six simple tracks built for',
    highlight: 'a fair start.',
    subcopy:
      'Real skills, fair funding, good clinics, clean solar power, and school food—all working together.',
    photoKey: 'progHero1',
    primaryCta: { label: 'Apply Free', href: '/apply' },
    secondaryCta: { label: 'Partner With Us', href: '/partner' },
    tabTitle: 'Six Tracks',
  },
  {
    id: 'prog-hero-2',
    eyebrow: 'CAPITAL ACCESS',
    headline: 'Fair funding that helps local shops',
    highlight: 'grow debt-free.',
    subcopy:
      'Half of our capital backs women-led businesses. Every repayment helps the next family start.',
    photoKey: 'progHero2',
    primaryCta: { label: 'Capital Access', href: '/programs/capital-access' },
    secondaryCta: { label: 'Support This Track', href: '/donate' },
    tabTitle: 'Fair Funding',
  },
  {
    id: 'prog-hero-3',
    eyebrow: 'CLEAN POWER & KISMET LAB',
    headline: 'Clean solar power and honest',
    highlight: 'open research.',
    subcopy:
      'We share open evidence on what works and back promising local ideas early.',
    photoKey: 'progHero3',
    primaryCta: { label: 'Kismet Lab', href: '/programs/kismet-lab' },
    secondaryCta: { label: 'Open Window', href: '/programs/open-window' },
    tabTitle: 'Solar & Lab',
  },
];

export default function ProgramsDirectoryPage() {
  return (
    <div className="kgf-paper-surface">
      <div
        data-st-01="parallax"
        data-st-y="90"
        data-st-opacity="0.28"
        data-st-overlay="#101936"
        className="relative z-[1]"
      >
        <FullBleedHeroCarousel variant="page" slides={PROGRAMS_HERO_SLIDES} />
      </div>

      {/* Warm Ed Sheeran Sketchy-Brush Story + Stacked Documentary Collage */}
      <section className="kgf-paper-surface relative z-[2] pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
        <BrushWashBackdrop variant="warm" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6 min-w-0">
              <span className="kgf-label-strip">OUR WORK</span>
              <h2 className="font-editorial text-[clamp(2.25rem,4.8vw,3.95rem)] font-bold text-[#18244B] leading-[1.03] text-balance">
                Six connected pathways to a{' '}
                <em className="italic font-semibold text-[#1F6E66]">fair start.</em>
              </h2>
              <p className="text-lg sm:text-[1.2rem] text-[#46516F] leading-[1.68] max-w-xl">
                One thing alone is rarely enough. Our six tracks work side by side—backed by open
                research and quick grants for good local ideas.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <Link href="/apply" className="kgf-cta-primary !min-h-[50px]">
                  <span>Apply (100% Free)</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/partner" className="kgf-btn-outline !min-h-[50px]">
                  <span>Partner With Us</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <StackedPhotoCollage
                photos={[
                  { photoKey: 'progStack1', tag: 'Pillar 01', caption: 'Hands-on digital & technical cohorts' },
                  { photoKey: 'progStack2', tag: 'Pillar 02', caption: 'Women-led small enterprise backing' },
                  { photoKey: 'progStack3', tag: 'Pillar 03', caption: 'Reliable neighborhood clinic care' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Full Grid of All 6 Pillars on Textured Warm Stone Parchment with Rough Torn Edge */}
      <section className="kgf-paper-warm relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <BrushWashBackdrop variant="gold" className="opacity-50" />

        <div className="kgf-container relative z-10 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#1F6E66]">
              DIRECTORY · SIX CORE PILLARS
            </p>
            <h2 className="font-editorial text-[clamp(2.2rem,4.4vw,3.5rem)] font-bold text-[#18244B] leading-[1.04]">
              Explore every pathway in detail.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {CORE_PILLARS.map((program, idx) => {
              const Icon = PILLAR_ICONS[program.slug] ?? Sparkles;
              return (
                <Link
                  key={program.slug}
                  href={`/programs/${program.slug}`}
                  className="kgf-card-lift kgf-paper-ivory group rounded-3xl border border-[#DDD6C7] overflow-hidden flex flex-col shadow-[0_18px_42px_-24px_rgba(24,36,75,0.22)]"
                >
                  <div className="relative">
                    <DocumentaryFrame photoKey={program.photoKey} aspect="16/10" className="!rounded-none" />
                    <div className="absolute top-4 left-4">
                      <ShiningIcon icon={Icon} tone={PILLAR_TONES[idx % PILLAR_TONES.length]} size="sm" />
                    </div>
                  </div>
                  <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <span
                        style={{ color: program.accentColor }}
                        className="font-data text-xs font-bold uppercase tracking-wider"
                      >
                        Pillar {program.index}
                      </span>
                      <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B] group-hover:text-[#1F6E66] transition-colors">
                        {program.name}
                      </h3>
                      <p className="text-[0.98rem] sm:text-[1.04rem] text-[#46516F] leading-relaxed">
                        {program.summary}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#18244B] group-hover:text-[#1F6E66]">
                      <span>Learn More</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Special Initiatives: Kismet Lab & Open Window on Painted Savanna Teal Wall */}
      <section className="kgf-paint-teal relative overflow-hidden py-24 md:py-32 text-[#F6F2EA]">
        <RoughPaperEdge position="top" tone="warm" seed={2} />
        <RoughPaperEdge position="bottom" tone="parchment" seed={1} />
        <img
          src="/textures/splash-brush-sweep.webp"
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-20 -right-24 w-[440px] sm:w-[620px] h-auto opacity-30 mix-blend-screen rotate-12"
        />

        <div className="kgf-container relative z-10 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p className="font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#F3C969]">
              LEARNING &amp; INNOVATION
            </p>
            <h2 className="kgf-teal-wall-ink font-editorial text-[clamp(2.2rem,4.4vw,3.5rem)] font-bold text-[#F6F2EA] leading-[1.04]">
              Kismet Lab &amp; Open Window
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {CROSS_CUTTING_ARMS.map((arm, idx) => {
              const Icon = PILLAR_ICONS[arm.slug] ?? Sparkles;
              return (
                <Link
                  key={arm.slug}
                  href={`/programs/${arm.slug}`}
                  className="kgf-card-lift kgf-paper-surface group rounded-3xl border border-[#FFFFFF]/85 overflow-hidden flex flex-col shadow-[0_24px_54px_-24px_rgba(16,25,54,0.42)]"
                >
                  <ParallaxPhoto photoKey={arm.photoKey} aspect="16/10" rounded="rounded-none" speed={8} />
                  <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-3.5">
                      <ShiningIcon icon={Icon} tone={idx === 0 ? 'indigo' : 'gold'} size="md" />
                      <h3 className="font-editorial text-3xl sm:text-[2.1rem] font-bold text-[#18244B] group-hover:text-[#1F6E66]">
                        {arm.name}
                      </h3>
                      <p className="text-[1.02rem] sm:text-[1.08rem] text-[#46516F] leading-relaxed">
                        {arm.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#18244B] group-hover:text-[#1F6E66]">
                      <span>Explore {arm.name}</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* People-Powered Delivery: The Kismet Volunteer Corps Card */}
      <section className="kgf-paper-surface relative overflow-hidden pt-20 pb-8 md:pt-24">
        <div className="kgf-container relative z-10">
          <div className="kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_-28px_rgba(24,36,75,0.22)]">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <ShiningIcon icon={Users} tone="teal" size="sm" />
                  <span className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#1F6E66]">
                    {VOLUNTEER_CORPS_META.eyebrow}
                  </span>
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#18244B] leading-tight">
                  {VOLUNTEER_CORPS_META.name}
                </h2>
                <p className="text-base sm:text-[1.08rem] text-[#46516F] leading-relaxed">
                  {VOLUNTEER_CORPS_META.intro}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {VOLUNTEER_CORPS_TRACKS.map((track) => (
                    <span
                      key={track.id}
                      className="rounded-full bg-[#E5F0EE] border border-[#1F6E66]/20 px-3 py-1 font-ui text-xs font-bold text-[#1F6E66]"
                    >
                      {track.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#F6F2EA] border border-[#DDD6C7] p-6 space-y-4">
                <ul className="space-y-3 text-sm text-[#18244B]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#1F6E66] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong>Who it’s for:</strong> {VOLUNTEER_CORPS_META.audience}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#1F6E66] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong>Focus:</strong> {VOLUNTEER_CORPS_META.focus}
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#1F6E66] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong>Commitment:</strong> {VOLUNTEER_CORPS_META.commitment}
                    </span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-2.5 pt-2">
                  <Link href="/join#volunteer-corps" className="kgf-cta-primary !min-h-[44px] !text-xs">
                    <span>{VOLUNTEER_CORPS_META.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link href="/partner#volunteer" className="kgf-btn-outline !min-h-[44px] !text-xs">
                    <span>Partner Desk</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Program Focus Previews Gallery Strip */}
      <OutreachGallerySection
        id="programs-gallery"
        eyebrow="PROGRAM FOCUS PREVIEWS"
        heading="Inside our focus areas."
        subcopy="Illustrative previews across training workshops, local shops, solar power, and community health."
        moments={PROGRAMS_GALLERY_MOMENTS}
        mode="compact"
        surface="paper"
        backdropVariant="gold"
        showViewAllCta
      />
    </div>
  );
}
