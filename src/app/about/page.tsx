import { Lock, ShieldAlert, CheckCircle2, Users, ShieldCheck, Globe2, HandHeart, Sparkles, Download } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/data/site-config';
import { BOARD_SEATS, CORE_VALUES } from '@/data/governance';
import { ComplianceVault } from '@/components/governance/ComplianceVault';
import { FounderStorySection } from '@/components/about/FounderStorySection';
import { TeamSection } from '@/components/about/TeamSection';
import {
  EditorialSlider,
  StackedPhotoCollage,
  type EditorialSlide,
} from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'About & Governance',
  description:
    "Our mandate, Obinna Ezeala's founder story, our founding leadership and Lagos support team, core values, Majority Global South Board Charter, and public governance records.",
  path: '/about',
});

const ABOUT_JUMP_LINKS = [
  { num: '01', label: 'Our Mandate', href: '#story' },
  { num: '02', label: "Founder's Story", href: '#founder-story' },
  { num: '03', label: 'Our Team', href: '#team' },
  { num: '04', label: 'Core Values', href: '#values' },
  { num: '05', label: 'Board Charter', href: '#board' },
  { num: '06', label: 'Open Records', href: '#compliance-vault' },
  { num: '07', label: 'Safe Reporting', href: '#whistleblower' },
] as const;

const VALUE_ICONS = [
  { icon: HandHeart, tone: 'terracotta' as IconTone },
  { icon: ShieldCheck, tone: 'teal' as IconTone },
  { icon: Globe2, tone: 'indigo' as IconTone },
  { icon: Sparkles, tone: 'gold' as IconTone },
];

const GOVERNANCE_SLIDES: EditorialSlide[] = [
  {
    id: 'global-south-board',
    tag: 'Board Charter',
    meta: '60%+ Regional Representation',
    title: 'Decisions made close to the communities we serve.',
    description:
      'Our founding charter requires at least 60% of Board seats to be held by leaders rooted in Africa and the Global South—ensuring program priorities reflect lived local reality.',
    photoKey: 'aboutGov1',
    href: '#board',
    ctaLabel: 'View Board Charter',
    accentHex: '#1F6E66',
  },
  {
    id: 'donor-independence',
    tag: 'Ethical Giving',
    meta: '20% Single-Donor Independence Cap',
    title: 'No single funder can ever steer our community agenda.',
    description:
      'Kismet maintains a strict 20% single-donor cap on annual operating support and enforces a clear Ethical Gift Acceptance Policy to keep our mission fiercely independent.',
    photoKey: 'aboutGov2',
    href: '/governance/donor-acceptance-policy',
    ctaLabel: 'Read Donor Policy',
    accentHex: '#18244B',
  },
  {
    id: 'open-audits',
    tag: 'Open Books',
    meta: 'Plain-English Annual Disclosures',
    title: 'Publishing both breakthroughs and honest lessons learned.',
    description:
      'Every ratified policy, statutory registration record, and annual external financial audit will live in our open Public Governance Library—written clearly without corporate jargon.',
    photoKey: 'aboutGov3',
    href: '#compliance-vault',
    ctaLabel: 'Inspect Public Records',
    accentHex: '#C85A17',
  },
];

const ABOUT_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'about-hero-1',
    eyebrow: 'WHO WE ARE',
    headline: 'Led close to the people',
    highlight: 'we serve.',
    subcopy:
      'We build real local opportunity instead of quick handouts—with a local Board and open books.',
    photoKey: 'aboutHero1',
    primaryCta: { label: "Founder's Story", href: '#founder-story' },
    secondaryCta: { label: 'Meet Our Team', href: '#team' },
    tabTitle: 'Who We Are',
  },
  {
    id: 'about-hero-2',
    eyebrow: 'OPEN BOOKS',
    headline: '20% donor limit and plain',
    highlight: 'annual audits.',
    subcopy:
      'Every policy, registration filing, and audit publishes here in clear everyday English.',
    photoKey: 'aboutHero2',
    primaryCta: { label: 'Ethical Giving', href: '/governance/donor-acceptance-policy' },
    secondaryCta: { label: 'Safe Reporting', href: '#whistleblower' },
    tabTitle: 'Open Books',
  },
  {
    id: 'about-hero-3',
    eyebrow: 'DIGNITY FIRST',
    headline: 'Working beside neighbors—never',
    highlight: 'above them.',
    subcopy:
      'No staged charity photos. Just honest multi-year teamwork built on respect.',
    photoKey: 'aboutHero3',
    primaryCta: { label: 'Join Us', href: '/join' },
    secondaryCta: { label: 'What We Do', href: '/programs' },
    tabTitle: 'Dignity First',
  },
];

