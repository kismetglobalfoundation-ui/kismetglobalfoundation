import Link from 'next/link';
import { Calendar, MapPin, Video, ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/data/site-config';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';
import { StackedPhotoCollage } from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon } from '@/components/shared/ShiningIcon';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';
import { OutreachGallerySection } from '@/components/gallery/OutreachGallerySection';
import { EVENTS_GALLERY_MOMENTS } from '@/data/gallery';

export const metadata = buildPageMetadata({
  title: 'Events & Town Halls',
  description:
    'Join Kismet Global Foundation Lagos Town Halls, open workshops, and live 1-on-1 calls.',
  path: '/events',
});

const EVENTS = [
  {
    badge: 'Flagship Event',
    title: 'Founding Public Town Hall — Lagos & Global Livestream',
    timing: 'Date Announcing Soon · 60 Minutes',
    location: 'Lagos, Nigeria + Free Global Livestream',
    photoKey: 'eventCard1' as const,
    summary:
      'Meet our founding leadership, explore our six core pillars and Capital Stack model, and ask anything openly in our live Q&A.',
    ctaHref: '/#launch-event',
    ctaLabel: 'Reserve Your Seat',
  },
  {
    badge: 'Open Workshop',
    title: 'Fair Credit Guarantees Explained: A Workshop for Small Business Leaders',
    timing: 'Year-One Series · 45 Minutes',
    location: 'Online Seminar + Written Transcript',
    photoKey: 'eventCard2' as const,
    summary:
      'A practical, jargon-free session with market leaders, women entrepreneurs, and community microfinance managers.',
    ctaHref: '/seminars',
    ctaLabel: 'View Seminar Series',
  },
  {
    badge: '1-on-1 Briefing',
    title: 'Institutional Donor & Local Partner Discovery Sessions',
    timing: 'Mon–Fri · 30 Minutes (WAT)',
    location: 'Live Video Call',
    photoKey: 'eventCard3' as const,
    summary:
      'Book a direct 30-minute conversation with our team to discuss co-funding, delivery partnerships, or press coverage.',
    ctaHref: SITE_CONFIG.calcomUrl,
    ctaLabel: 'Schedule a Call',
    external: true,
  },
];

const EVENTS_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'ev-hero-1',
    eyebrow: 'EVENTS & TOWN HALLS',
    headline: 'Come sit with us',
    highlight: 'in Lagos or online.',
    subcopy:
      'Open town halls, simple workshops, and 30-minute calls. Everyone is welcome.',
    photoKey: 'eventsHero1',
    primaryCta: { label: 'Save a Seat', href: '/#launch-event' },
    secondaryCta: { label: 'Schedule a Call', href: '/contact' },
    tabTitle: 'Town Halls',
  },
  {
    id: 'ev-hero-2',
    eyebrow: 'OPEN WORKSHOPS',
    headline: 'Plain-English sessions for',
    highlight: 'local builders.',
    subcopy:
      'Every workshop shares free notes and guides so nobody gets left out.',
    photoKey: 'eventsHero2',
    primaryCta: { label: 'See Seminars', href: '/seminars' },
    secondaryCta: { label: 'Free Playbooks', href: '/ebooks' },
    tabTitle: 'Workshops',
  },
  {
    id: 'ev-hero-3',
    eyebrow: 'DIRECT CALLS',
    headline: 'Book a quick 30-minute',
    highlight: 'chat with us.',
    subcopy:
      'Talk directly with our Lagos team about partnering, giving, or press.',
    photoKey: 'eventsHero3',
    primaryCta: { label: 'Schedule a Call', href: '/contact' },
    secondaryCta: { label: 'Partner With Us', href: '/partner' },
    tabTitle: '1-on-1 Calls',
  },
];

export default function EventsPage() {
  return (
    <div className="kgf-paper-surface">
      <FullBleedHeroCarousel variant="page" slides={EVENTS_HERO_SLIDES} />

      <section className="kgf-paper-surface relative pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden">
        <BrushWashBackdrop variant="warm" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5 min-w-0">
              <span className="kgf-label-strip">GATHERINGS</span>
              <h2 className="font-editorial text-[clamp(2.2rem,4.6vw,3.85rem)] font-bold text-[#18244B] leading-[1.03] text-balance">
                Gather, listen &amp; build together.
              </h2>
              <p className="text-lg sm:text-[1.18rem] text-[#46516F] leading-[1.68]">
                Public town halls, practical community workshops, and direct 1-on-1 briefing slots—both
                in Lagos and online.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={SITE_CONFIG.calcomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kgf-cta-primary !min-h-[50px]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book 30-Min Briefing</span>
                </a>
                <Link href="/#launch-event" className="kgf-btn-outline !min-h-[50px]">
                  <span>Town Hall RSVP</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <StackedPhotoCollage
                photos={[
                  { photoKey: 'eventsStack1', tag: 'Town Hall', caption: 'Lagos & global livestream open forum' },
                  { photoKey: 'eventsStack2', tag: 'Roundtable', caption: 'Neighborhood & diaspora dialogues' },
                  { photoKey: 'eventsStack3', tag: 'Workshops', caption: 'Hands-on builder & lender sessions' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="kgf-paper-warm relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <RoughPaperEdge position="bottom" tone="parchment" seed={2} />
        <BrushWashBackdrop variant="teal" className="opacity-45" />

        <div className="kgf-container relative z-10 space-y-8">
          {EVENTS.map((ev) => (
            <article
              key={ev.title}
              className="kgf-card-lift kgf-paper-ivory group rounded-3xl border border-[#DDD6C7] overflow-hidden grid grid-cols-1 lg:grid-cols-12 shadow-[0_18px_42px_-24px_rgba(24,36,75,0.2)]"
            >
              <div className="lg:col-span-4">
                <DocumentaryFrame photoKey={ev.photoKey} aspect="16/10" className="!rounded-none h-full" />
              </div>
              <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-between gap-5 min-w-0">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <ShiningIcon icon={ev.external ? Video : Calendar} tone={ev.external ? 'teal' : 'terracotta'} size="sm" />
                    <span className="inline-block rounded-full bg-[#E5F0EE] px-3.5 py-1 font-ui text-xs font-extrabold text-[#1F6E66]">
                      {ev.badge}
                    </span>
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B]">{ev.title}</h2>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] font-ui font-bold text-[#46516F]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-4 w-4 text-[#C85A17]" aria-hidden="true" />
                      {ev.timing}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      {ev.external ? (
                        <Video className="h-4 w-4 text-[#1F6E66]" aria-hidden="true" />
                      ) : (
                        <MapPin className="h-4 w-4 text-[#1F6E66]" aria-hidden="true" />
                      )}
                      {ev.location}
                    </span>
                  </div>
                  <p className="text-base sm:text-[1.06rem] text-[#46516F] leading-relaxed">{ev.summary}</p>
                </div>

                <div>
                  {ev.external ? (
                    <a
                      href={ev.ctaHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="kgf-cta-primary !min-h-[46px] !text-base"
                    >
                      <span>{ev.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    <Link href={ev.ctaHref} className="kgf-btn-indigo">
                      <span>{ev.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Events & Community Outreach Gallery Strip */}
      <OutreachGallerySection
        id="events-gallery"
        eyebrow="OUTREACH SNAPSHOTS"
        heading="Moments from our gatherings."
        subcopy="Town halls, coding circles, lending workshops, and community outreach days."
        moments={EVENTS_GALLERY_MOMENTS}
        mode="compact"
        surface="paper"
        backdropVariant="gold"
        showViewAllCta
      />
    </div>
  );
}
