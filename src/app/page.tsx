import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/data/site-config';
import { KNOWLEDGE_ARTICLES } from '@/data/knowledge';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { LaunchFilmSection } from '@/components/home/LaunchFilmSection';
import { HeroFlagship } from '@/components/home/HeroFlagship';
import { ImpactBar } from '@/components/home/ImpactBar';
import { ManifestoReveal } from '@/components/home/ManifestoReveal';
import { PillarFlipShowcase } from '@/components/home/PillarFlipShowcase';
import { StackedJourneyBand } from '@/components/home/StackedJourneyBand';
import { ProgramsShowcase } from '@/components/home/ProgramsShowcase';
import { FoundingDeck } from '@/components/home/FoundingDeck';
import { CapitalStackPinned } from '@/components/home/CapitalStackPinned';
import { FairStartComparisonSlider } from '@/components/home/FairStartComparisonSlider';
import { LaunchAndNewsletter } from '@/components/home/LaunchAndNewsletter';
import { OutreachGallerySection } from '@/components/gallery/OutreachGallerySection';
import { HOME_GALLERY_MOMENTS } from '@/data/gallery';
import { EditorialSlider, type EditorialSlide } from '@/components/motion/GsapMotionPrimitives';
import { ElfsightSocialFeed } from '@/components/embeds/ElfsightSocialFeed';

export const metadata = buildPageMetadata({
  title: `${SITE_CONFIG.officialName} — ${SITE_CONFIG.primaryTagline}`,
  description: SITE_CONFIG.mission,
  path: '/',
});

const FLAGSHIP_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'fair-start',
    eyebrow: 'EMPOWERING LIVES, TRANSFORMING COMMUNITIES',
    headline: 'Talent is everywhere. A fair start',
    highlight: 'should be too.',
    subcopy:
      'Fortune, made fair. We give people real skills, fair funding, good clinics, and clean power—aligned with the UN Sustainable Development Goals.',
    photoKey: 'heroPortrait',
    primaryCta: { label: 'Support a Fair Start', href: '/donate' },
    secondaryCta: { label: 'What We Do', href: '/programs' },
    tabTitle: 'Fair Start',
  },
  {
    id: 'skills-work',
    eyebrow: 'SKILLS TO WORK',
    headline: 'Free training that leads to',
    highlight: 'real work.',
    subcopy:
      'Hands-on classes, starter tools, and paid apprenticeships built with local workshops.',
    photoKey: 'heroSlide2',
    primaryCta: { label: 'Skills to Work', href: '/programs/skills-to-work' },
    secondaryCta: { label: 'Apply Free', href: '/apply' },
    tabTitle: 'Skills to Work',
  },
  {
    id: 'women-capital',
    eyebrow: 'CAPITAL ACCESS',
    headline: 'Fair funding for women who build',
    highlight: 'local business.',
    subcopy:
      'No debt traps. When one shop repays, that same money helps the next family start.',
    photoKey: 'heroSlide3',
    primaryCta: { label: 'Capital Access', href: '/programs/capital-access' },
    secondaryCta: { label: 'Donate Now', href: '/donate' },
    tabTitle: 'Fair Funding',
  },
  {
    id: 'solar-health',
    eyebrow: 'CLEAN POWER & HEALTH',
    headline: 'Clean solar power. Clinics you can',
    highlight: 'count on.',
    subcopy:
      'Steady solar power keeps neighborhood clinics open, vaccines cold, and harvests fresh.',
    photoKey: 'cleanPowerVillage',
    primaryCta: { label: 'Clean Energy', href: '/programs/clean-energy-resilience' },
    secondaryCta: { label: 'Our Impact', href: '/impact' },
    tabTitle: 'Solar & Clinics',
  },
];

const HOME_STORY_KEYS = ['homeStory1', 'homeStory2', 'homeStory3'] as const;

const HOMEPAGE_STORY_SLIDES: EditorialSlide[] = [
  ...KNOWLEDGE_ARTICLES.map((article, idx) => ({
    id: article.id,
    tag: article.category,
    meta: `${article.readTime} · Essay`,
    title: article.title,
    description: article.excerpt,
    photoKey: HOME_STORY_KEYS[idx] ?? 'homeStory1',
    href: article.href,
    ctaLabel: 'Read Story & Notes',
    accentHex: idx === 0 ? '#1F6E66' : idx === 1 ? '#C85A17' : '#18244B',
  })),
  {
    id: 'clean-power-harvest',
    tag: 'Clean Energy & Harvests',
    meta: '6 min read · Essay',
    title: 'Ending the Generator Tax for Neighborhood Clinics and Workshops',
    description:
      'Pairing decentralized clean solar micro-grids with smallholder produce storage protects harvests from spoiling before market day and strengthens local family nutrition.',
    photoKey: 'homeStory4',
    href: '/blog/solar-kills-generator-tax',
    ctaLabel: 'Read Clean Energy Essay',
    accentHex: '#1F6E66',
  },
];

