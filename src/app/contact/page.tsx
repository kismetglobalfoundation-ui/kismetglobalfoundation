import { Clock, MessageCircle } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/data/site-config';
import { DocumentaryFrame } from '@/components/shared/DocumentaryFrame';
import { ContactWorkbench } from '@/components/contact/ContactWorkbench';
import { FullBleedHeroCarousel, type HeroCarouselSlide } from '@/components/shared/FullBleedHeroCarousel';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Contact & Book a Call',
  description:
    'Talk to Kismet Global Foundation by booking a call, WhatsApp, phone, or email.',
  path: '/contact',
});

const CONTACT_HERO_SLIDES: HeroCarouselSlide[] = [
  {
    id: 'contact-hero-1',
    eyebrow: 'GET IN TOUCH',
    headline: 'Want to talk? We are',
    highlight: 'right here.',
    subcopy:
      'Book a 30-minute call, send a WhatsApp message, or drop us a quick note. We reply within 24 hours.',
    photoKey: 'contactHero1',
    primaryCta: { label: 'Schedule a Call', href: '#consultation-desk' },
    secondaryCta: { label: 'What We Do', href: '/programs' },
    tabTitle: 'Say Hello',
  },
  {
    id: 'contact-hero-2',
    eyebrow: 'PARTNERS & GROUPS',
    headline: 'Build something good',
    highlight: 'together.',
    subcopy:
      'Schools, clinics, lenders, solar teams, and sponsors—come talk with our Lagos team.',
    photoKey: 'contactHero2',
    primaryCta: { label: 'Partner With Us', href: '/partner' },
    secondaryCta: { label: 'Schedule a Call', href: '#consultation-desk' },
    tabTitle: 'Partner',
  },
];

export default function ContactPage() {
  return (
    <div className="kgf-paper-surface">
      <FullBleedHeroCarousel variant="page" slides={CONTACT_HERO_SLIDES} />

      {/* Warm Sketchy-Brush Split Intro */}
      <section className="relative pt-14 pb-16 md:pt-20 md:pb-20 overflow-hidden">
        <BrushWashBackdrop variant="warm" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="kgf-label-strip">GET IN TOUCH</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E5F0EE] px-3 py-1 font-ui text-xs font-extrabold text-[#1F6E66]">
                  <span className="h-2 w-2 rounded-full bg-[#16A34A] animate-pulse" aria-hidden="true" />
                  <span>24-Hour Response Desk</span>
                </span>
              </div>

              <h2 className="font-editorial text-[clamp(2rem,4.6vw,3.75rem)] font-bold text-[#18244B] leading-[1.03]">
                Let&apos;s talk about building a{' '}
                <em className="italic text-[#1F6E66]">fair start</em> together.
              </h2>

              <p className="text-lg text-[#46516F] leading-relaxed">
                Write, call, or message our Lagos team about giving, partnerships, press, or
                general questions.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="rounded-2xl bg-[#FFFFFF] border border-[#DDD6C7] p-4 flex items-center gap-3">
                  <Clock className="h-5 w-5 text-[#C85A17] shrink-0" aria-hidden="true" />
                  <div className="text-xs">
                    <p className="font-ui font-extrabold text-[#18244B]">Fast Turnaround</p>
                    <p className="text-[#46516F]">Within 24 business hours</p>
                  </div>
                </div>
                <a
                  href={SITE_CONFIG.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl bg-[#FFFFFF] border border-[#DDD6C7] hover:border-[#1F6E66] p-4 flex items-center gap-3 transition-colors"
                >
                  <MessageCircle className="h-5 w-5 text-[#1F6E66] shrink-0" aria-hidden="true" />
                  <div className="text-xs">
                    <p className="font-ui font-extrabold text-[#18244B]">WhatsApp Direct</p>
                    <p className="text-[#46516F]">{SITE_CONFIG.whatsappDisplay}</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative">
              <DocumentaryFrame photoKey="contactDesk" aspect="16/10" priority />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#101936]/90 px-3.5 py-1.5 font-data text-[11px] font-semibold text-[#F6F2EA] backdrop-blur-md">
                  <span className="h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
                  LAGOS DESK ONLINE
                </span>
                <span className="rounded-full bg-[#101936]/90 px-3.5 py-1.5 font-data text-[11px] font-semibold text-[#D8A63B] backdrop-blur-md">
                  MON–FRI · 08:00–18:00 WAT
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="kgf-paper-warm relative overflow-hidden py-20 md:py-28">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <BrushWashBackdrop variant="teal" className="opacity-45" />
        <div className="kgf-container relative z-10">
          <ContactWorkbench />
        </div>
      </section>

      {/* Regional Desks Strip (Renalytica Dark Band with Rough Torn Paper Seam) */}
      <section className="kgf-dark relative overflow-hidden bg-[#101936] text-[#F6F2EA] pt-16 pb-12">
        <RoughPaperEdge position="top" tone="warm" seed={2} />
        <div className="kgf-container relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <p className="font-data text-xs font-semibold uppercase tracking-[0.16em] text-[#D8A63B]">
            Regional Presence
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
            <span className="flex items-center gap-2 font-ui font-bold">
              <span>Lagos, Nigeria</span>
              <span className="rounded-full bg-[#1F6E66] px-2.5 py-0.5 font-data text-[10px] uppercase">
                Headquarters
              </span>
            </span>
            <span className="text-[#F6F2EA]/75">West &amp; East Africa Pilot Corridors</span>
            <span className="text-[#F6F2EA]/75">Global Diaspora &amp; Institutional Desk</span>
          </div>
        </div>
      </section>
    </div>
  );
}
