import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/data/site-config';
import { CookiePreferencesControl } from '@/components/legal/CookiePreferencesControl';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Privacy & Cookie Notice',
  description:
    'Plain-English privacy policy and cookie settings for Kismet Global Foundation under Nigeria’s Data Protection Act (NDPA 2023).',
  path: '/legal/ndpa-privacy',
});

export default function NdpaPrivacyPage() {
  return (
    <article className="kgf-paper-surface">
      <section className="kgf-paper-surface relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-24">
        <BrushWashBackdrop variant="teal" />
        <div className="kgf-container relative z-10 max-w-4xl space-y-5">
          <span className="kgf-label-strip">PRIVACY &amp; TRUST</span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-[#18244B] leading-[1.02]">
            Plain-English Privacy &amp; Cookie Notice
          </h1>
          <p className="text-lg sm:text-[1.2rem] text-[#46516F] leading-[1.68]">
            Written clearly so every supporter, learner, and local partner knows exactly how Kismet
            Global Foundation respects and protects your personal information.
          </p>
        </div>
      </section>

      <section className="kgf-paper-warm relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <BrushWashBackdrop variant="warm" className="opacity-55" />

        <div className="kgf-container relative z-10 max-w-4xl space-y-8">
          <div className="kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-8 sm:p-11 space-y-8 shadow-[0_20px_50px_-28px_rgba(24,36,75,0.2)]">
            <section className="space-y-3.5 text-[1.04rem] sm:text-[1.1rem] text-[#46516F] leading-[1.74]">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B]">
                1. Minimal Data, Complete Respect
              </h2>
              <p>
                When you write to our team, reserve a playbook, or register a founding pledge, your
                note stays strictly under your control until you send it to{' '}
                <a
                  className="text-[#1F6E66] font-semibold underline"
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                >
                  {SITE_CONFIG.contactEmail}
                </a>{' '}
                or WhatsApp. We never sell or trade supporter details.
              </p>
            </section>

            <section className="space-y-3.5 pt-6 border-t border-[#DDD6C7] text-[1.04rem] sm:text-[1.1rem] text-[#46516F] leading-[1.74]">
              <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#18244B]">
                2. Your Rights Under NDPA 2023
              </h2>
              <ul className="list-disc pl-5 space-y-2.5">
                <li>Ask what personal details we hold about you at any time.</li>
                <li>Ask us to update or delete your contact information immediately.</li>
                <li>Withdraw consent for updates or optional cookies whenever you wish.</li>
                <li>Community stories and photos are published only with documented informed consent.</li>
              </ul>
            </section>
          </div>

          <CookiePreferencesControl />
        </div>
      </section>
    </article>
  );
}
