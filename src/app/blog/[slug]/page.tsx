import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, Calendar, CheckCircle2, BookOpen } from 'lucide-react';
import { BLOG_POSTS, getBlogPostBySlug } from '@/data/blog';
import { SITE_CONFIG } from '@/data/site-config';
import { buildPageMetadata } from '@/lib/seo';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';
import { ArticleShareBar } from '@/components/shared/ArticleShareBar';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <article className="kgf-paper-surface">
      {/* Editorial Article Header */}
      <header className="kgf-paper-surface relative overflow-hidden pt-12 pb-12 md:pt-16 md:pb-16 border-b border-[#DDD6C7]">
        <BrushWashBackdrop variant="warm" className="opacity-55" />
        <div className="kgf-container relative z-10 max-w-4xl">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-ui text-sm font-extrabold text-[#1F6E66] hover:underline mb-8"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Blog</span>
          </Link>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-[#E5F0EE] border border-[#1F6E66]/20 px-3.5 py-1 font-ui font-extrabold uppercase tracking-wider text-[#1F6E66]">
                {post.category}
              </span>
              <span className="inline-flex items-center gap-1.5 font-data text-[#46516F]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {post.dateLabel}
              </span>
              <span className="inline-flex items-center gap-1.5 font-data text-[#46516F]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {post.readTime}
              </span>
            </div>

            <h1 className="font-editorial text-[clamp(2.25rem,5vw,3.9rem)] font-bold text-[#18244B] leading-[1.06] text-balance">
              {post.title}
            </h1>

            <p className="text-xl sm:text-[1.32rem] text-[#46516F] leading-[1.6] font-normal">
              {post.subtitle}
            </p>

            {/* Author & Share Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#DDD6C7]">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-[#18244B] text-[#D8A63B] flex items-center justify-center font-editorial text-lg font-bold shrink-0">
                  K
                </div>
                <div>
                  <p className="font-ui text-sm font-extrabold text-[#18244B]">{post.author}</p>
                  <p className="font-data text-xs text-[#46516F]">{post.authorRole}</p>
                </div>
              </div>

              <ArticleShareBar title={post.title} path={`/blog/${post.slug}`} />
            </div>
          </div>
        </div>
      </header>

      {/* Feature Photo */}
      <div className="kgf-container max-w-4xl pt-10 sm:pt-12">
        <DocumentaryFrame
          photoKey={post.photoKey}
          caption={post.photoCaption}
          aspect="16/9"
          priority
          className="shadow-[0_22px_54px_-28px_rgba(24,36,75,0.28)]"
        />
      </div>

      {/* Medium-Style Single-Column Essay Body */}
      <div className="kgf-container max-w-[760px] py-12 sm:py-16 space-y-10">
        {/* UN SDG Alignment Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-data text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A6C13] mr-1">
            UN SDG Alignment:
          </span>
          {post.sdgBadges.map((badge) => (
            <span
              key={badge}
              className="rounded-full bg-[#E5F0EE] border border-[#1F6E66]/20 px-3 py-1 font-data text-[11px] font-semibold text-[#1F6E66]"
            >
              {badge}
            </span>
          ))}
        </div>

        <div className="space-y-9">
          {post.sections.map((section, sIdx) => (
            <section key={sIdx} className="space-y-5">
              {section.heading && (
                <h2 className="font-editorial text-3xl sm:text-[2.15rem] font-bold text-[#18244B] leading-tight pt-3">
                  {section.heading}
                </h2>
              )}

              {section.paragraphs.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className={`text-[1.1rem] sm:text-[1.18rem] text-[#2C3654] leading-[1.86] ${
                    sIdx === 0 && pIdx === 0
                      ? 'first-letter:float-left first-letter:mr-3 first-letter:font-editorial first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.82] first-letter:text-[#18244B]'
                      : ''
                  }`}
                >
                  {paragraph}
                </p>
              ))}

              {section.pullQuote && (
                <blockquote className="my-8 border-l-4 border-[#D8A63B] bg-[#FAF7F1] rounded-r-2xl px-6 py-5 sm:px-8 sm:py-6">
                  <p className="font-editorial text-2xl sm:text-[1.75rem] italic font-semibold text-[#18244B] leading-[1.35]">
                    &ldquo;{section.pullQuote}&rdquo;
                  </p>
                </blockquote>
              )}
            </section>
          ))}
        </div>

        {/* Key Takeaways Box */}
        <aside className="kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-7 sm:p-9 space-y-4 shadow-[0_18px_44px_-26px_rgba(24,36,75,0.2)]">
          <div className="flex items-center gap-2.5 text-[#1F6E66]">
            <BookOpen className="h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="font-data text-xs font-semibold uppercase tracking-[0.16em]">
              Key Takeaways
            </p>
          </div>
          <ul className="space-y-3">
            {post.keyTakeaways.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 text-[1.02rem] text-[#18244B] leading-relaxed"
              >
                <CheckCircle2
                  className="h-5 w-5 text-[#1F6E66] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </aside>

        {/* Bottom Tag Row + Pillar CTA */}
        <div className="pt-6 border-t border-[#DDD6C7] space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-[#EFEAE0] px-3.5 py-1 font-ui text-xs font-bold text-[#18244B]"
                >
                  #{tag.replace(/\s+/g, '')}
                </span>
              ))}
            </div>
            <ArticleShareBar title={post.title} path={`/blog/${post.slug}`} />
          </div>

          <div className="rounded-3xl bg-[#18244B] p-7 sm:p-9 text-[#F6F2EA] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#D8A63B]">
                {SITE_CONFIG.primaryTagline}
              </p>
              <p className="font-editorial text-2xl sm:text-3xl font-semibold">
                See how this shapes our work in practice.
              </p>
            </div>
            <Link href={post.relatedProgramHref} className="kgf-cta-primary shrink-0">
              <span>{post.relatedProgramLabel}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Continue Reading */}
      <section className="kgf-paper-warm border-t border-[#DDD6C7] py-16 md:py-20">
        <div className="kgf-container space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#1F6E66]">
                Keep Reading
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#18244B] mt-1">
                More from the Kismet Blog
              </h2>
            </div>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#18244B] hover:text-[#1F6E66]"
            >
              <span>All Essays</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className="kgf-card-lift kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-ui font-extrabold uppercase tracking-wider text-[#1F6E66]">
                      {item.category}
                    </span>
                    <span className="font-data text-[#46516F]">{item.readTime}</span>
                  </div>
                  <h3 className="font-editorial text-2xl font-bold text-[#18244B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#46516F] leading-relaxed">{item.excerpt}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-ui text-xs font-extrabold text-[#18244B]">
                  <span>Read Essay</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
