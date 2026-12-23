import Link from 'next/link';
import { ArrowDown, Compass, HeartHandshake, Sparkles } from 'lucide-react';
import { FOUNDER_STORY } from '@/data/team';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';
import { ShiningIcon } from '@/components/shared/ShiningIcon';

/**
 * Editorial Grassroots Founder's Story Section (`/about#founder-story`)
 * Hand-painted golden ochre watercolor wall framed by rough torn-paper edges,
 * with a sticky editorial manifesto + milestones column and the 4 grassroots story chapters.
 */
export function FounderStorySection() {
  return (
    <section
      id="founder-story"
      aria-labelledby="founder-story-heading"
      className="kgf-paint-gold scroll-mt-28 relative overflow-hidden py-24 md:py-32 text-[#18244B]"
    >
      {/* Rough Torn Watercolor Paper Edges Top & Bottom */}
      <RoughPaperEdge position="top" tone="parchment" />
      <RoughPaperEdge position="bottom" tone="parchment" />

      {/* Layered Hand-Painted Brush Washes at Outer Wall Edges for Tactile Depth */}
      <img
        src="/textures/splash-brush-sweep.webp"
        loading="lazy"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-20 -right-24 w-[440px] sm:w-[620px] h-auto opacity-45 rotate-12"
      />
      <img
        src="/textures/splash-earthy-burst.webp"
        loading="lazy"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -bottom-24 -left-24 w-[420px] sm:w-[580px] h-auto opacity-40 -rotate-6"
      />

      <div className="kgf-container relative z-10">
        {/* 12-Column Asymmetric Split: Sticky Editorial Header & Milestones (5) + 4-Beat Narrative (7) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Rail: Header + Ragged Tape Manifesto + Dark Indigo Milestones Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-7 min-w-0">
            <div className="space-y-4">
              <p className="kgf-gold-wall-ink font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#18244B]">
                {FOUNDER_STORY.eyebrow}
              </p>

              <h2
                id="founder-story-heading"
                className="kgf-gold-wall-ink font-editorial text-[clamp(2.35rem,4.5vw,3.65rem)] font-bold text-[#18244B] leading-[1.03] text-balance"
              >
                {FOUNDER_STORY.heading}
              </h2>

              <p className="kgf-gold-wall-ink text-lg sm:text-[1.18rem] text-[#18244B]/90 leading-[1.68] font-medium">
                {FOUNDER_STORY.lead}
              </p>

              <p className="pt-1 text-[clamp(1.15rem,1.9vw,1.5rem)] leading-[1.78] font-extrabold">
                <span className="kgf-tape-quote">
                  Show up first. Learn the ropes. Build it to last.
                </span>
              </p>
            </div>

            {/* Dark Indigo Founder Path Summary Card */}
            <aside
              aria-label="Founder milestones summary"
              className="kgf-dark rounded-3xl bg-[#18244B] text-[#F6F2EA] p-7 sm:p-8 border-t-4 border-[#D8A63B] shadow-[0_26px_58px_-24px_rgba(16,25,54,0.58)] space-y-5"
            >
              <div className="flex items-center gap-3.5">
                <ShiningIcon icon={Compass} tone="gold" size="sm" />
                <h3 className="font-editorial text-2xl sm:text-[1.65rem] font-bold leading-tight text-[#F6F2EA]">
                  {FOUNDER_STORY.snapshotHeading}
                </h3>
              </div>

              <dl className="space-y-4 pt-1 divide-y divide-[#F6F2EA]/14">
                {FOUNDER_STORY.snapshotMilestones.map((item) => (
                  <div key={item.label} className="pt-3.5 first:pt-0 space-y-1.5">
                    <dt className="font-data text-xs font-semibold uppercase tracking-[0.14em] text-[#D8A63B]">
                      {item.label}
                    </dt>
                    <dd className="text-[0.98rem] sm:text-[1.03rem] text-[#F6F2EA]/88 leading-relaxed">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="pt-4 border-t border-[#F6F2EA]/14">
                <Link
                  href="#team"
                  className="inline-flex items-center gap-2 font-ui text-[13px] font-extrabold uppercase tracking-[0.12em] text-[#D8A63B] hover:text-[#F6F2EA] transition-colors"
                >
                  <span>Meet Obinna &amp; Our Founding Team</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>

          {/* Right Narrative Rail: Four Grassroots Story Beats Floating on Textured Parchment Cards */}
          <div className="lg:col-span-7 space-y-6 min-w-0">
            <ol className="relative space-y-6 before:hidden sm:before:block sm:before:absolute sm:before:left-[23px] sm:before:top-8 sm:before:bottom-8 sm:before:w-[2px] sm:before:bg-[#18244B]/30">
              {FOUNDER_STORY.chapters.map((chapter) => (
                <li key={chapter.index}>
                  <article className="kgf-card-lift relative sm:pl-16">
                    {/* Chapter Marker Badge on Timeline */}
                    <span
                      aria-hidden="true"
                      className="hidden sm:inline-flex absolute left-0 top-7 h-12 w-12 items-center justify-center rounded-full bg-[#18244B] text-[#D8A63B] font-data text-[13px] font-bold border-2 border-[#F6F2EA]/80 shadow-md"
                    >
                      {chapter.index}
                    </span>

                    <div className="kgf-paper-surface rounded-3xl border border-[#FFFFFF]/90 p-7 sm:p-9 space-y-3.5 shadow-[0_24px_54px_-24px_rgba(16,25,54,0.34)]">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] border border-[#DDD6C7] px-3.5 py-1 font-data text-xs font-semibold uppercase tracking-[0.12em] text-[#1F6E66]">
                          <span className="sm:hidden">{chapter.index} ·</span>
                          <span>{chapter.beatLabel}</span>
                        </span>
                        <span className="font-data text-xs font-semibold text-[#46516F]">
                          Chapter {chapter.index} of 04
                        </span>
                      </div>

                      <h3 className="font-editorial text-[1.7rem] sm:text-[2.05rem] font-bold text-[#18244B] leading-[1.12]">
                        {chapter.title}
                      </h3>

                      <p className="text-[1.08rem] sm:text-[1.16rem] text-[#46516F] leading-[1.74]">
                        {chapter.body}
                      </p>
                    </div>
                  </article>
                </li>
              ))}
            </ol>

            {/* Closing Founding Ethos Callout */}
            <div className="sm:ml-16 kgf-paper-surface rounded-3xl border border-[#FFFFFF]/90 border-l-4 border-l-[#18244B] p-7 sm:p-9 space-y-3.5 shadow-[0_22px_48px_-24px_rgba(16,25,54,0.32)]">
              <div className="flex items-center gap-3.5">
                <ShiningIcon icon={HeartHandshake} tone="teal" size="sm" />
                <h3 className="font-ui text-lg sm:text-xl font-extrabold text-[#18244B]">
                  {FOUNDER_STORY.closingNoteTitle}
                </h3>
              </div>
              <p className="text-base sm:text-[1.1rem] text-[#46516F] leading-[1.7]">
                {FOUNDER_STORY.closingNoteBody}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-4 text-sm font-ui font-bold text-[#1F6E66]">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span>Rooted in Lagos, Nigeria</span>
                </span>
                <span aria-hidden="true" className="text-[#DDD6C7]">
                  |
                </span>
                <Link
                  href="#board"
                  className="underline underline-offset-4 hover:text-[#18244B] transition-colors"
                >
                  See how our independent Board protects the mission →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
