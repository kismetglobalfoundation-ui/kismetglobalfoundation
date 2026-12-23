import Link from 'next/link';
import { ArrowRight, BookOpen, Video } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { KNOWLEDGE_ARTICLES } from '@/data/knowledge';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';
import { ElfsightSocialFeed } from '@/components/embeds/ElfsightSocialFeed';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Stories & Ideas',
  description:
    'Plain-English essays, free playbooks, public seminars, and live community updates from Kismet Global Foundation.',
  path: '/knowledge',
});

export default function KnowledgePage() {
  return (
    <div className="kgf-paper-surface">
      <section className="kgf-paper-surface relative overflow-hidden pt-14 pb-20 md:pt-20 md:pb-24">
        <BrushWashBackdrop variant="warm" />
        <div className="kgf-container relative z-10 max-w-4xl space-y-5">
          <span className="kgf-label-strip">STORIES &amp; IDEAS</span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-bold text-[#18244B] leading-[1.02]">
            Open learning built to be shared freely.
          </h1>
          <p className="text-lg sm:text-[1.22rem] text-[#46516F] max-w-2xl leading-[1.68]">
            Every essay, playbook, and town hall is written in clear everyday English for local leaders,
            supporters, and curious neighbors.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/ebooks" className="kgf-btn-indigo">
              <BookOpen className="h-4 w-4 text-[#D8A63B]" aria-hidden="true" />
              <span>Free Playbooks &amp; Ebooks</span>
            </Link>
            <Link href="/seminars" className="kgf-btn-outline">
              <Video className="h-4 w-4" aria-hidden="true" />
              <span>Public Seminars</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="kgf-paint-teal relative overflow-hidden py-24 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <RoughPaperEdge position="bottom" tone="warm" seed={2} />
        <img
          src="/textures/splash-brush-sweep.webp"
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-20 -right-24 w-[440px] sm:w-[620px] h-auto opacity-28 mix-blend-screen rotate-12"
        />

        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {KNOWLEDGE_ARTICLES.map((article) => (
              <Link
                key={article.id}
                href={article.href}
                className="kgf-card-lift kgf-paper-surface group rounded-3xl border border-[#FFFFFF]/85 overflow-hidden flex flex-col shadow-[0_24px_52px_-24px_rgba(16,25,54,0.42)]"
              >
                <DocumentaryFrame photoKey={article.photoKey} aspect="16/10" className="!rounded-none" />
                <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <p className="font-data text-xs font-semibold uppercase tracking-wider text-[#1F6E66]">
                      {article.category} · {article.readTime}
                    </p>
                    <h2 className="font-editorial text-2xl sm:text-[1.65rem] font-semibold text-[#18244B] leading-snug group-hover:text-[#1F6E66]">
                      {article.title}
                    </h2>
                    <p className="text-[0.98rem] sm:text-[1.03rem] text-[#46516F] leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 font-ui text-sm font-extrabold text-[#18244B] group-hover:text-[#1F6E66]">
                    <span>Read Story</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ElfsightSocialFeed topEdgeTone="none" />
    </div>
  );
}