export default function AboutPage() {
  return (
    <div className="kgf-paper-surface">
      <div
        data-st-01="parallax"
        data-st-y="90"
        data-st-opacity="0.28"
        data-st-overlay="#101936"
        className="relative z-[1]"
      >
        <FullBleedHeroCarousel variant="page" slides={ABOUT_HERO_SLIDES} />
      </div>

      {/* On-Page Section Jump Bar */}
      <nav
        aria-label="About Us sections"
        className="kgf-paper-ivory relative z-[3] border-b border-[#DDD6C7]"
      >
        <div className="kgf-container py-4">
          <ul className="flex items-center gap-2.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {ABOUT_JUMP_LINKS.map((item) => (
              <li key={item.href} className="shrink-0">
                <a
                  href={item.href}
                  className="group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#DDD6C7] bg-[#F6F2EA] px-4 py-2 font-ui text-[13px] font-bold text-[#18244B] hover:border-[#D8A63B] hover:bg-[#18244B] hover:text-[#F6F2EA] transition-colors whitespace-nowrap"
                >
                  <span className="font-data text-[11px] font-semibold text-[#1F6E66] group-hover:text-[#D8A63B] transition-colors">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Warm Ed Sheeran Sketchy-Brush Story + Stacked Documentary Collage */}
      <section id="story" className="kgf-paper-surface scroll-mt-28 relative z-[2] pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
        <BrushWashBackdrop variant="warm" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6 min-w-0">
              <span className="kgf-label-strip">OUR MANDATE</span>
              <h2 className="font-editorial text-[clamp(2.25rem,4.7vw,3.9rem)] font-bold text-[#18244B] leading-[1.04] text-balance">
                {SITE_CONFIG.vision}
              </h2>
              <p className="font-editorial text-xl sm:text-2xl italic font-semibold text-[#1F6E66]">
                {SITE_CONFIG.primaryTagline}.{' '}
                <span className="text-[#9A6C13] not-italic font-ui text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] ml-1">
                  {SITE_CONFIG.supportingTagline}
                </span>
              </p>
              <p className="text-lg sm:text-[1.22rem] text-[#46516F] leading-[1.68]">
                {SITE_CONFIG.mission} Based in Lagos, Nigeria, Kismet Global Foundation aligns its
                work across Africa and the Global South with the United Nations Sustainable
                Development Goals (SDGs), building practical local pathways so families gain steady
                livelihoods, healthier homes, and lasting dignity.
              </p>
              <p className="text-[0.98rem] sm:text-base text-[#46516F] pt-4 border-t border-[#DDD6C7] leading-relaxed">
                {SITE_CONFIG.cacStatusCopy}
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.organizationalProfilePdf}
                  download
                  className="kgf-btn-indigo !min-h-[48px]"
                >
                  <Download className="h-4 w-4 text-[#D8A63B]" aria-hidden="true" />
                  <span>Download Organizational Profile (10-Page PDF)</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 min-w-0">
              <StackedPhotoCollage
                photos={[
                  { photoKey: 'aboutStack1', tag: 'Our People', caption: 'Listening first, building side-by-side' },
                  { photoKey: 'aboutStack2', tag: 'Lagos HQ', caption: 'Rooted in vibrant neighborhood enterprise' },
                  { photoKey: 'aboutStack3', tag: 'Dignity First', caption: 'Celebrating community-led prosperity' },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Grassroots Founder's Story */}
      <FounderStorySection />

      {/* Founding Leadership & Lagos Support Team */}
      <TeamSection />

      {/* Core Values Hand-Painted Savanna Teal Wall with Rough Torn Paper Edges */}
      <section id="values" className="kgf-paint-teal scroll-mt-28 relative overflow-hidden py-24 md:py-32 text-[#F6F2EA]">
        <RoughPaperEdge position="top" tone="parchment" />
        <RoughPaperEdge position="bottom" tone="parchment" />
        <img
          src="/textures/splash-brush-sweep.webp"
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-20 -right-24 w-[440px] sm:w-[620px] h-auto opacity-30 mix-blend-screen rotate-12"
        />

        <div className="kgf-container relative z-10">
          <div className="max-w-2xl mb-14 space-y-3">
            <p className="font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#F3C969]">
              HOW WE WORK
            </p>
            <h2 className="kgf-teal-wall-ink font-editorial text-[clamp(2.25rem,4.5vw,3.55rem)] font-bold text-[#F6F2EA] leading-[1.04]">
              Four commitments we hold ourselves to.
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => {
              const iconMeta = VALUE_ICONS[idx % VALUE_ICONS.length];
              return (
                <div
                  key={val.index}
                  className="kgf-card-lift kgf-paper-surface group rounded-3xl border border-[#FFFFFF]/85 p-7 sm:p-8 space-y-4 shadow-[0_24px_52px_-24px_rgba(16,25,54,0.42)]"
                >
                  <div className="flex items-center justify-between">
                    <ShiningIcon icon={iconMeta.icon} tone={iconMeta.tone} size="md" />
                    <span className="font-data text-xs font-bold text-[#1F6E66]">{val.index}</span>
                  </div>
                  <h3 className="font-editorial text-2xl sm:text-[1.65rem] font-bold text-[#18244B]">
                    {val.title}
                  </h3>
                  <p className="text-[0.98rem] sm:text-[1.03rem] text-[#46516F] leading-relaxed">
                    {val.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive Governance & Independence Slider */}
      <EditorialSlider
        eyebrow="Accountability By Design"
        heading="How we protect community trust from day one."
        slides={GOVERNANCE_SLIDES}
        surface="light"
      />

      {/* Board of Trustees Charter */}
      <section id="board" className="kgf-paper-ivory scroll-mt-28 relative overflow-hidden py-24 md:py-32">
        <RoughPaperEdge position="top" tone="parchment" />
        <BrushWashBackdrop variant="gold" className="opacity-55" />
        <div className="kgf-container relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#1F6E66]">
                GOVERNANCE CHARTER
              </p>
              <h2 className="font-editorial text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold text-[#18244B] leading-[1.05]">
                Inaugural Board of Trustees
              </h2>
              <p className="text-base sm:text-[1.125rem] text-[#46516F] leading-relaxed">
                Our founding Board seats are currently finalizing formal appointment and registration.
                Full trustee profiles and annual disclosures will be published here upon ratification.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#1F6E66] px-5 py-3 font-ui text-[13px] font-bold text-[#FFFFFF] self-start shadow-sm">
              <Users className="h-4 w-4" aria-hidden="true" />
              <span>60%+ Global South Majority Charter</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {BOARD_SEATS.map((seat) => (
              <article
                key={seat.id}
                className="kgf-card-lift kgf-paper-surface rounded-3xl border border-[#DDD6C7]/90 p-7 sm:p-8 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <span className="inline-block rounded-full bg-[#FFFFFF] border border-[#DDD6C7] px-3.5 py-1 font-ui text-xs font-extrabold text-[#1F6E66]">
                    {seat.regionTag}
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-[1.65rem] font-bold text-[#18244B]">
                    {seat.seatLabel}
                  </h3>
                  <p className="text-[0.98rem] sm:text-[1.02rem] text-[#46516F] leading-relaxed">
                    {seat.mandate}
                  </p>
                </div>
                <p className="pt-3.5 border-t border-[#DDD6C7] font-ui text-xs sm:text-[13px] font-bold text-[#9A6C13]">
                  {seat.occupantName ?? 'Appointment Underway'}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Public Governance Library */}
      <section id="compliance-vault" className="kgf-paper-warm scroll-mt-28 relative overflow-hidden py-24 md:py-32">
        <RoughPaperEdge position="top" tone="ivory" />
        <div className="kgf-container relative z-10">
          <div className="max-w-2xl mb-10 space-y-3">
            <p className="font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#1F6E66]">
              OPEN PUBLIC RECORDS
            </p>
            <h2 className="font-editorial text-[clamp(2.25rem,4.5vw,3.5rem)] font-bold text-[#18244B] leading-[1.05]">
              Policies, Filings &amp; Audits
            </h2>
            <p className="text-base sm:text-[1.125rem] text-[#46516F] leading-relaxed">
              Every ratified policy, registration filing, and annual financial audit lives right here
              in clear, everyday English.
            </p>
          </div>
          <ComplianceVault />
        </div>
      </section>

      {/* Confidential Oversight */}
      <section id="whistleblower" className="kgf-paper-surface scroll-mt-28 relative overflow-hidden py-24 md:py-32">
        <RoughPaperEdge position="top" tone="warm" />
        <BrushWashBackdrop variant="warm" className="opacity-70" />
        <div className="kgf-container relative z-10 max-w-4xl">
          <div className="group rounded-3xl bg-[#18244B] p-8 sm:p-12 text-[#F6F2EA] space-y-6 shadow-[0_24px_56px_-26px_rgba(16,25,54,0.5)]">
            <div className="flex items-center gap-4">
              <ShiningIcon icon={Lock} tone="gold" size="md" />
              <h2 className="font-editorial text-3xl sm:text-4xl font-semibold">
                Confidential Oversight &amp; Safe Reporting
              </h2>
            </div>

            <p className="text-base sm:text-[1.125rem] text-[#F6F2EA]/88 leading-relaxed">
              Anyone working with or served by Kismet Global Foundation deserves a safe, anonymous way
              to raise concerns about misuse of funds, safeguarding, or unfair treatment. Our dedicated
              encrypted reporting portal launches alongside our inaugural Audit Committee—with zero
              tracking and complete protection against retaliation.
            </p>

            <div className="rounded-2xl bg-[#101936] p-5 sm:p-6 flex items-start gap-3.5">
              <ShieldAlert className="h-5 w-5 text-[#D8A63B] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-[0.98rem] sm:text-base text-[#F6F2EA]/88 leading-relaxed">
                <strong>Protecting your safety:</strong> Never share confidential complaints over
                WhatsApp, social media messages, or website chat bubbles. This page intentionally
                carries zero chat widgets or analytics trackers.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-[0.98rem] sm:text-base text-[#F6F2EA]/88 pt-2">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />
                <span>Zero retaliation against good-faith reporters</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />
                <span>Reviewed solely by the Independent Audit Committee</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
