'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';
import { BLOG_POSTS, BLOG_CATEGORIES, type BlogCategory } from '@/data/blog';

export function BlogReaderClient() {
  const [activeCat, setActiveCat] = useState<'All' | BlogCategory>('All');

  const posts =
    activeCat === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === activeCat);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Blog topics">
        {BLOG_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCat === cat}
            onClick={() => setActiveCat(cat)}
            className={`min-h-[42px] rounded-full px-4 py-1.5 font-ui text-xs font-bold transition-colors cursor-pointer ${
              activeCat === cat
                ? 'bg-[#18244B] text-[#F6F2EA]'
                : 'bg-[#FFFFFF] text-[#18244B] hover:bg-[#EFEAE0]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <article
            key={post.id}
            className="kgf-card-lift rounded-3xl bg-[#FFFFFF] border border-[#DDD6C7]/75 overflow-hidden flex flex-col shadow-[0_14px_34px_-24px_rgba(24,36,75,0.16)]"
          >
            <Link href={`/blog/${post.slug}`} className="block">
              <DocumentaryFrame photoKey={post.photoKey} aspect="16/10" className="!rounded-none" />
            </Link>
            <div className="p-7 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-ui font-extrabold uppercase tracking-wider text-[#1F6E66]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-ui text-[#46516F]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>

                <Link href={`/blog/${post.slug}`} className="group block">
                  <h2 className="font-editorial text-2xl font-bold text-[#18244B] leading-snug group-hover:text-[#1F6E66] transition-colors">
                    {post.title}
                  </h2>
                </Link>

                <p className="text-sm text-[#46516F] leading-relaxed">{post.excerpt}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {post.sdgBadges.slice(0, 2).map((badge) => (
                    <span
                      key={badge}
                      className="rounded-full bg-[#E5F0EE] px-2.5 py-0.5 font-data text-[10.5px] font-semibold text-[#1F6E66]"
                    >
                      {badge.split(':')[0]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#EFEAE0]">
                <span className="font-data text-[11px] text-[#46516F]">{post.dateLabel}</span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#18244B] hover:text-[#1F6E66]"
                >
                  <span>Read Full Essay</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
