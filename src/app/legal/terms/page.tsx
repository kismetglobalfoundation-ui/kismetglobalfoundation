import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/data/site-config';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Terms of Use',
  description: 'Simple, plain-English terms of use for kismetglobalfoundation.org.',
  path: '/legal/terms',
});

export default function TermsPage() {
  return (
    <article className="kgf-paper-surface">
      <section className="kgf-paper-surface relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-24">
        <BrushWashBackdrop variant="gold" />
        <div className="kgf-container relative z-10 max-w-4xl space-y-5">
          <span className="kgf-label-strip">WEBSITE TERMS</span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-[#18244B] leading-[1.02]">
            Terms of Use
          </h1>
          <p className="text-lg sm:text-[1.2rem] text-[#46516F] leading-[1.68]">
            Clear, everyday guidelines for using {SITE_CONFIG.canonicalDomain}.
          </p>
        </div>
      </section>

      <section className="kgf-paper-warm relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={2} />
        <BrushWashBackdrop variant="warm" className="opacity-55" />

        <div className="kgf-container relative z-10 max-w-4xl">
          <div className="kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-8 sm:p-11 space-y-8 shadow-[0_20px_50px_-28px_rgba(24,36,75,0.2)]">
            <section className="space-y-3.5 text-[1.04rem] sm:text-[1.1rem] text-[#46516F] leading-[1.74]">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B]">
                1. Founding Pledges &amp; Early Interest
              </h2>
              <p>
                {SITE_CONFIG.officialName} is completing Corporate Affairs Commission (Nigeria)
                Incorporated Trustees registration. Founding pledges and early interest notes
                registered on this site are completely non-binding and involve zero card charges
                today.
              </p>
            </section>

            <section className="space-y-3.5 pt-6 border-t border-[#DDD6C7] text-[1.04rem] sm:text-[1.1rem] text-[#46516F] leading-[1.74]">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B]">
                2. Contact &amp; Related Policies
              </h2>
              <p>
                Questions can always be sent to{' '}
                <a
                  className="text-[#1F6E66] font-semibold underline"
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                >
                  {SITE_CONFIG.contactEmail}
                </a>
                . See also our{' '}
                <Link className="text-[#1F6E66] font-semibold underline" href="/legal/ndpa-privacy">
                  Privacy Policy
                </Link>{' '}
                and{' '}
                <Link
                  className="text-[#1F6E66] font-semibold underline"
                  href="/governance/donor-acceptance-policy"
                >
                  Ethical Giving Policy
                </Link>
                .
              </p>
            </section>
          </div>
        </div>
      </section>
    </article>
  );
}
