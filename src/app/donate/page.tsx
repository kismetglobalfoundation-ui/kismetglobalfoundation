import { ShieldCheck, RefreshCw, Globe2 } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { DonateWorkbench } from '@/components/giving/DonateWorkbench';
import { ParallaxPhoto } from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon } from '@/components/shared/ShiningIcon';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Donate — Support a Fair Start',
  description:
    'Choose your currency and register a founding pledge to support skills, fair capital, primary health, and clean energy with Kismet Global Foundation.',
  path: '/donate',
});

const DONATE_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'donate-hero-1',
    eyebrow: 'GIVE TODAY',
    headline: 'Help someone get a',
    highlight: 'fair start.',
    subcopy:
      'Give online in NGN, USD, GBP, or EUR. Every gift backs real skills, clinics, fair loans, and clean power.',
    photoKey: 'donateHero1',
    primaryCta: { label: 'Donate Below', href: '#donate-checkout' },
    secondaryCta: { label: 'Ethical Giving', href: '/governance/donor-acceptance-policy' },
    tabTitle: 'Give Today',
  },
  {
    id: 'donate-hero-2',
    eyebrow: 'GIFTS THAT LOOP',
    headline: 'One gift can back',
    highlight: 'many families.',
    subcopy:
      'When small shops repay fair loans, the same money helps the next neighborhood founder.',
    photoKey: 'donateHero2',
    primaryCta: { label: 'Back Small Business', href: '#donate-checkout' },
    secondaryCta: { label: 'How It Works', href: '/impact' },
    tabTitle: 'Recyclable Gifts',
  },
  {
    id: 'donate-hero-3',
    eyebrow: 'GIVE TOGETHER',
    headline: 'Fund a clinic, solar hub,',
    highlight: 'or class together.',
    subcopy:
      'Prefer a bank wire or a quick call? Switch to Institutional Pledge below or talk to our team.',
    photoKey: 'donateHero3',
    primaryCta: { label: 'Institutional Pledge', href: '#donate-checkout' },
    secondaryCta: { label: 'Schedule a Call', href: '/contact' },
    tabTitle: 'Give Together',
  },
];

export default function DonatePage() {
  return (
    <div className="kgf-paper-surface">
      <FullBleedHeroCarousel variant="page" slides={DONATE_HERO_SLIDES} />

      <section className="kgf-paper-surface relative pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden">
        <BrushWashBackdrop variant="gold" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5 min-w-0">
              <span className="kgf-label-strip">DIRECT SUPPORT</span>
              <h2 className="font-editorial text-[clamp(2.2rem,4.6vw,3.85rem)] font-bold text-[#18244B] leading-[1.03] text-balance">
                Every gift accounted for{' '}
                <em className="italic font-semibold text-[#1F6E66]">openly.</em>
              </h2>
              <p className="text-lg sm:text-[1.18rem] text-[#46516F] leading-[1.68]">
                Every gift backs practical work across Nigeria and Africa—with open books and a
                local Board.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="group flex items-center gap-2.5 rounded-2xl bg-[#FFFFFF] border border-[#DDD6C7] p-3.5">
                  <ShiningIcon icon={ShieldCheck} tone="teal" size="sm" />
                  <span className="font-ui text-xs font-bold text-[#18244B]">20% Donor Cap</span>
                </div>
                <div className="group flex items-center gap-2.5 rounded-2xl bg-[#FFFFFF] border border-[#DDD6C7] p-3.5">
                  <ShiningIcon icon={RefreshCw} tone="gold" size="sm" />
                  <span className="font-ui text-xs font-bold text-[#18244B]">Recyclable Capital</span>
                </div>
                <div className="group flex items-center gap-2.5 rounded-2xl bg-[#FFFFFF] border border-[#DDD6C7] p-3.5">
                  <ShiningIcon icon={Globe2} tone="indigo" size="sm" />
                  <span className="font-ui text-xs font-bold text-[#18244B]">NGN · USD · GBP · EUR</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <ParallaxPhoto
                photoKey="donateParallax"
                caption="Direct backing for frontline community pathways"
                aspect="16/10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="kgf-paper-warm relative overflow-hidden py-20 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={2} />
        <BrushWashBackdrop variant="warm" className="opacity-60" />
        <div className="kgf-container relative z-10">
          <DonateWorkbench />
        </div>
      </section>
    </div>
  );
}
