import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  HeartHandshake,
  Linkedin,
  MapPin,
  Megaphone,
  Users,
} from 'lucide-react';
import { LEADERSHIP_TEAM, SUPPORT_TEAM_DESKS, type SupportTeamDesk } from '@/data/team';
import { ShiningIcon, type IconTone } from '@/components/shared/ShiningIcon';

function getDeskIconMeta(iconKey: SupportTeamDesk['iconKey']) {
  switch (iconKey) {
    case 'outreach':
      return { icon: HeartHandshake, tone: 'terracotta' as IconTone };
    case 'operations':
      return { icon: ClipboardCheck, tone: 'indigo' as IconTone };
    case 'comms':
      return { icon: Megaphone, tone: 'teal' as IconTone };
  }
}

/**
 * Editorial Leadership & Lagos Support Team Section (`/about#team`)
 * Textured parchment wall with perimeter paint-brush splashes, comfortable editorial
 * typography, Founder Obinna Ezeala, CTO Alfred Williams, and the Lagos support team.
 */
export function TeamSection() {
  return (
    <section
      id="team"
      aria-labelledby="our-team-heading"
      className="kgf-paper-surface scroll-mt-28 relative py-24 md:py-32 overflow-hidden"
    >
      {/* Perimeter Hand-Painted Watercolor Brush Splashes (Positioned Cleanly Around Edges) */}
      <img
        src="/textures/splash-brush-sweep.webp"
        loading="lazy"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-24 top-10 w-[440px] sm:w-[620px] lg:w-[760px] h-auto opacity-45 dark:opacity-22 rotate-6"
      />
      <img
        src="/textures/splash-earthy-burst.webp"
        loading="lazy"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -left-28 bottom-24 w-[420px] sm:w-[580px] lg:w-[720px] h-auto opacity-42 dark:opacity-20 -rotate-12"
      />
      <img
        src="/textures/splash-earthy-burst.webp"
        loading="lazy"
        decoding="async"
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-28 -bottom-24 w-[400px] sm:w-[540px] h-auto opacity-40 dark:opacity-20 rotate-12"
      />

      <div className="kgf-container relative z-10 space-y-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-4">
            <p className="font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#1F6E66]">
              OUR TEAM · LAGOS HEADQUARTERS
            </p>
            <h2
              id="our-team-heading"
              className="font-editorial text-[clamp(2.35rem,4.6vw,3.75rem)] font-bold text-[#18244B] leading-[1.04] text-balance"
            >
              Practical builders grounded in community service.
            </h2>
            <p className="text-lg sm:text-[1.2rem] text-[#46516F] leading-[1.68]">
              Kismet Global Foundation pairs grassroots Nigerian outreach experience with research,
              corporate governance, and modern digital systems, supported on the ground by a nimble
              Lagos support team.
            </p>
          </div>

          <div className="inline-flex items-center gap-2.5 rounded-full bg-[#FFFFFF] border border-[#DDD6C7] px-5 py-3 font-ui text-[13px] font-extrabold text-[#18244B] self-start shadow-sm">
            <MapPin className="h-4 w-4 text-[#1F6E66]" aria-hidden="true" />
            <span>Based in Lagos · Serving Africa &amp; the Global South</span>
          </div>
        </div>

        {/* Founding Leadership Spotlight Grid (2 Equal-Weight Flagship Cards) */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-stretch">
          {LEADERSHIP_TEAM.map((member) => (
            <article
              key={member.id}
              className="kgf-card-lift kgf-paper-ivory flex flex-col w-full rounded-3xl border border-[#DDD6C7] overflow-hidden shadow-[0_24px_56px_-28px_rgba(24,36,75,0.3)]"
            >
              {/* Portrait Header */}
              <div className="relative aspect-[5/4] sm:aspect-[16/12] w-full overflow-hidden bg-[#18244B]">
                <Image
                  src={member.portrait}
                  alt={member.portraitAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className={`object-cover ${member.objectPosition} transition-transform duration-700 ease-out hover:scale-[1.02]`}
                  placeholder="blur"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#101936]/84 via-[#101936]/16 to-transparent pointer-events-none"
                />

                {/* Role & Location Pills Over Safe Gradient */}
                <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#18244B]/92 backdrop-blur-md px-4 py-1.5 font-data text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D8A63B] border border-[#D8A63B]/35">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D8A63B]" aria-hidden="true" />
                    <span>{member.role}</span>
                  </span>
                  <span className="rounded-full bg-[#FFFFFF]/90 backdrop-blur-md px-3.5 py-1.5 font-ui text-xs font-bold text-[#18244B]">
                    {member.location}
                  </span>
                </div>

                {/* Bottom Name Plate */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#F6F2EA]">
                  <p className="font-data text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D8A63B]">
                    {member.eyebrow}
                  </p>
                  <h3 className="font-editorial text-3xl sm:text-[2.35rem] font-bold leading-tight text-[#F6F2EA] mt-1">
                    {member.name}
                  </h3>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex-1 p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-6">
                  {/* Discipline Chips */}
                  <div className="flex flex-wrap gap-2">
                    {member.disciplines.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#F6F2EA] border border-[#DDD6C7] px-3.5 py-1.5 font-ui text-[13px] font-bold text-[#18244B]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Plain-English Institutional Bio */}
                  <p className="text-[1.06rem] sm:text-[1.125rem] text-[#46516F] leading-[1.72]">
                    {member.bio}
                  </p>

                  {/* Community & Leadership Roots Box */}
                  <div className="rounded-2xl bg-[#F6F2EA] border border-[#DDD6C7]/90 p-5 sm:p-6 space-y-3.5">
                    <div className="flex items-center gap-2 font-data text-xs font-semibold uppercase tracking-[0.14em] text-[#1F6E66]">
                      <Users className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Community Service &amp; Leadership Roots</span>
                    </div>
                    <ul className="space-y-3">
                      {member.communityRoots.map((item) => (
                        <li
                          key={item.org}
                          className="text-[0.98rem] sm:text-[1.03rem] text-[#46516F] leading-relaxed"
                        >
                          <strong className="font-ui font-bold text-[#18244B]">{item.org}:</strong>{' '}
                          {item.detail}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Scholarly Publications (Obinna) OR Technical Capabilities (Alfred) */}
                  {member.publications && member.publications.length > 0 && (
                    <div className="rounded-2xl bg-[#FFFFFF] border border-[#DDD6C7] p-5 sm:p-6 space-y-4">
                      <div className="flex items-center gap-2 font-data text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6C13]">
                        <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Peer-Reviewed Research &amp; Papers</span>
                      </div>
                      <ul className="space-y-4 divide-y divide-[#DDD6C7]/70">
                        {member.publications.map((paper) => (
                          <li key={paper.title} className="pt-3.5 first:pt-0 space-y-2.5">
                            <p className="text-[0.98rem] sm:text-[1.03rem] font-ui font-semibold text-[#18244B] leading-snug">
                              &ldquo;{paper.title}&rdquo;
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {paper.links.map((link) => (
                                <a
                                  key={link.href}
                                  href={link.href}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full border border-[#1F6E66]/30 bg-[#E5F0EE] px-3.5 py-1.5 font-data text-xs font-semibold text-[#1F6E66] hover:border-[#1F6E66] hover:bg-[#1F6E66]/18 transition-colors"
                                >
                                  <span>{link.label}</span>
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </a>
                              ))}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {member.capabilities && member.capabilities.length > 0 && (
                    <div className="rounded-2xl bg-[#FFFFFF] border border-[#DDD6C7] p-5 sm:p-6 space-y-4">
                      <div className="flex items-center gap-2 font-data text-xs font-semibold uppercase tracking-[0.14em] text-[#9A6C13]">
                        <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Technology, Strategy &amp; Communications Focus</span>
                      </div>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {member.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-[0.98rem] sm:text-[1.02rem] text-[#46516F] leading-snug"
                          >
                            <CheckCircle2
                              className="h-4 w-4 text-[#1F6E66] shrink-0 mt-1"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Card Footer: Credentials + LinkedIn Profile */}
                <div className="pt-5 border-t border-[#DDD6C7] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-x-4 gap-y-2">
                    {member.credentials.map((cred) => (
                      <span
                        key={cred}
                        className="inline-flex items-center gap-1.5 font-data text-xs font-semibold text-[#9A6C13]"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#1F6E66] shrink-0" aria-hidden="true" />
                        <span>{cred}</span>
                      </span>
                    ))}
                  </div>

                  <a
                    href={member.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={member.linkedinLabel}
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full border border-[#D8A63B]/35 bg-[#18244B] px-5 py-2.5 font-ui text-[13px] font-bold text-[#F6F2EA] hover:bg-[#1F6E66] hover:border-[#1F6E66] transition-colors"
                  >
                    <Linkedin className="h-4 w-4 text-[#D8A63B]" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Small Support Team Sub-Section (Clean, Warm & Zero Meta Text) */}
        <div className="kgf-paper-ivory rounded-3xl border border-[#DDD6C7] p-8 sm:p-11 space-y-8 shadow-[0_22px_54px_-30px_rgba(24,36,75,0.26)]">
          <div className="max-w-3xl pb-6 border-b border-[#DDD6C7] space-y-3">
            <p className="font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.16em] text-[#9A6C13]">
              ON THE GROUND IN LAGOS · SUPPORT TEAM
            </p>
            <h3 className="font-editorial text-3xl sm:text-[2.35rem] font-bold text-[#18244B] leading-tight">
              Backed by a dedicated small support team.
            </h3>
            <p className="text-base sm:text-[1.125rem] text-[#46516F] leading-[1.7]">
              Alongside our Founder and CTO, a small Lagos support team keeps community outreach,
              daily operations, partner coordination, and public communications moving every week.
            </p>
          </div>

          {/* 3 Functional Support Desks */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SUPPORT_TEAM_DESKS.map((desk) => {
              const iconMeta = getDeskIconMeta(desk.iconKey);
              return (
                <div
                  key={desk.id}
                  className="group rounded-2xl bg-[#F6F2EA] border border-[#DDD6C7]/90 p-6 sm:p-7 space-y-4"
                >
                  <div className="flex items-center justify-between gap-3">
                    <ShiningIcon icon={iconMeta.icon} tone={iconMeta.tone} size="sm" />
                    <span className="rounded-full bg-[#FFFFFF] border border-[#DDD6C7] px-3 py-1 font-data text-[11px] font-semibold uppercase tracking-wider text-[#46516F]">
                      {desk.location}
                    </span>
                  </div>
                  <h4 className="font-ui text-lg sm:text-[1.18rem] font-extrabold text-[#18244B] leading-snug">
                    {desk.title}
                  </h4>
                  <p className="text-[0.98rem] sm:text-[1.03rem] text-[#46516F] leading-relaxed">
                    {desk.summary}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Clean Join / Careers Callout Bar */}
          <div className="rounded-2xl bg-[#18244B] text-[#F6F2EA] p-7 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="space-y-1.5 max-w-xl">
              <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#D8A63B]">
                GROWING WITH PURPOSE
              </p>
              <p className="font-editorial text-2xl sm:text-[1.75rem] font-semibold text-[#F6F2EA] leading-snug">
                Want to volunteer, partner, or help build Kismet from day one?
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Link
                href="/careers"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#D8A63B] px-6 py-2.5 font-ui text-[13px] font-extrabold uppercase tracking-wider text-[#101936] hover:bg-[#F0C45D] transition-colors"
              >
                <span>Open Roles</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/join"
                className="kgf-btn-outline-light !min-h-[46px] !px-6 !py-2.5 !text-[13px] uppercase tracking-wider"
              >
                <span>Join &amp; Volunteer</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
