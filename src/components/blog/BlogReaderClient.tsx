'use client';

import { useState } from 'react';
import { ArrowRight, X, Clock } from 'lucide-react';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';
import type { PexelsSlotKey } from '@/data/pexels-manifest';

export interface BlogPost {
  id: string;
  category: 'Capital Model' | 'Governance' | 'Skills & Youth' | 'Clean Energy' | 'Community Dignity';
  title: string;
  readTime: string;
  photoKey: PexelsSlotKey;
  excerpt: string;
  body: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'capital-that-works-twice',
    category: 'Capital Model',
    title: 'Why Capital Recycling Lets Every Founding Gift Work Twice',
    readTime: '4 min read',
    photoKey: 'blogPost1',
    excerpt:
      'Traditional charity spends a naira once and hopes for the best. Blending grants with fair credit guarantees builds wealth that stays in the neighborhood.',
    body: [
      'Across Nigeria and much of Africa, millions of talented market traders, tailors, and mechanics already run profitable small businesses—yet cannot grow because informal loans carry punishing interest rates.',
      'Kismet Capital addresses that gap by backing vetted local microfinance and cooperative lenders with first-loss credit guarantees. When risk drops, interest rates drop sharply and women-led small businesses gain fair working capital without impossible collateral.',
      'Best of all, as businesses grow and repay on fair terms, those guarantee funds stay inside the charitable pool—backing the next entrepreneur automatically, year after year.',
    ],
  },
  {
    id: 'majority-global-south',
    category: 'Governance',
    title: 'Why Majority Global South Board Leadership Changes Everything',
    readTime: '3 min read',
    photoKey: 'blogPost2',
    excerpt:
      'Decisions made thousands of miles away often miss local reality. Putting 60%+ Global South leaders on our Board keeps every program grounded.',
    body: [
      'Too many well-meaning international foundations design programs far away from the communities living with the consequences. Budgets arrive rigid, reporting burdens crush local teams, and cultural nuance gets lost.',
      'Kismet Global Foundation was designed differently from day one: headquartered in Lagos, governed by a Board with at least 60% Global South representation, and protected by a strict 20% single-donor cap.',
      'Proximity is not a slogan—it is what turns generous intent into practical, lasting outcomes.',
    ],
  },
  {
    id: 'apprenticeships-beat-certificates',
    category: 'Skills & Youth',
    title: 'From Classroom to Paid Work: Why Apprenticeships Beat Paper Certificates',
    readTime: '5 min read',
    photoKey: 'blogPost3',
    excerpt:
      'Certificates alone do not pay rent. Co-designing short technical tracks with local employers and covering starter toolkits bridges the gap into income.',
    body: [
      'Young Nigerian graduates are among the most driven people on earth, yet classroom theory rarely connects straight into a workshop bench or a software engineering team.',
      'Under Skills to Work, we start from the employer side: asking local workshops, solar installers, and digital firms what skills they actually hire for, then covering training, starter toolkits, and safe transport stipends so talented learners are never priced out.',
    ],
  },
  {
    id: 'solar-kills-generator-tax',
    category: 'Clean Energy',
    title: 'Ending the Generator Tax for Neighborhood Clinics and Workshops',
    readTime: '4 min read',
    photoKey: 'blogPost4',
    excerpt:
      'Every naira spent on petrol is a naira stolen from medicine, school fees, or business growth. Clean solar power transforms daily economics overnight.',
    body: [
      'Walk down almost any commercial street in Lagos and you hear the constant hum of small petrol generators. For primary health clinics, cold-storage rooms, and tailors, fuel costs eat a staggering share of monthly revenue.',
      'Our Clean Energy & Resilience pillar co-finances decentralized solar installations while training local youth technicians to maintain them—turning fuel savings into lasting neighborhood resilience.',
    ],
  },
  {
    id: 'dignity-not-spectacle',
    category: 'Community Dignity',
    title: 'Dignity Before Spectacle: Rethinking How Foundations Tell Stories',
    readTime: '3 min read',
    photoKey: 'blogPost5',
    excerpt:
      'No family should ever have to trade their dignity for support. Inside Kismet’s zero-savior storytelling and photography standards.',
    body: [
      'For decades, charity fundraising leaned on pity imagery and staged cheque handovers. At Kismet, we reject that completely.',
      'We refer to people as learners, business owners, families, and local partners—never as helpless recipients. Every field photograph requires documented informed consent and shows real human agency at eye level.',
    ],
  },
];

const CATEGORIES: Array<'All' | BlogPost['category']> = [
  'All',
  'Capital Model',
  'Governance',
  'Skills & Youth',
  'Clean Energy',
  'Community Dignity',
];

export function BlogReaderClient() {
  const [activeCat, setActiveCat] = useState<'All' | BlogPost['category']>('All');
  const [readingPost, setReadingPost] = useState<BlogPost | null>(null);

  const posts = activeCat === 'All' ? BLOG_POSTS : BLOG_POSTS.filter((p) => p.category === activeCat);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-10" role="tablist" aria-label="Blog topics">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            role="tab"
            aria-selected={activeCat === cat}
            onClick={() => setActiveCat(cat)}
            className={`min-h-[42px] rounded-full px-4 py-1.5 font-ui text-xs font-bold transition-colors ${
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
            className="kgf-card-lift rounded-3xl bg-[#FFFFFF] overflow-hidden flex flex-col shadow-[0_14px_34px_-24px_rgba(24,36,75,0.16)]"
          >
            <DocumentaryFrame photoKey={post.photoKey} aspect="16/10" className="!rounded-none" />
            <div className="p-7 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-ui font-extrabold uppercase tracking-wider text-[#1F6E66]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1 font-ui text-[#46516F]">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="font-editorial text-2xl font-bold text-[#18244B] leading-snug">
                  {post.title}
                </h2>
                <p className="text-sm text-[#46516F] leading-relaxed">{post.excerpt}</p>
              </div>
              <button
                type="button"
                onClick={() => setReadingPost(post)}
                className="inline-flex items-center gap-1.5 font-ui text-sm font-extrabold text-[#18244B] hover:text-[#1F6E66] self-start cursor-pointer"
              >
                <span>Read Full Essay</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Full Essay Reader Modal */}
      {readingPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={readingPost.title}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#101936]/80 p-4 overflow-y-auto"
        >
          <article className="relative w-full max-w-3xl rounded-3xl bg-[#F6F2EA] overflow-hidden shadow-2xl my-8">
            <button
              type="button"
              onClick={() => setReadingPost(null)}
              aria-label="Close essay"
              className="absolute top-5 right-5 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFFFFF] text-[#18244B] shadow-md hover:bg-[#18244B] hover:text-[#F6F2EA]"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <DocumentaryFrame photoKey={readingPost.photoKey} aspect="16/9" className="!rounded-none" />
            <div className="p-8 sm:p-10 space-y-5">
              <p className="font-ui text-xs font-extrabold uppercase tracking-wider text-[#1F6E66]">
                {readingPost.category} · {readingPost.readTime}
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-bold text-[#18244B]">
                {readingPost.title}
              </h2>
              <div className="space-y-4 text-base text-[#46516F] leading-relaxed">
                {readingPost.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
