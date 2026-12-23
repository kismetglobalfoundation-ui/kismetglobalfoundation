import Link from 'next/link';
import { Users, Globe, HeartHandshake, Sparkles } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { PreLaunchConciergeForm } from '@/components/shared/PreLaunchConciergeForm';
import { ParallaxPhoto } from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Join the Movement',
  description:
    'Sign up as a Founding Community Member, Diaspora Circle Host, or Skills Volunteer with Kismet Global Foundation.',
  path: '/join',
});

const MEMBERSHIPS = [
  {
    icon: Users,
    tone: 'glass' as IconTone,
    bg: '#1F6E66',
    paintClass: 'kgf-paint-teal',
    title: 'Founding Community Member',
    body: 'Receive open founding reports, vote in community listening sessions, and attend Lagos & global town halls.',
  },
  {
    icon: Globe,
    tone: 'gold' as IconTone,
    bg: '#18244B',
    paintClass: '',
    title: 'Diaspora Giving Circle',
    body: 'Pool support with friends, alumni, or colleagues in USD, GBP, EUR, or NGN to back a specific clinic, solar hub, or learner cohort.',
  },
  {
    icon: HeartHandshake,
    tone: 'glass' as IconTone,
    bg: '#C85A17',
    paintClass: 'kgf-paint-terracotta',
    title: 'Skills Mentor & Volunteer',
    body: 'Lend practical hours in software, trades, healthcare outreach, bookkeeping, or clean energy engineering.',
  },
];

const JOIN_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'join-hero-1',
    eyebrow: 'JOIN US',
    headline: 'Good things happen when people',
    highlight: 'show up together.',
    subcopy:
      'Join as a member, start a giving circle with friends, or volunteer your time.',
    photoKey: 'joinHero1',
    primaryCta: { label: 'Sign Up Below', href: '#join-form' },
    secondaryCta: { label: 'Donate Now', href: '/donate' },
    tabTitle: 'Join In',
  },
  {
    id: 'join-hero-2',
    eyebrow: 'GIVING CIRCLES',
    headline: 'Pool support with friends for',
    highlight: 'local cohorts.',
    subcopy:
      'Team up to fund a solar hub, skills class, or local clinic with clear open updates.',
    photoKey: 'joinHero2',
    primaryCta: { label: 'Start a Circle', href: '#join-form' },
    secondaryCta: { label: 'Our Impact', href: '/impact' },
    tabTitle: 'Giving Circles',
  },
  {
    id: 'join-hero-3',
    eyebrow: 'VOLUNTEER',
    headline: 'Share practical skills that',
    highlight: 'open doors.',
    subcopy:
      'Give a few hours in trades, coding, health outreach, bookkeeping, or solar work.',
    photoKey: 'joinHero3',
    primaryCta: { label: 'Volunteer', href: '/partner#volunteer' },
    secondaryCta: { label: 'Field Gallery', href: '/gallery' },
    tabTitle: 'Volunteer',
  },
];

export default function JoinPage() {
  return (
    <div className="kgf-paper-surface">
      <FullBleedHeroCarousel variant="page" slides={JOIN_HERO_SLIDES} />

      <section className="kgf-paper-surface relative pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden">
        <BrushWashBackdrop variant="gold" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5 min-w-0">
              <span className="kgf-label-strip">BE PART OF DAY ONE</span>
              <h2 className="font-editorial text-[clamp(2.2rem,4.6vw,3.85rem)] font-bold text-[#18244B] leading-[1.03] text-balance">
                Fortune becomes fair when people show up together.
              </h2>
              <p className="text-lg sm:text-[1.18rem] text-[#46516F] leading-[1.68]">
                Join our founding community today—and get early access when our interactive Member,
                Donor, and Partner Portal opens.
              </p>
            </div>
            <div className="lg:col-span-6 min-w-0">
              <ParallaxPhoto
                photoKey="joinParallax"
                caption="Community members, diaspora supporters & practical mentors"
                aspect="16/10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="kgf-paper-warm relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={2} />
        <BrushWashBackdrop variant="warm" className="opacity-60" />

        <div className="kgf-container relative z-10 space-y-14">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {MEMBERSHIPS.map((m) => (
              <div
                key={m.title}
                style={{ backgroundColor: m.bg }}
                className={`kgf-card-lift group rounded-3xl p-8 sm:p-9 text-[#F6F2EA] space-y-4 shadow-[0_22px_50px_-24px_rgba(24,36,75,0.38)] ${m.paintClass}`}
              >
                <ShiningIcon icon={m.icon} tone={m.tone} size="md" />
                <h2 className="font-editorial text-3xl font-semibold">{m.title}</h2>
                <p className="text-[0.98rem] sm:text-[1.03rem] text-[#F6F2EA]/90 leading-relaxed">
                  {m.body}
                </p>
              </div>
            ))}
          </div>

          <div id="join-form" className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 min-w-0">
              <PreLaunchConciergeForm
                title="Sign Up to Join Kismet"
                subtitle="Pick how you would like to be part of our founding circle and our community desk will welcome you in."
                subjectPrefix="Join Kismet Community Sign-Up"
                submitLabel="Join the Movement"
                accentPrimary
                fields={[
                  { name: 'fullName', label: 'Your Full Name', type: 'text', required: true, placeholder: 'Kemi Afolabi' },
                  { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
                  {
                    name: 'track',
                    label: 'How You Want to Join',
                    type: 'select',
                    required: true,
                    options: [
                      'Founding Community Member',
                      'Diaspora Giving Circle Host / Supporter',
                      'Skills Mentor & Volunteer',
                      'Student / Youth Ambassador',
                    ],
                  },
                  { name: 'city', label: 'City & Country', type: 'text', required: true, placeholder: 'Lagos / Abuja / London / Toronto' },
                  {
                    name: 'interest',
                    label: 'Which pillar inspires you most? (Optional)',
                    type: 'textarea',
                    placeholder: 'Skills to Work, Capital Access, Clean Energy, Healthy Communities, Food & Nutrition, or Community Relief.',
                  },
                ]}
              />
            </div>

            <aside className="lg:col-span-5 kgf-paper-ivory group rounded-3xl border border-[#DDD6C7] p-8 sm:p-9 space-y-5 shadow-[0_20px_48px_-28px_rgba(24,36,75,0.2)]">
              <div className="flex items-center gap-3">
                <ShiningIcon icon={Sparkles} tone="teal" size="sm" />
                <span className="font-data text-xs font-semibold uppercase tracking-wider text-[#1F6E66]">
                  Coming Soon: Member &amp; Donor Portal
                </span>
              </div>
              <h3 className="font-editorial text-3xl font-bold text-[#18244B]">
                One home for receipts, pledges &amp; community updates.
              </h3>
              <p className="text-[0.98rem] sm:text-[1.04rem] text-[#46516F] leading-relaxed">
                Every Founding Member who signs up today receives priority access to our upcoming
                account portal—where supporters can download receipts, follow funded pillars, and
                coordinate volunteer cohorts in one place.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <Link href="/donate" className="kgf-btn-indigo !text-xs">
                  Make a Founding Pledge
                </Link>
                <Link href="/events" className="kgf-btn-outline !text-xs">
                  Upcoming Events
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
