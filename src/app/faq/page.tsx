import { buildPageMetadata } from '@/lib/seo';
import { FAQ_ITEMS } from '@/data/faq';
import { FaqAccordionClient } from '@/components/knowledge/FaqAccordionClient';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Questions & Answers',
  description:
    'Plain-English answers about Kismet Global Foundation, our programs, giving, and how we protect your trust.',
  path: '/faq',
});

export default function FaqPage() {
  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ_ITEMS.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };

  return (
    <div className="kgf-paper-surface">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="kgf-paper-surface relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-24">
        <BrushWashBackdrop variant="warm" />
        <div className="kgf-container relative z-10 max-w-4xl space-y-5">
          <span className="kgf-label-strip">QUESTIONS &amp; ANSWERS</span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-[#18244B] leading-[1.02]">
            Straight answers—zero jargon.
          </h1>
          <p className="text-lg sm:text-[1.22rem] text-[#46516F] max-w-2xl leading-[1.68]">
            Everything supporters, local partners, and applicants ask most about how Kismet works.
          </p>
        </div>
      </section>

      <section className="kgf-paper-warm relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={2} />
        <BrushWashBackdrop variant="gold" className="opacity-50" />
        <div className="kgf-container relative z-10 max-w-4xl">
          <FaqAccordionClient />
        </div>
      </section>
    </div>
  );
}
