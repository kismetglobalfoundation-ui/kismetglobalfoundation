import Link from 'next/link';
import { CheckCircle2, Briefcase, Coins, Users, Compass } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { PreLaunchConciergeForm } from '@/components/shared/PreLaunchConciergeForm';
import { ParallaxPhoto } from '@/components/motion/GsapMotionPrimitives';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Apply for Programs',
  description:
    'Simple, plain-English eligibility criteria before applying to Kismet Global Foundation programs—always 100% free to apply.',
  path: '/apply',
});

const TRACKS = [
  {
    icon: Briefcase,
    tone: 'teal' as IconTone,
    color: '#1F6E66',
    title: 'Skills to Work (Learners & Apprentices)',
    eligibility: [
      'Young adults (18–35) and women across Nigeria and partner regions.',
      'Ready to commit to a hands-on technical, digital, or trade track.',
      'Always 100% free—Kismet never charges an application fee.',
    ],
  },
  {
    icon: Coins,
    tone: 'gold' as IconTone,
    color: '#D8A63B',
    title: 'Capital Access (Small Business Owners)',
    eligibility: [
      'Active market traders, makers, and small businesses (6+ months operating).',
      'At least half of all backing reserved for women-led businesses.',
      'Delivered fairly through vetted local community lenders.',
    ],
  },
  {
    icon: Users,
    tone: 'indigo' as IconTone,
    color: '#18244B',
    title: 'Local Community Partners',
    eligibility: [
      'Registered local nonprofits, clinics, schools, solar hubs, or farm cooperatives.',
      'Committed to clear budgets and community safeguarding.',
    ],
  },
  {
    icon: Compass,
    tone: 'terracotta' as IconTone,
    color: '#C85A17',
    title: 'Open Window (Neighborhood Ideas)',
    eligibility: [
      'Resident-led local ideas solving an urgent community gap.',
      'Short, plain-English proposals—no grant-writing jargon required.',
    ],
  },
];

export default function ApplyPage() {
  return (
    <div className="kgf-paper-surface">
      <section className="kgf-paper-surface relative overflow-hidden pt-12 pb-20 md:pt-18 md:pb-24">
        <BrushWashBackdrop variant="teal" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5 min-w-0">
              <span className="kgf-label-strip">APPLY · ALWAYS FREE</span>
              <h1 className="font-editorial text-[clamp(2.35rem,5.2vw,4.25rem)] font-bold text-[#18244B] leading-[1.02] text-balance">
                Simple eligibility—before you fill out a single form.
              </h1>
              <p className="text-lg sm:text-[1.2rem] text-[#46516F] leading-[1.68]">
                Our first formal application cohorts open right after founding registration wraps
                up. Check which track fits you below and sign up to be notified first when doors
                open.
              </p>
            </div>
            <div className="lg:col-span-6 min-w-0">
              <ParallaxPhoto
                photoKey="applyHero"
                caption="Open-door cohorts—always 100% free to apply"
                aspect="16/10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Painted Golden Ochre Eligibility Wall with Rough Torn Edges */}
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
            {TRACKS.map((t) => (
              <div
                key={t.title}
                className="kgf-card-lift kgf-paper-surface group rounded-3xl border border-[#FFFFFF]/90 p-7 sm:p-9 space-y-4 shadow-[0_22px_50px_-24px_rgba(16,25,54,0.34)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <ShiningIcon icon={t.icon} tone={t.tone} size="md" />
                  <div className="h-2 w-12 rounded-full" style={{ backgroundColor: t.color }} aria-hidden="true" />
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B]">
                  {t.title}
                </h2>
                <ul className="space-y-3 text-[0.98rem] sm:text-[1.04rem] text-[#46516F]">
                  {t.eligibility.map((line, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-5 w-5 text-[#1F6E66] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="kgf-paper-surface relative overflow-hidden py-20 md:py-28">
        <BrushWashBackdrop variant="warm" className="opacity-65" />
        <div className="kgf-container relative z-10 space-y-10">
          <PreLaunchConciergeForm
            title="Get Notified First When Applications Open"
            subtitle="Leave your name, email, and track below—no ID numbers or financial documents needed today."
            subjectPrefix="Early Application Alert"
            submitLabel="Notify Me When Applications Open"
            fields={[
              { name: 'fullName', label: 'Your Name', type: 'text', required: true, placeholder: 'Ngozi Eze' },
              { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
              {
                name: 'track',
                label: 'Program Track',
                type: 'select',
                required: true,
                options: TRACKS.map((t) => t.title),
              },
              { name: 'stateCity', label: 'State / City', type: 'text', required: true, placeholder: 'Lagos State, Nigeria' },
              {
                name: 'summary',
                label: 'Short Note on What You Hope to Build (Optional)',
                type: 'textarea',
                placeholder: 'Two or three sentences in everyday English.',
              },
            ]}
          />

          <p className="text-center text-base text-[#46516F]">
            Still have a question?{' '}
            <Link href="/faq" className="font-ui font-extrabold text-[#1F6E66] underline">
              Visit our Questions &amp; Answers
            </Link>
          </p>
        </div>
      </section>
    </div>
  );
}
