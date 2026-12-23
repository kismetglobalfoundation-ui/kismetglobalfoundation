import { buildPageMetadata } from '@/lib/seo';
import { EbookLibraryClient } from '@/components/knowledge/EbookLibraryClient';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Free Playbooks & Ebooks',
  description:
    'Open-access plain-English playbooks from Kismet Global Foundation on skills, capital recycling, and community governance.',
  path: '/ebooks',
});

export default function EbooksPage() {
  return (
    <div className="kgf-paper-surface">
      <section className="kgf-paper-surface relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-24">
        <BrushWashBackdrop variant="gold" />
        <div className="kgf-container relative z-10 max-w-4xl space-y-5">
          <span className="kgf-label-strip">FREE OPEN-ACCESS LIBRARY</span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-[#18244B] leading-[1.02]">
            Practical playbooks—free for everyone.
          </h1>
          <p className="text-lg sm:text-[1.22rem] text-[#46516F] max-w-2xl leading-[1.68]">
            Written in plain everyday English for community builders, small business owners, and fellow
            supporters across Africa and beyond.
          </p>
        </div>
      </section>

      <section className="kgf-paper-warm relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={2} />
        <BrushWashBackdrop variant="warm" className="opacity-55" />
        <div className="kgf-container relative z-10">
          <EbookLibraryClient />
        </div>
      </section>
    </div>
  );
}
