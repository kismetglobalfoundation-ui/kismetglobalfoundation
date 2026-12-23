import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Donor Acceptance & Ethical Funding Policy',
  description:
    'Kismet Global Foundation’s 20% single-donor independence cap, ethical screening rules, and transparent gift governance.',
  path: '/governance/donor-acceptance-policy',
});

export default function DonorAcceptancePolicyPage() {
  return (
    <article className="kgf-paper-surface">
      <section className="kgf-paper-surface relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-24">
        <BrushWashBackdrop variant="warm" />
        <div className="kgf-container relative z-10 max-w-4xl space-y-5">
          <p className="font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#1F6E66]">
            Governance Charter · Institutional Independence
          </p>
          <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-[#18244B] leading-[1.02]">
            Donor Acceptance &amp; Ethical Funding Policy
          </h1>
          <p className="text-lg sm:text-[1.2rem] text-[#46516F] leading-[1.68]">
            How Kismet Global Foundation protects community independence, ensures clean funding sources,
            and prevents any single donor from controlling our mission.
          </p>
        </div>
      </section>

      {/* Hand-Painted Gold Hard Rules Wall with Rough Torn Edges */}
      <section className="kgf-paint-gold relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <RoughPaperEdge position="bottom" tone="parchment" seed={2} />
        <img
          src="/textures/splash-brush-sweep.webp"
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-20 -right-24 w-[440px] sm:w-[600px] h-auto opacity-42 rotate-12"
        />

        <div className="kgf-container relative z-10 max-w-5xl">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="kgf-paper-surface rounded-3xl border border-[#FFFFFF]/90 p-7 sm:p-8 shadow-[0_22px_50px_-24px_rgba(16,25,54,0.34)]">
              <p className="font-data text-xs font-semibold uppercase tracking-wider text-[#1F6E66]">
                Hard Rule 01
              </p>
              <p className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#18244B]">
                20% Cap
              </p>
              <p className="mt-3 text-[0.98rem] sm:text-[1.04rem] text-[#46516F] leading-relaxed">
                Once past initial seed formation, no single donor or institution may exceed 20% of annual
                operating funding without Board-ratified sunset safeguards.
              </p>
            </div>
            <div className="kgf-paper-surface rounded-3xl border border-[#FFFFFF]/90 p-7 sm:p-8 shadow-[0_22px_50px_-24px_rgba(16,25,54,0.34)]">
              <p className="font-data text-xs font-semibold uppercase tracking-wider text-[#1F6E66]">
                Hard Rule 02
              </p>
              <p className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#18244B]">
                Zero Strings
              </p>
              <p className="mt-3 text-[0.98rem] sm:text-[1.04rem] text-[#46516F] leading-relaxed">
                No sponsor can require political endorsement, humiliating photo-ops, or commercial lock-in
                for local communities or learners.
              </p>
            </div>
            <div className="kgf-paper-surface rounded-3xl border border-[#FFFFFF]/90 p-7 sm:p-8 shadow-[0_22px_50px_-24px_rgba(16,25,54,0.34)]">
              <p className="font-data text-xs font-semibold uppercase tracking-wider text-[#1F6E66]">
                Hard Rule 03
              </p>
              <p className="mt-2 font-editorial text-3xl sm:text-4xl font-bold text-[#18244B]">
                Clean KYC
              </p>
              <p className="mt-3 text-[0.98rem] sm:text-[1.04rem] text-[#46516F] leading-relaxed">
                Every major institutional gift undergoes basic sanctions, AML, and conflict-of-interest
                review prior to acceptance.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="kgf-paper-surface relative overflow-hidden py-20 md:py-28">
        <BrushWashBackdrop variant="teal" className="opacity-45" />
        <div className="kgf-container relative z-10 max-w-4xl">
          <div className="kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-8 sm:p-11 space-y-5 shadow-[0_20px_50px_-28px_rgba(24,36,75,0.2)]">
            <h2 className="font-editorial text-3xl font-bold text-[#18244B]">Sources We Decline</h2>
            <p className="text-[1.04rem] sm:text-[1.125rem] text-[#46516F] leading-[1.74]">
              Kismet Global Foundation declines gifts tied to illegal proceeds, predatory lending,
              weapons, tobacco, environmental destruction contradicting our Clean Energy pillar, or
              partisan electoral campaigns. The Board of Trustees retains final authority to decline
              or return any gift that conflicts with our Majority Global South governance charter.
            </p>
            <p className="pt-2">
              <Link
                href="/about#compliance-vault"
                className="font-ui text-base font-extrabold text-[#1F6E66] underline underline-offset-4"
              >
                ← Return to the Compliance &amp; Audit Vault
              </Link>
            </p>
          </div>
        </div>
      </section>
    </article>
  );
}
