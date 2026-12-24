import { Briefcase, MapPin, Calendar, Users, Compass, Sparkles } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/data/site-config';
import { PreLaunchConciergeForm } from '@/components/shared/PreLaunchConciergeForm';
import { ParallaxPhoto } from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Careers & Fellowships',
  description:
    'Join the founding team at Kismet Global Foundation in Lagos or remotely—leadership roles, fellowships, and open expressions of interest.',
  path: '/careers',
});

const OPPORTUNITIES = [
  {
    icon: Briefcase,
    tone: 'indigo' as IconTone,
    type: 'Founding Leadership Search',
    title: 'Executive Director / Head of Operations',
    location: 'Lagos, Nigeria (Hybrid)',
    summary:
      'Lead day-to-day execution, local partner onboarding, governance filings, and Year-One pilot delivery alongside our Inaugural Board of Trustees.',
  },
  {
    icon: Users,
    tone: 'teal' as IconTone,
    type: 'Program Track',
    title: 'Programs & Local Partnerships Lead',
    location: 'Lagos, Nigeria',
    summary:
      'Vet and support Nigerian vocational schools, community clinics, microfinance lenders, and solar cooperatives across our six core pillars.',
  },
  {
    icon: Compass,
    tone: 'gold' as IconTone,
    type: 'Kismet Lab Fellowship',
    title: 'Monitoring, Evidence & Learning Fellow',
    location: 'Lagos or Remote (Africa)',
    summary:
      'Design lightweight, honest outcome baselines and author clear community briefs for Kismet Lab.',
  },
  {
    icon: Sparkles,
    tone: 'terracotta' as IconTone,
    type: 'Community & Story',
    title: 'Documentary Storyteller & Community Coordinator',
    location: 'Lagos, Nigeria',
    summary:
      'Champion zero-savior storytelling, coordinate informed-consent local photography, and grow our pan-African community channels.',
  },
];

const CAREERS_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'car-hero-1',
    eyebrow: 'WORK WITH US',
    headline: 'Help build Kismet from',
    highlight: 'day one.',
    subcopy:
      'We want practical doers, good listeners, and honest storytellers ready to build real local impact.',
    photoKey: 'careersHero1',
    primaryCta: { label: 'Say Hello', href: '#express-interest' },
    secondaryCta: { label: 'About Us', href: '/about' },
    tabTitle: 'Join the Team',
  },
  {
    id: 'car-hero-2',
    eyebrow: 'KISMET LAB',
    headline: 'Turn real community lessons into',
    highlight: 'open guides.',
    subcopy:
      'Measure what actually helps families and write clear guides anyone can use.',
    photoKey: 'careersHero2',
    primaryCta: { label: 'Kismet Lab', href: '/programs/kismet-lab' },
    secondaryCta: { label: 'Apply Below', href: '#express-interest' },
    tabTitle: 'Fellowships',
  },
  {
    id: 'car-hero-3',
    eyebrow: 'IN THE COMMUNITY',
    headline: 'Work side by side with',
    highlight: 'local leaders.',
    subcopy:
      'Back local workshops, clinics, women-led shops, and solar teams right where they work.',
    photoKey: 'careersHero3',
    primaryCta: { label: 'See Open Roles', href: '#express-interest' },
    secondaryCta: { label: 'Schedule a Call', href: '/contact' },
    tabTitle: 'Community Work',
  },
];

export default function CareersPage() {
  return (
    <div className="kgf-paper-surface">
      <FullBleedHeroCarousel variant="page" slides={CAREERS_HERO_SLIDES} />

      <section className="kgf-paper-surface relative pt-16 pb-16 md:pt-24 md:pb-24 overflow-hidden">
        <BrushWashBackdrop variant="teal" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5 min-w-0">
              <span className="kgf-label-strip">OPEN ROLES</span>
              <h2 className="font-editorial text-[clamp(2.2rem,4.6vw,3.85rem)] font-bold text-[#18244B] leading-[1.03] text-balance">
                Build a different kind of foundation—from the ground up.
              </h2>
              <p className="text-lg sm:text-[1.18rem] text-[#46516F] leading-[1.68]">
                We are looking for practical builders, community listeners, financial stewards, and
                storytellers who care deeply about dignity, honest numbers, and real African
                execution.
              </p>
              <div className="pt-2">
                <a
                  href={SITE_CONFIG.calcomUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="kgf-btn-outline"
                >
                  <Calendar className="h-4 w-4 text-[#1F6E66]" aria-hidden="true" />
                  <span>Book an Intro Chat</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 min-w-0">
              <ParallaxPhoto
                photoKey="careersParallax"
                caption="Practical builders & community stewards working side by side"
                aspect="16/10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Painted Golden Ochre Roles Wall with Rough Torn Edges */}
      <section className="kgf-paint-gold relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <RoughPaperEdge position="bottom" tone="parchment" seed={2} />
        <img
          src="/textures/splash-brush-sweep.webp"
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-20 -right-24 w-[440px] sm:w-[620px] h-auto opacity-42 rotate-12"
        />

        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {OPPORTUNITIES.map((role) => (
              <article
                key={role.title}
                className="kgf-card-lift kgf-paper-surface group rounded-3xl border border-[#FFFFFF]/90 p-7 sm:p-9 flex flex-col justify-between gap-5 shadow-[0_22px_50px_-24px_rgba(16,25,54,0.34)]"
              >
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <ShiningIcon icon={role.icon} tone={role.tone} size="sm" />
                      <span className="rounded-full bg-[#E5F0EE] px-3.5 py-1 font-ui text-xs font-extrabold text-[#1F6E66]">
                        {role.type}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 font-ui text-xs font-semibold text-[#46516F]">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {role.location}
                    </span>
                  </div>
                  <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B]">
                    {role.title}
                  </h2>
                  <p className="text-[0.98rem] sm:text-[1.04rem] text-[#46516F] leading-relaxed">
                    {role.summary}
                  </p>
                </div>
                <a
                  href="#express-interest"
                  className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#18244B] hover:text-[#1F6E66]"
                >
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <span>Express Interest Below →</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="express-interest" className="kgf-paper-surface relative overflow-hidden py-20 md:py-28">
        <BrushWashBackdrop variant="warm" className="opacity-65" />
        <div className="kgf-container relative z-10 max-w-3xl mx-auto">
          <PreLaunchConciergeForm
            title="Introduce Yourself to Our Hiring Desk"
            subtitle="Share your background and the role or fellowship you are interested in. We review every introduction with care."
            subjectPrefix="Careers & Fellowship Interest"
            submitLabel="Send Introduction"
            fields={[
              { name: 'fullName', label: 'Full Name', type: 'text', required: true, placeholder: 'Damilola Adewale' },
              { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
              {
                name: 'role',
                label: 'Role or Fellowship of Interest',
                type: 'select',
                required: true,
                options: [...OPPORTUNITIES.map((o) => o.title), 'General Expression of Interest'],
              },
              { name: 'portfolio', label: 'LinkedIn / Portfolio Link (Optional)', type: 'text', placeholder: 'https://linkedin.com/in/...' },
              {
                name: 'note',
                label: 'Why Kismet & What You Have Built',
                type: 'textarea',
                required: true,
                placeholder: 'Tell us briefly about real projects or communities you have helped grow.',
              },
            ]}
          />
        </div>
      </section>
    </div>
  );
}