export default function HomePage() {
  return (
    <>
      {/* 1. Full-Bleed Cinematic Hero Image Slider with Details.so Parallax Handoff */}
      <div
        data-st-01="parallax"
        data-st-y="110"
        data-st-opacity="0.34"
        data-st-overlay="#101936"
        className="relative z-[1]"
      >
        <FullBleedHeroCarousel variant="flagship" slides={FLAGSHIP_HERO_SLIDES} />
      </div>

      {/* 1B. Official 30-Second Launch Film Theater Showcase */}
      <LaunchFilmSection />

      {/* 2. Ed Sheeran Sketchy-Brush Warm Paper Story + Interactive Stacked Polaroid Slider */}
      <div className="relative z-[2]">
        <HeroFlagship />
      </div>

      {/* 3. Monumental Color-Blocked Year-One Impact Bar */}
      <ImpactBar />

      {/* 4. Scroll-Scrubbed Manifesto Reveal + Details.so Pixelated Dissolve into Midnight Indigo */}
      <div
        data-st-03="20"
        data-st-mobile-resolution="10"
        data-st-spread="5"
        data-st-height="150px"
        data-st-fill-color="#101936"
        data-st-fill-color-dark="#101936"
        className="relative z-[2]"
      >
        <ManifestoReveal />
      </div>

      {/* 5. 3D Flipping Pillar Showcase + Details.so Pixelated Dissolve back into Warm Parchment */}
      <div
        data-st-03="20"
        data-st-mobile-resolution="10"
        data-st-spread="5"
        data-st-height="150px"
        data-st-fill-color="#F6F2EA"
        data-st-fill-color-dark="#0B1226"
        className="relative z-[2]"
      >
        <PillarFlipShowcase />
      </div>

      {/* 6. Interactive 3-Chapter Stacked Polaroid Journey */}
      <StackedJourneyBand />

      {/* 7. Barr-Inspired Interactive Our Focus Split Showcase */}
      <ProgramsShowcase />

      {/* 8. NEW Interactive Draggable Before/After Fair-Start Transformation Slider */}
      <FairStartComparisonSlider />

      {/* 9. Ed Sheeran Gold Band x Interactive Founding Promises Deck */}
      <FoundingDeck />

      {/* 10. 4-Layer Stacked Documentary Capital Stack */}
      <CapitalStackPinned />

      {/* 11. Interactive 3D Coverflow Slider & Polaroid Program Focus Previews */}
      <OutreachGallerySection
        id="home-field-gallery"
        eyebrow="PROGRAM FOCUS GALLERY"
        heading="Inside our six pillars."
        subcopy="Illustrative previews across skills, fair funding, clinics, clean solar power, and food security. See our verified Dec 23 outreach photos in the Impact Dashboard and Newsroom."
        moments={HOME_GALLERY_MOMENTS}
        mode="compact"
        defaultView="slider"
        surface="paper"
        backdropVariant="teal"
        showViewAllCta
      />

      {/* 12. Interactive Editorial Stories & Perspectives Slider */}
      <div id="research">
        <EditorialSlider
          eyebrow="Stories & Perspectives"
          heading="Ideas that shape our work."
          slides={HOMEPAGE_STORY_SLIDES}
          surface="white"
          headerRight={
            <div className="flex flex-wrap gap-2">
              <Link href="/gallery" className="kgf-btn-outline !min-h-[44px] !text-xs">
                <span>Gallery</span>
              </Link>
              <Link href="/blog" className="kgf-btn-outline !min-h-[44px] !text-xs">
                <span>Read Blog</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link href="/news" className="kgf-btn-indigo !min-h-[44px] !text-xs">
                <span>Pressroom</span>
              </Link>
            </div>
          }
        />
      </div>

      <ElfsightSocialFeed />

      {/* 13. Town Hall & Newsletter with Pixelated Mosaic Dissolve into Deep Indigo Footer */}
      <div
        data-st-03="18"
        data-st-mobile-resolution="10"
        data-st-spread="4"
        data-st-height="140px"
        data-st-fill-color="#18244B"
        data-st-fill-color-dark="#18244B"
        className="relative z-[2]"
      >
        <LaunchAndNewsletter />
      </div>
    </>
  );
}
