import Link from 'next/link';
import {
  Users,
  Globe,
  HeartHandshake,
  Sparkles,
  Briefcase,
  Megaphone,
  Award,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import {
  VOLUNTEER_CORPS_META,
  VOLUNTEER_CORPS_TRACKS,
  VOLUNTEER_CORPS_GROWTH_STEPS,
  VOLUNTEER_CORPS_JOIN_OPTIONS,
} from '@/data/volunteer-corps';
import { PreLaunchConciergeForm } from '@/components/shared/PreLaunchConciergeForm';
import { ParallaxPhoto } from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Join Us & Volunteer Corps',
  description:
    'Join The Kismet Volunteer Corps, become a Founding Community Member, or host a Diaspora Giving Circle with Kismet Global Foundation.',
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
    title: 'Kismet Volunteer Corps',
    body: 'Serve in organized Outreach Teams, Skill-Based Fellows, or Community Ambassadors—with training, real projects, and a Certificate of Service.',
  },
];

const TRACK_ICONS = [Users, Briefcase, Megaphone];
const TRACK_TONES: IconTone[] = ['teal', 'gold', 'terracotta'];

const JOIN_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'join-hero-1',
    eyebrow: 'JOIN US',
    headline: 'Good things happen when people',
    highlight: 'show up together.',
    subcopy:
      'Join The Kismet Volunteer Corps, become a Founding Member, or start a giving circle with friends.',
    photoKey: 'joinHero1',
    primaryCta: { label: 'Join Volunteer Corps', href: '#volunteer-corps' },
    secondaryCta: { label: 'Sign Up Below', href: '#join-form' },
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
    eyebrow: 'VOLUNTEER CORPS',
    headline: 'Organized service that turns care',
    highlight: 'into lasting impact.',
    subcopy:
      'Serve through Outreach Teams, Skill-Based Fellows, or Community Ambassadors—starting from four hours a month.',
    photoKey: 'joinHero3',
    primaryCta: { label: 'Explore Volunteer Corps', href: '#volunteer-corps' },
    secondaryCta: { label: 'Gallery', href: '/gallery' },
    tabTitle: 'Volunteer Corps',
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
                Join our founding community or step into The Kismet Volunteer Corps today—and get
                early access when our interactive Member, Donor, and Partner Portal opens.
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

        <div className="kgf-container relative z-10 space-y-16">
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

          {/* Dedicated Spotlight: The Kismet Volunteer Corps */}
          <div
            id="volunteer-corps"
            className="scroll-mt-24 kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-7 sm:p-11 lg:p-12 space-y-10 shadow-[0_22px_56px_-28px_rgba(24,36,75,0.24)]"
          >
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DDD6C7]">
              <div className="max-w-3xl space-y-3.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="kgf-label-strip">{VOLUNTEER_CORPS_META.eyebrow}</span>
                  <span className="rounded-full bg-[#E5F0EE] border border-[#1F6E66]/20 px-3 py-1 font-data text-[11px] font-semibold text-[#1F6E66]">
                    {VOLUNTEER_CORPS_META.sdgBadge}
                  </span>
                </div>
                <h2 className="font-editorial text-[clamp(2.2rem,4.4vw,3.55rem)] font-bold text-[#18244B] leading-[1.04]">
                  {VOLUNTEER_CORPS_META.name}
                </h2>
                <p className="font-editorial text-xl sm:text-2xl italic font-semibold text-[#1F6E66]">
                  {VOLUNTEER_CORPS_META.subheadline}
                </p>
                <p className="text-base sm:text-[1.08rem] text-[#46516F] leading-relaxed">
                  {VOLUNTEER_CORPS_META.intro}
                </p>
              </div>
              <a href="#join-form" className="kgf-cta-primary shrink-0 self-start lg:self-end !min-h-[50px]">
                <span>{VOLUNTEER_CORPS_META.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* 3 Organized Service Tracks */}
            <div className="space-y-4">
              <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#9A6C13]">
                How You Serve · Three Organized Tracks
              </p>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {VOLUNTEER_CORPS_TRACKS.map((track, idx) => {
                  const Icon = TRACK_ICONS[idx % TRACK_ICONS.length];
                  return (
                    <div
                      key={track.id}
                      className="rounded-2xl bg-[#F6F2EA] border border-[#DDD6C7] p-6 sm:p-7 flex flex-col justify-between gap-4"
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between gap-3">
                          <ShiningIcon
                            icon={Icon}
                            tone={TRACK_TONES[idx % TRACK_TONES.length]}
                            size="sm"
                          />
                          <span className="font-data text-xs font-semibold text-[#9A6C13]">
                            {track.index} · {track.badge}
                          </span>
                        </div>
                        <h3 className="font-editorial text-2xl font-bold text-[#18244B]">
                          {track.title}
                        </h3>
                        <p className="text-sm sm:text-[0.98rem] text-[#46516F] leading-relaxed">
                          {track.summary}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Learn · Serve · Lead Growth Path & Member Benefits */}
            <div className="rounded-3xl bg-[#18244B] p-7 sm:p-9 text-[#F6F2EA] space-y-7">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#F6F2EA]/14">
                <div className="flex items-center gap-3">
                  <ShiningIcon icon={Award} tone="gold" size="sm" />
                  <div>
                    <p className="font-data text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D8A63B]">
                      Why Join · Growth &amp; Recognition
                    </p>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#F6F2EA]">
                      Learn. Serve. Lead.
                    </h3>
                  </div>
                </div>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#101936] border border-[#D8A63B]/40 px-4 py-1.5 font-data text-xs font-semibold text-[#D8A63B] self-start sm:self-center">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Certificate of Service Included</span>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {VOLUNTEER_CORPS_GROWTH_STEPS.map((step) => (
                  <div key={step.step} className="space-y-2">
                    <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#D8A63B]">
                      {step.step} · {step.verb}
                    </p>
                    <h4 className="font-editorial text-2xl font-semibold text-[#F6F2EA]">
                      {step.title}
                    </h4>
                    <p className="text-sm sm:text-[0.96rem] text-[#F6F2EA]/84 leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#F6F2EA]/14 text-xs text-[#F6F2EA]/80">
                <span>
                  <strong className="text-[#F6F2EA]">Commitment:</strong>{' '}
                  {VOLUNTEER_CORPS_META.commitment}
                </span>
                <a
                  href="#join-form"
                  className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#D8A63B] hover:underline"
                >
                  <span>Apply below now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          <div id="join-form" className="scroll-mt-24 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7 min-w-0">
              <PreLaunchConciergeForm
                title="Sign Up to Join Kismet"
                subtitle="Choose your Kismet Volunteer Corps track or founding membership pathway below and our Lagos community desk will follow up."
                subjectPrefix="Join Kismet & Volunteer Corps Sign-Up"
                submitLabel="Submit Sign-Up"
                accentPrimary
                fields={[
                  { name: 'fullName', label: 'Your Full Name', type: 'text', required: true, placeholder: 'Kemi Afolabi' },
                  { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
                  {
                    name: 'track',
                    label: 'How You Want to Join',
                    type: 'select',
                    required: true,
                    options: [...VOLUNTEER_CORPS_JOIN_OPTIONS],
                  },
                  { name: 'city', label: 'City & Country', type: 'text', required: true, placeholder: 'Lagos / Abuja / London / Toronto' },
                  {
                    name: 'interest',
                    label: 'Skills, availability, or pillar of interest (Optional)',
                    type: 'textarea',
                    placeholder: 'e.g., Weekends in Lagos — healthcare outreach, digital skills mentorship, bookkeeping, solar tech, or campus ambassadorship.',
                  },
                ]}
              />
            </div>

            <aside className="lg:col-span-5 kgf-paper-ivory group rounded-3xl border border-[#DDD6C7] p-8 sm:p-9 space-y-5 shadow-[0_20px_48px_-28px_rgba(24,36,75,0.2)]">
              <div className="flex items-center gap-3">
                <ShiningIcon icon={Sparkles} tone="teal" size="sm" />
                <span className="font-data text-xs font-semibold uppercase tracking-wider text-[#1F6E66]">
                  Coming Soon: Member &amp; Corps Portal
                </span>
              </div>
              <h3 className="font-editorial text-3xl font-bold text-[#18244B]">
                One home for receipts, pledges &amp; Volunteer Corps cohorts.
              </h3>
              <p className="text-[0.98rem] sm:text-[1.04rem] text-[#46516F] leading-relaxed">
                Every Founding Member and Volunteer Corps sign-up receives priority access to our
                upcoming portal—where supporters can follow funded pillars, access service
                certificates, and coordinate outreach schedules in one place.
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
