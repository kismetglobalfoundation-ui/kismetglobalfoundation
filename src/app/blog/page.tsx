import { buildPageMetadata } from '@/lib/seo';
import { BlogReaderClient } from '@/components/blog/BlogReaderClient';
import { ParallaxPhoto } from '@/components/motion/GsapMotionPrimitives';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Blog & Essays',
  description:
    'Perspectives on capital recycling, Majority Global South governance, youth apprenticeships, clean energy, and community dignity aligned with UN SDGs.',
  path: '/blog',
});

const BLOG_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'blog-hero-1',
    eyebrow: 'BLOG & ESSAYS',
    headline: 'Stories & ideas for a',
    highlight: 'fair start.',
    subcopy:
      'Perspectives from our team on fair funding, local leadership, youth apprenticeships, solar power, and everyday dignity.',
    photoKey: 'blogHero1',
    primaryCta: { label: 'Read Essays', href: '#blog-reader' },
    secondaryCta: { label: 'Pressroom', href: '/news' },
    tabTitle: 'Stories',
  },
  {
    id: 'blog-hero-2',
    eyebrow: 'CAPITAL THAT LOOPS',
    headline: 'Why one gift should work',
    highlight: 'more than once.',
    subcopy:
      'How fair guarantees lower loan costs so repaid money backs the next shop owner.',
    photoKey: 'blogHero2',
    primaryCta: { label: 'Capital Access', href: '/programs/capital-access' },
    secondaryCta: { label: 'Donate Now', href: '/donate' },
    tabTitle: 'Fair Loans',
  },
  {
    id: 'blog-hero-3',
    eyebrow: 'LOCAL VOICES',
    headline: 'Why local leaders belong at',
    highlight: 'the table.',
    subcopy:
      'Simple notes on open books, honest audits, and listening to neighborhoods first.',
    photoKey: 'blogHero3',
    primaryCta: { label: 'About Us', href: '/about' },
    secondaryCta: { label: 'Pressroom', href: '/news' },
    tabTitle: 'Local Voices',
  },
];

export default function BlogPage() {
  return (
    <div className="kgf-paper-surface">
      <FullBleedHeroCarousel variant="page" slides={BLOG_HERO_SLIDES} />

      <section className="kgf-paper-surface relative pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden">
        <BrushWashBackdrop variant="warm" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5 min-w-0">
              <span className="kgf-label-strip">DISPATCHES &amp; NOTES</span>
              <h2 className="font-editorial text-[clamp(2.2rem,4.6vw,3.85rem)] font-bold text-[#18244B] leading-[1.03] text-balance">
                Honest thinking on building{' '}
                <em className="italic font-semibold text-[#1F6E66]">fair starts.</em>
              </h2>
              <p className="text-lg sm:text-[1.18rem] text-[#46516F] leading-[1.68]">
                Perspectives from our Lagos team and collaborators on practical livelihoods,
                community governance, clean energy, and why dignity matters most.
              </p>
            </div>
            <div className="lg:col-span-6 min-w-0">
              <ParallaxPhoto
                photoKey="blogParallax"
                caption="Community reflections, transparent updates & local research"
                aspect="16/10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section id="blog-reader" className="kgf-paper-warm relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={2} />
        <BrushWashBackdrop variant="teal" className="opacity-45" />
        <div className="kgf-container relative z-10">
          <BlogReaderClient />
        </div>
      </section>
    </div>
  );
}
