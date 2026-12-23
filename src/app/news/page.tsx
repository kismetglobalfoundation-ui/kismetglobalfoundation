import Link from 'next/link';
import { Calendar, Download, ArrowRight, Newspaper } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/data/site-config';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';
import { ParallaxPhoto } from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon } from '@/components/shared/ShiningIcon';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'News & Pressroom',
  description:
    'Official foundation announcements, founding milestones, downloadable brand assets, and press contact for Kismet Global Foundation.',
  path: '/news',
});

const RELEASES = [
  {
    date: 'Founding Release · 2026',
    tag: 'Announcement',
    title: 'Kismet Global Foundation Unveils Six-Pillar Pan-African Fair Start Mandate From Lagos',
    summary:
      'Headquartered in Lagos, Nigeria, Kismet outlines its blended Capital Stack model, Majority Global South Board Charter (60%+), and Year-One goals targeting 133,000+ learners, small business owners, and families.',
    photoKey: 'newsRel1' as const,
    href: '/about',
  },
  {
    date: 'Governance Update · 2026',
    tag: 'Accountability',
    title: 'Establishing Our 20% Single-Donor Independence Cap & Open Audit Vault',
    summary:
      'From day one, Kismet commits to publishing plain-English policies, external statutory audits, and zero-savior community storytelling guidelines.',
    photoKey: 'newsRel2' as const,
    href: '/governance/donor-acceptance-policy',
  },
  {
    date: 'Program Architecture · 2026',
    tag: 'Programs',
    title: 'Capital Recycling: Pairing Direct Grants With Fair-Term Guarantees for Women-Led Businesses',
    summary:
      'How our $5M Year-One Capital Access guarantee pool goal is structured to lower borrowing costs and recycle repayments back into local communities.',
    photoKey: 'newsRel3' as const,
    href: '/programs/capital-access',
  },
];

const NEWS_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'news-hero-1',
    eyebrow: 'NEWS & PRESS',
    headline: 'Official news, milestones,',
    highlight: 'and press kit.',
    subcopy:
      'Foundation updates, public filings, and approved brand logos ready to download.',
    photoKey: 'newsHero1',
    primaryCta: { label: 'Book Press Call', href: '/contact' },
    secondaryCta: { label: 'Field Gallery', href: '/gallery' },
    tabTitle: 'News',
  },
  {
    id: 'news-hero-2',
    eyebrow: 'OPEN BOOKS',
    headline: 'Setting an honest standard from',
    highlight: 'day one.',
    subcopy:
      'See how our 20% donor limit and local Board keep our work independent.',
    photoKey: 'newsHero2',
    primaryCta: { label: 'Donor Policy', href: '/governance/donor-acceptance-policy' },
    secondaryCta: { label: 'About Us', href: '/about' },
    tabTitle: 'Governance',
  },
  {
    id: 'news-hero-3',
    eyebrow: 'PROGRAMS',
    headline: 'Six tracks launching in',
    highlight: 'local communities.',
    subcopy:
      'Follow updates across skills, fair loans, clinics, and clean solar power.',
    photoKey: 'newsHero3',
    primaryCta: { label: 'What We Do', href: '/programs' },
    secondaryCta: { label: 'Events', href: '/events' },
    tabTitle: 'Rollouts',
  },
];

