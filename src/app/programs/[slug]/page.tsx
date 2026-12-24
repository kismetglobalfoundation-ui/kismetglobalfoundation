import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, RefreshCw, Sparkles } from 'lucide-react';
import { PROGRAMS, getProgramBySlug, type ProgramSlug } from '@/data/programs';
import { buildPageMetadata } from '@/lib/seo';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';
import { PILLAR_ICONS } from '@/components/shared/PillarIcon';
import { ShiningIcon } from '@/components/shared/ShiningIcon';
import { BrushWashBackdrop, PolaroidPaintBloom } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export function generateStaticParams() {
  return PROGRAMS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) return {};
  return buildPageMetadata({
    title: program.name,
    description: program.summary,
    path: `/programs/${program.slug}`,
  });
}

function getProgramWallTheme(slug: ProgramSlug) {
  switch (slug) {
    case 'capital-access':
    case 'food-nutrition':
    case 'open-window':
      return {
        wallClass: 'kgf-paint-gold text-[#18244B]',
        eyebrowClass: 'kgf-gold-wall-ink text-[#18244B]',
        headingClass: 'kgf-gold-wall-ink text-[#18244B]',
        washVariant: 'warm' as const,
        splashBlend: 'opacity-40',
      };
    case 'healthy-communities':
    case 'charity-giveaways':
      return {
        wallClass: 'kgf-paint-terracotta text-[#F6F2EA]',
        eyebrowClass: 'text-[#F3C969]',
        headingClass: 'text-[#F6F2EA]',
        washVariant: 'gold' as const,
        splashBlend: 'opacity-28 mix-blend-screen',
      };
    case 'kismet-lab':
    case 'skills-to-work':
    case 'clean-energy-resilience':
    default:
      return {
        wallClass: 'kgf-paint-teal text-[#F6F2EA]',
        eyebrowClass: 'text-[#F3C969]',
        headingClass: 'kgf-teal-wall-ink text-[#F6F2EA]',
        washVariant: 'teal' as const,
        splashBlend: 'opacity-30 mix-blend-screen',
      };
  }
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);
  if (!program) notFound();

  const Icon = PILLAR_ICONS[program.slug] ?? Sparkles;
  const wallTheme = getProgramWallTheme(program.slug);

  return (
    <article className="kgf-paper-surface">
      {/* 1. Textured Parchment Hero Wall with Paint-Meshed Polaroid */}
      <section className="kgf-paper-surface relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-28">
        <BrushWashBackdrop variant={wallTheme.washVariant} />

        <div className="kgf-container relative z-10">
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 font-ui text-sm font-extrabold text-[#1F6E66] hover:underline mb-8"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Programs</span>
          </Link>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6 min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <ShiningIcon icon={Icon} tone="teal" size="md" />
                <span
                  style={{ backgroundColor: program.accentColor }}
                  className="inline-block rounded-full px-4 py-1.5 font-ui text-xs font-extrabold uppercase tracking-wider text-[#FFFFFF] shadow-sm"
                >
                  {program.tier === 'core_pillar' ? `Pillar ${program.index}` : 'Special Initiative'}
                </span>
              </div>

              <h1 className="font-editorial text-[clamp(2.45rem,5.4vw,4.45rem)] font-bold text-[#18244B] leading-[1.01] text-balance">
                {program.name}
              </h1>

              <p className="text-lg sm:text-[1.28rem] text-[#46516F] leading-[1.65]">
                {program.tagline}
              </p>

              <div className="flex flex-wrap gap-2" aria-label="Aligned UN Sustainable Development Goals">
                {program.sdgBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center rounded-full border border-[#1F6E66]/25 bg-[#E5F0EE] px-3 py-1 font-data text-[11px] font-semibold text-[#1F6E66]"
                  >
                    {badge}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-3.5 pt-2">
                <Link href="/donate" className="kgf-cta-primary !min-h-[52px]">
                  <span>Support This Program</span>
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <Link href="/apply" className="kgf-btn-outline !min-h-[52px]">
                  <span>Check Eligibility</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <div className="relative mx-auto max-w-[540px] py-3">
                <PolaroidPaintBloom
                  variant="burst"
                  className="!-inset-10 sm:!-inset-16 opacity-85 dark:opacity-45"
                />
                <div className="relative z-10">
                  <DocumentaryFrame
                    photoKey={program.photoKey}
                    caption={program.photoCaption}
                    aspect="4/3"
                    variant="polaroid"
                    tilt="right"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Hand-Painted Watercolor Program Wall with Rough Torn Paper Edges Top & Bottom */}
      <section className={`${wallTheme.wallClass} relative overflow-hidden py-24 md:py-32`}>
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <RoughPaperEdge position="bottom" tone="parchment" seed={2} />

        {/* Layered Corner Watercolor Brush Sweeps */}
        <img
          src="/textures/splash-brush-sweep.png"
          alt=""
          aria-hidden="true"
          className={`pointer-events-none select-none absolute -top-20 -right-24 w-[440px] sm:w-[640px] h-auto rotate-12 ${wallTheme.splashBlend}`}
        />
        <img
          src="/textures/splash-earthy-burst.png"
          alt=""
          aria-hidden="true"
          className={`pointer-events-none select-none absolute -bottom-24 -left-24 w-[420px] sm:w-[600px] h-auto -rotate-12 ${wallTheme.splashBlend}`}
        />

        <div className="kgf-container relative z-10 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className={`font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] ${wallTheme.eyebrowClass}`}>
              HOW THIS TRACK WORKS IN PRACTICE
            </p>
            <h2 className={`font-editorial text-[clamp(2.2rem,4.4vw,3.45rem)] font-bold leading-[1.05] ${wallTheme.headingClass}`}>
              Built for clear delivery and lasting results.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left 8 Columns: Why It Matters + How It Works on Textured Paper Cards */}
            <div className="lg:col-span-8 space-y-8 min-w-0">
              <div className="kgf-paper-surface rounded-3xl border border-[#FFFFFF]/90 p-7 sm:p-10 space-y-4 shadow-[0_24px_54px_-24px_rgba(16,25,54,0.38)]">
                <h3 className="font-editorial text-3xl sm:text-[2.1rem] font-bold text-[#18244B]">
                  Why It Matters
                </h3>
                <p className="text-[1.06rem] sm:text-[1.15rem] text-[#46516F] leading-[1.74]">
                  {program.whyItMatters}
                </p>
                <p className="text-[1.06rem] sm:text-[1.15rem] text-[#46516F] leading-[1.74]">
                  {program.summary}
                </p>
              </div>

              <div className="kgf-paper-surface rounded-3xl border border-[#FFFFFF]/90 p-7 sm:p-10 space-y-6 shadow-[0_24px_54px_-24px_rgba(16,25,54,0.38)]">
                <h3 className="font-editorial text-3xl sm:text-[2.1rem] font-bold text-[#18244B]">
                  How It Works
                </h3>
                <ul className="space-y-4">
                  {program.howItWorks.map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-4 text-[1.05rem] sm:text-[1.125rem] text-[#46516F] leading-relaxed"
                    >
                      <span className="font-data text-xs font-bold text-[#D8A63B] bg-[#18244B] rounded-full h-8 w-8 flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right 4 Columns: Year-One Focus + Built to Sustain Cards */}
            <aside className="lg:col-span-4 space-y-6 min-w-0">
              <div className="kgf-dark rounded-3xl bg-[#18244B] border-t-4 border-[#D8A63B] p-7 sm:p-8 text-[#F6F2EA] space-y-3.5 shadow-[0_24px_56px_-24px_rgba(16,25,54,0.55)]">
                <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#D8A63B]">
                  Year-One Focus
                </p>
                <p className="text-base sm:text-[1.08rem] text-[#F6F2EA]/90 leading-[1.68]">
                  {program.impactGoal}
                </p>
              </div>

              <div className="kgf-paper-ivory group rounded-3xl border border-[#FFFFFF]/90 p-7 sm:p-8 space-y-4 shadow-[0_22px_50px_-24px_rgba(16,25,54,0.36)]">
                <div className="flex items-center gap-3 text-[#1F6E66]">
                  <ShiningIcon icon={RefreshCw} tone="teal" size="sm" />
                  <p className="font-data text-xs font-semibold uppercase tracking-[0.16em]">
                    Built to Sustain
                  </p>
                </div>
                <p className="text-[1.02rem] sm:text-[1.08rem] text-[#18244B] leading-[1.68]">
                  {program.capitalRecyclingNote}
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. Lower Textured Parchment Wall: Who Can Apply & Local Delivery Partners */}
      <section className="kgf-paper-surface relative overflow-hidden py-20 md:py-28">
        <BrushWashBackdrop variant="warm" className="opacity-70" />

        <div className="kgf-container relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-7 sm:p-10 space-y-5 shadow-[0_20px_50px_-28px_rgba(24,36,75,0.22)]">
            <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#1F6E66]">
              OPEN ACCESS · ZERO APPLICATION FEES
            </p>
            <h2 className="font-editorial text-3xl sm:text-[2.2rem] font-bold text-[#18244B]">
              Who Can Apply or Partner
            </h2>
            <ul className="space-y-3.5">
              {program.whoCanApply.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 text-[1.04rem] sm:text-[1.1rem] text-[#46516F] leading-relaxed"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#1F6E66] shrink-0 mt-1" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5 kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-7 sm:p-10 flex flex-col justify-between gap-6 shadow-[0_20px_50px_-28px_rgba(24,36,75,0.22)]">
            <div className="space-y-4">
              <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6C13]">
                LOCAL DELIVERY NETWORK
              </p>
              <h2 className="font-editorial text-3xl font-bold text-[#18244B]">
                Local Delivery Partners
              </h2>
              <p className="text-[1.02rem] sm:text-[1.08rem] text-[#46516F] leading-relaxed">
                We collaborate directly with trusted Nigerian and West African training centers,
                clinics, community cooperatives, researchers, and local organizations delivering
                results close to home.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/partner" className="kgf-btn-indigo">
                <span>Become a Local Partner</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/programs" className="kgf-btn-outline">
                <span>Explore Other Tracks</span>
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </article>
  );
}
