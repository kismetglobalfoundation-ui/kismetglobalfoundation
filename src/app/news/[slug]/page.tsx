import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Calendar, Clock, MapPin, ShieldCheck } from 'lucide-react';
import { NEWS_ENTRIES, getNewsEntryBySlug } from '@/data/news';
import { SITE_CONFIG } from '@/data/site-config';
import { buildPageMetadata } from '@/lib/seo';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';
import { ArticleShareBar } from '@/components/shared/ArticleShareBar';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';

export function generateStaticParams() {
  return NEWS_ENTRIES.map((entry) => ({ slug: entry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getNewsEntryBySlug(slug);
  if (!entry) return {};
  return buildPageMetadata({
    title: entry.title,
    description: entry.summary,
    path: `/news/${entry.slug}`,
  });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = getNewsEntryBySlug(slug);
  if (!entry) notFound();

  const otherEntries = NEWS_ENTRIES.filter((item) => item.slug !== entry.slug);

  return (
    <article className="kgf-paper-surface">
      {/* News Article Header */}
      <header className="kgf-paper-surface relative overflow-hidden pt-12 pb-12 md:pt-16 md:pb-16 border-b border-[#DDD6C7]">
        <BrushWashBackdrop variant="teal" className="opacity-45" />
        <div className="kgf-container relative z-10 max-w-4xl">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 font-ui text-sm font-extrabold text-[#1F6E66] hover:underline mb-8"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to News &amp; Pressroom</span>
          </Link>

          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-[#18244B] px-3.5 py-1 font-ui font-extrabold uppercase tracking-wider text-[#D8A63B]">
                {entry.tag}
              </span>
              <span className="inline-flex items-center gap-1.5 font-data text-[#46516F]">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                {entry.date}
              </span>
              <span className="inline-flex items-center gap-1.5 font-data text-[#46516F]">
                <MapPin className="h-3.5 w-3.5 text-[#1F6E66]" aria-hidden="true" />
                {entry.location}
              </span>
              <span className="inline-flex items-center gap-1.5 font-data text-[#46516F]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {entry.readTime}
              </span>
            </div>

            <h1 className="font-editorial text-[clamp(2.2rem,4.8vw,3.75rem)] font-bold text-[#18244B] leading-[1.06] text-balance">
              {entry.title}
            </h1>

            <p className="text-lg sm:text-[1.24rem] text-[#46516F] leading-[1.64]">
              {entry.summary}
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#DDD6C7]">
              <p className="font-data text-xs text-[#46516F]">
                Published by <strong className="text-[#18244B]">{entry.author}</strong>
              </p>
              <ArticleShareBar title={entry.title} path={`/news/${entry.slug}`} />
            </div>
          </div>
        </div>
      </header>

      {/* Hero Photo — Real Verified Event Photo for Dec 23 Outreach (Slot 2) or Press Stock Photo */}
      <div className="kgf-container max-w-4xl pt-10 sm:pt-12">
        {entry.customPhoto ? (
          <figure className="overflow-hidden rounded-3xl border border-[#DDD6C7] bg-[#18244B] shadow-[0_22px_54px_-28px_rgba(24,36,75,0.28)]">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={entry.customPhoto.image}
                alt={entry.customPhoto.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover object-center"
                placeholder="blur"
              />
            </div>
            <figcaption className="bg-[#101936] px-5 py-3.5 text-xs font-ui font-medium text-[#F6F2EA]/90">
              {entry.customPhoto.caption}
            </figcaption>
          </figure>
        ) : entry.photoKey ? (
          <DocumentaryFrame
            photoKey={entry.photoKey}
            aspect="16/9"
            priority
            className="shadow-[0_22px_54px_-28px_rgba(24,36,75,0.28)]"
          />
        ) : null}
      </div>

      {/* Main Article Column */}
      <div className="kgf-container max-w-[780px] py-12 sm:py-16 space-y-10">
        {/* UN SDG Alignment Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-data text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9A6C13] mr-1">
            Aligned UN SDGs:
          </span>
          {entry.sdgBadges.map((badge) => (
            <span
              key={badge}
              className="rounded-full bg-[#E5F0EE] border border-[#1F6E66]/20 px-3 py-1 font-data text-[11px] font-semibold text-[#1F6E66]"
            >
              {badge}
            </span>
          ))}
        </div>

        {/* Verified Fact Ledger (Rendered on Dec 23 Outreach Story) */}
        {entry.verifiedFactBox && entry.verifiedFactBox.length > 0 && (
          <aside className="kgf-paper-ivory rounded-3xl border border-[#1F6E66]/30 p-6 sm:p-8 space-y-4 shadow-[0_16px_40px_-26px_rgba(24,36,75,0.22)]">
            <div className="flex items-center gap-2 text-[#1F6E66]">
              <ShieldCheck className="h-5 w-5 shrink-0" aria-hidden="true" />
              <p className="font-data text-xs font-semibold uppercase tracking-[0.16em]">
                Verified Outreach Record
              </p>
            </div>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {entry.verifiedFactBox.map((fact) => (
                <div
                  key={fact.label}
                  className="rounded-2xl bg-[#F6F2EA] border border-[#DDD6C7]/85 p-4 space-y-1"
                >
                  <dt className="font-data text-[10.5px] font-semibold uppercase tracking-wider text-[#9A6C13]">
                    {fact.label}
                  </dt>
                  <dd className="text-[#18244B] font-medium leading-relaxed">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        )}

        {/* Structured News Body */}
        <div className="space-y-8">
          {entry.sections.map((section, idx) => (
            <section key={idx} className="space-y-4">
              {section.heading && (
                <h2 className="font-editorial text-3xl sm:text-[2.1rem] font-bold text-[#18244B] leading-tight pt-2">
                  {section.heading}
                </h2>
              )}
              {section.paragraphs.map((para, pIdx) => (
                <p
                  key={pIdx}
                  className="text-[1.08rem] sm:text-[1.15rem] text-[#2C3654] leading-[1.82]"
                >
                  {para}
                </p>
              ))}
            </section>
          ))}
        </div>

        {/* Related Links & Media Contact */}
        <div className="pt-8 border-t border-[#DDD6C7] space-y-6">
          <div className="flex flex-wrap gap-3">
            {entry.relatedLinks.map((item) => (
              <Link key={item.href} href={item.href} className="kgf-btn-outline !min-h-[44px] !text-xs">
                <span>{item.label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ))}
          </div>

          <div className="rounded-3xl bg-[#18244B] p-7 sm:p-9 text-[#F6F2EA] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#D8A63B]">
                Media &amp; Partner Inquiries · {SITE_CONFIG.primaryTagline}
              </p>
              <p className="text-base text-[#F6F2EA]/88">
                Contact our desk at{' '}
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="underline underline-offset-4 text-[#D8A63B]"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
                .
              </p>
            </div>
            <Link href="/partner" className="kgf-cta-primary shrink-0">
              <span>Partner With KGF</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* More News & Announcements */}
      <section className="kgf-paper-warm border-t border-[#DDD6C7] py-16 md:py-20">
        <div className="kgf-container space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#1F6E66]">
                Pressroom Archive
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#18244B] mt-1">
                More Official Updates
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#18244B] hover:text-[#1F6E66]"
            >
              <span>All Releases</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherEntries.map((item) => (
              <Link
                key={item.slug}
                href={`/news/${item.slug}`}
                className="kgf-card-lift kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-ui font-extrabold uppercase tracking-wider text-[#1F6E66]">
                      {item.tag}
                    </span>
                    <span className="font-data text-[#46516F]">{item.date}</span>
                  </div>
                  <h3 className="font-editorial text-2xl font-bold text-[#18244B] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#46516F] leading-relaxed">{item.summary}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 font-ui text-xs font-extrabold text-[#18244B]">
                  <span>Read Story</span>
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
