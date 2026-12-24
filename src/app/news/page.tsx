import Image from 'next/image';
import Link from 'next/link';
import { Calendar, Download, ArrowRight, Newspaper, MapPin } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/data/site-config';
import { NEWS_ENTRIES } from '@/data/news';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';
import { ParallaxPhoto } from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon } from '@/components/shared/ShiningIcon';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'News & Pressroom',
  description:
    'Official foundation announcements, verified outreach reports including the Dec 23 Lekki orphanage visit, downloadable brand assets, and press contact for Kismet Global Foundation.',
  path: '/news',
});

const NEWS_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'news-hero-1',
    eyebrow: 'NEWS & PRESS',
    headline: 'Official news, outreach,',
    highlight: 'and press kit.',
    subcopy:
      'Verified outreach reports, foundation milestones, and approved brand marks ready to download.',
    photoKey: 'newsHero1',
    primaryCta: { label: 'Dec 23 Outreach Report', href: '/news/inaugural-charity-outreach-lekki-orphanage-dec-23' },
    secondaryCta: { label: 'Book Press Call', href: '/contact' },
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
    eyebrow: 'UN SDG ALIGNED',
    headline: 'Six tracks built for',
    highlight: 'local communities.',
    subcopy:
      'Follow updates across skills, fair loans, clinics, clean solar power, nutrition, and community relief.',
    photoKey: 'newsHero3',
    primaryCta: { label: 'What We Do', href: '/programs' },
    secondaryCta: { label: 'Impact Dashboard', href: '/impact' },
    tabTitle: 'Programs',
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
                Official announcements, outreach reports &amp; media resources.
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
          {/* Press Release & Field Report Archive */}
          <div className="space-y-6">
            {NEWS_ENTRIES.map((item) => (
              <article
                key={item.slug}
                className="kgf-card-lift kgf-paper-ivory rounded-3xl border border-[#DDD6C7] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_18px_42px_-24px_rgba(24,36,75,0.2)]"
              >
                <Link
                  href={`/news/${item.slug}`}
                  className="lg:col-span-4 block relative overflow-hidden bg-[#18244B] min-w-0"
                >
                  {item.customPhoto ? (
                    <div className="relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[240px] w-full overflow-hidden">
                      <Image
                        src={item.customPhoto.image}
                        alt={item.customPhoto.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 34vw"
                        className="object-cover object-center transition-transform duration-700 ease-out hover:scale-[1.03]"
                        placeholder="blur"
                      />
                    </div>
                  ) : item.photoKey ? (
                    <DocumentaryFrame
                      photoKey={item.photoKey}
                      aspect="16/10"
                      className="!rounded-none w-full lg:aspect-auto lg:h-full min-h-[240px]"
                    />
                  ) : null}
                </Link>

                <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-between gap-5 min-w-0">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span
                        className={`rounded-full px-3.5 py-1 font-ui font-extrabold ${
                          item.tag === 'Community Outreach'
                            ? 'bg-[#18244B] text-[#D8A63B]'
                            : 'bg-[#E5F0EE] text-[#1F6E66]'
                        }`}
                      >
                        {item.tag}
                      </span>
                      <span className="font-data text-[#46516F]">{item.date}</span>
                      <span className="inline-flex items-center gap-1 font-data text-[#46516F]">
                        <MapPin className="h-3.5 w-3.5 text-[#1F6E66]" aria-hidden="true" />
                        {item.location}
                      </span>
                    </div>

                    <Link href={`/news/${item.slug}`} className="group block">
                      <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B] group-hover:text-[#1F6E66] transition-colors">
                        {item.title}
                      </h2>
                    </Link>

                    <p className="text-base sm:text-[1.06rem] text-[#46516F] leading-relaxed">
                      {item.summary}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.sdgBadges.slice(0, 3).map((badge) => (
                        <span
                          key={badge}
                          className="rounded-full bg-[#F6F2EA] border border-[#DDD6C7] px-2.5 py-0.5 font-data text-[10.5px] font-semibold text-[#1F6E66]"
                        >
                          {badge.split(':')[0]}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    href={`/news/${item.slug}`}
                    className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#1F6E66] hover:underline self-start"
                  >
                    <span>Read Full Story</span>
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
                &ldquo;Kismet Global Foundation (KGF) — {SITE_CONFIG.primaryTagline}. Headquartered
                in Lagos, Nigeria with a pan-African and Global South mandate aligned with the UN
                Sustainable Development Goals, Kismet pools generosity to give people a fair start
                across skills, capital, health, clean energy, nutrition, and community relief.{' '}
                {SITE_CONFIG.supportingTagline}&rdquo;
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-col gap-3">
              <a
                href={SITE_CONFIG.organizationalProfilePdf}
                download
                className="flex items-center justify-between rounded-2xl bg-[#D8A63B] text-[#101936] px-5 py-3.5 text-sm font-ui font-extrabold hover:bg-[#e4b64f] transition-colors"
              >
                <span>Organizational Profile Brochure (10-Page PDF)</span>
                <Download className="h-4 w-4 text-[#101936] shrink-0" aria-hidden="true" />
              </a>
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
