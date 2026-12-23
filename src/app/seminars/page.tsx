import Link from 'next/link';
import { buildPageMetadata } from '@/lib/seo';
import { SeminarTheaterClient } from '@/components/knowledge/SeminarTheaterClient';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Public Seminars & Town Halls',
  description:
    'Open town halls, practical workshops, and readable transcripts from Kismet Global Foundation.',
  path: '/seminars',
});

export default function SeminarsPage() {
  return (
    <div className="kgf-paper-surface">
      <section className="kgf-paper-surface relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-24">
        <BrushWashBackdrop variant="teal" />
        <div className="kgf-container relative z-10 max-w-4xl space-y-5">
          <span className="kgf-label-strip">PUBLIC SEMINARS</span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-[#18244B] leading-[1.02]">
            Open conversations—in Lagos and online.
          </h1>
          <p className="text-lg sm:text-[1.22rem] text-[#46516F] max-w-2xl leading-[1.68]">
            Every live session comes with captions and a clear written summary so you can follow along
            even on a slow mobile connection.
          </p>
        </div>
      </section>

      <section className="kgf-paper-warm relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <BrushWashBackdrop variant="warm" className="opacity-55" />

        <div className="kgf-container relative z-10 space-y-12">
          <SeminarTheaterClient />
          <div className="rounded-3xl bg-[#18244B] p-8 sm:p-11 text-[#F6F2EA] flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-[0_24px_56px_-26px_rgba(16,25,54,0.48)]">
            <div>
              <h2 className="font-editorial text-3xl font-semibold">
                Want to join our Founding Town Hall?
              </h2>
              <p className="text-base text-[#F6F2EA]/85 mt-1.5 leading-relaxed">
                Save your spot and we will send confirmed Lagos venue and livestream links first.
              </p>
            </div>
            <Link href="/#launch-event" className="kgf-cta-primary shrink-0">
              Reserve Your Seat →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
