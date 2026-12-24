import Link from 'next/link';
import { ArrowRight, HeartHandshake, Users } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { FULL_GALLERY_MOMENTS } from '@/data/gallery';
import { OutreachGallerySection } from '@/components/gallery/OutreachGallerySection';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { ShiningIcon } from '@/components/shared/ShiningIcon';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Program Focus Gallery & Community Vision',
  description:
    'Illustrative program focus previews across Kismet Global Foundation’s six UN SDG-aligned pillars, alongside links to our verified December 23 Lekki outreach documentation.',
  path: '/gallery',
});

const GALLERY_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'gal-hero-1',
    eyebrow: 'PROGRAM FOCUS GALLERY',
    headline: 'Six pillars built for',
    highlight: 'real communities.',
    subcopy:
      'Browse illustrative previews across our six UN SDG-aligned pillars — or open our verified Dec 23 Lekki outreach report for real outreach photography.',
    photoKey: 'galHero1',
    primaryCta: { label: 'Dec 23 Verified Report', href: '/news/inaugural-charity-outreach-lekki-orphanage-dec-23' },
    secondaryCta: { label: 'Browse Previews', href: '#full-field-gallery' },
    tabTitle: 'Program Focus',
  },
  {
    id: 'gal-hero-2',
    eyebrow: 'HANDS-ON ACTIVATIONS',
    headline: 'Workshops, clinics, and',
    highlight: 'clean solar power.',
    subcopy:
      'See how local teams turn fair funding and practical tools into everyday change.',
    photoKey: 'galHero2',
    primaryCta: { label: 'Explore 6 Pillars', href: '/programs' },
    secondaryCta: { label: 'Support Our Work', href: '/donate' },
    tabTitle: 'Activations',
  },
  {
    id: 'gal-hero-3',
    eyebrow: 'BUILT SIDE BY SIDE',
    headline: 'Neighbors lifting neighbors',
    highlight: 'across Africa.',
    subcopy:
      'No staged photo-ops. Just honest community work led close to home.',
    photoKey: 'galHero3',
    primaryCta: { label: 'Volunteer With Us', href: '/join' },
    secondaryCta: { label: 'Contact Our Team', href: '/contact' },
    tabTitle: 'Community',
  },
];

export default function GalleryPage() {
  return (
    <div className="kgf-paper-surface">
      <div
        data-st-01="parallax"
        data-st-y="90"
        data-st-opacity="0.3"
        data-st-overlay="#101936"
        className="relative z-[1]"
      >
        <FullBleedHeroCarousel variant="page" slides={GALLERY_HERO_SLIDES} />
      </div>

      <div className="relative z-[2]">
        <OutreachGallerySection
          id="full-field-gallery"
          eyebrow="PROGRAM FOCUS PREVIEWS (ILLUSTRATIVE PHOTOGRAPHY)"
          heading="Inside our six focus areas."
          subcopy="Illustrative previews across skills, small business, clinics, clean solar power, and food security. Looking for verified event photography from our Dec 23 Lekki outreach? View our Impact Dashboard or Dec 23 News Report."
          moments={FULL_GALLERY_MOMENTS}
          mode="full"
          defaultView="grid"
          surface="paper"
          backdropVariant="warm"
        />
      </div>

      {/* Simple Ed-Sheeran-Style Earthy Gold Closing Callout with Rough Torn Paper Edge */}
      <section className="kgf-paint-gold relative overflow-hidden py-24 md:py-28 text-[#18244B]">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <img
          src="/textures/splash-brush-sweep.webp"
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-20 -right-24 w-[440px] sm:w-[600px] h-auto opacity-42 rotate-12"
        />
        <img
          src="/textures/splash-earthy-burst.webp"
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-24 -left-24 w-[400px] sm:w-[560px] h-auto opacity-38 -rotate-12"
        />
        <div className="kgf-container relative z-10 max-w-4xl text-center space-y-6">
          <div className="flex justify-center">
            <ShiningIcon icon={HeartHandshake} tone="indigo" size="md" />
          </div>
          <h2 className="kgf-gold-wall-ink font-editorial text-[clamp(2.2rem,4.5vw,3.55rem)] font-bold leading-[1.06] text-balance">
            Want to be part of the next outreach?
          </h2>
          <p className="kgf-gold-wall-ink mx-auto max-w-xl text-lg sm:text-[1.18rem] text-[#18244B]/88 leading-relaxed font-medium">
            Lend a hand as a local volunteer, back a neighborhood drive, or talk to our team.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
            <Link href="/join" className="kgf-btn-indigo !min-h-[52px] !px-7">
              <Users className="h-4 w-4 text-[#D8A63B]" aria-hidden="true" />
              <span>Join an Outreach</span>
            </Link>
            <Link href="/donate" className="kgf-cta-primary !min-h-[52px] !px-7">
              <span>Support a Fair Start</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