export default function NewsPage() {
  return (
    <div className="kgf-paper-surface">
      <FullBleedHeroCarousel variant="page" slides={NEWS_HERO_SLIDES} />

      {/* Split Parallax Media Intro */}
      <section className="kgf-paper-surface relative pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden">
        <BrushWashBackdrop variant="warm" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5 min-w-0">
              <span className="kgf-label-strip">PRESS DESK</span>
              <h2 className="font-editorial text-[clamp(2.2rem,4.6vw,3.85rem)] font-bold text-[#18244B] leading-[1.03] text-balance">
                Official announcements, milestones &amp; media resources.
              </h2>
              <p className="text-lg sm:text-[1.18rem] text-[#46516F] leading-[1.68]">
                Verified foundation updates for journalists, community partners, and institutional
                observers.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={SITE_CONFIG.calcomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kgf-btn-indigo"
                >
                  <Calendar className="h-4 w-4 text-[#D8A63B]" aria-hidden="true" />
                  <span>Book Press Briefing</span>
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}?subject=Press%20Inquiry`}
                  className="kgf-btn-outline"
                >
                  <span>Email Media Desk</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 min-w-0">
              <ParallaxPhoto
                photoKey="newsParallax"
                caption="Public briefings, milestones & open press updates"
                aspect="16/10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="kgf-paper-warm relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <BrushWashBackdrop variant="gold" className="opacity-50" />

        <div className="kgf-container relative z-10 space-y-16">
          {/* Press Release Archive */}
          <div className="space-y-6">
            {RELEASES.map((item) => (
              <article
                key={item.title}
                className="kgf-card-lift kgf-paper-ivory rounded-3xl border border-[#DDD6C7] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_18px_42px_-24px_rgba(24,36,75,0.2)]"
              >
                <div className="lg:col-span-4">
                  <DocumentaryFrame photoKey={item.photoKey} aspect="16/10" className="!rounded-none h-full" />
                </div>
                <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-between gap-4 min-w-0">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full bg-[#E5F0EE] px-3.5 py-1 font-ui text-xs font-extrabold text-[#1F6E66]">
                        {item.tag}
                      </span>
                      <span className="font-data text-xs text-[#46516F]">{item.date}</span>
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B]">
                      {item.title}
                    </h2>
                    <p className="text-base sm:text-[1.06rem] text-[#46516F] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#1F6E66] hover:underline"
                  >
                    <span>Read Full Context</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Official Press & Brand Media Kit */}
          <div className="group rounded-3xl bg-[#18244B] p-8 sm:p-12 text-[#F6F2EA] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_24px_56px_-26px_rgba(16,25,54,0.48)]">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-3">
                <ShiningIcon icon={Newspaper} tone="gold" size="sm" />
                <span className="text-[#D8A63B] font-data text-xs font-semibold uppercase tracking-wider">
                  Official Press Boilerplate &amp; Logos
                </span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold">
                Download Approved Brand Marks
              </h2>
              <p className="text-base sm:text-[1.08rem] text-[#F6F2EA]/85 leading-relaxed">
                &ldquo;Kismet Global Foundation (KGF) is a philanthropic foundation headquartered in
                Lagos, Nigeria with a pan-African and Global South mandate. Kismet pools global
                generosity to give every person a fair start in life across skills, capital, health,
                clean energy, and food security.&rdquo;
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href="/brand/kismet-global-foundation-logo.svg"
                download
                className="flex items-center justify-between rounded-2xl bg-[#101936] border border-[#F6F2EA]/16 px-5 py-3.5 text-sm font-ui font-bold hover:border-[#D8A63B] transition-colors"
              >
                <span>Primary Wordmark (Light Surface SVG)</span>
                <Download className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />
              </a>
              <a
                href="/brand/kismet-global-foundation-logo-dark.svg"
                download
                className="flex items-center justify-between rounded-2xl bg-[#101936] border border-[#F6F2EA]/16 px-5 py-3.5 text-sm font-ui font-bold hover:border-[#D8A63B] transition-colors"
              >
                <span>Primary Wordmark (Dark Surface SVG)</span>
                <Download className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />
              </a>
              <a
                href="/brand/kismet-kgf-monogram.svg"
                download
                className="flex items-center justify-between rounded-2xl bg-[#101936] border border-[#F6F2EA]/16 px-5 py-3.5 text-sm font-ui font-bold hover:border-[#D8A63B] transition-colors"
              >
                <span>KGF Monogram Mark (SVG)</span>
                <Download className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
