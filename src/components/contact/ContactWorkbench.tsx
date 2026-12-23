'use client';

import { useState } from 'react';
import {
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Calendar,
  ArrowRight,
  Clock,
  ChevronDown,
  ExternalLink,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/site-config';
import { PreLaunchConciergeForm } from '@/components/shared/PreLaunchConciergeForm';

const QUICK_FAQS = [
  {
    q: 'How fast does the Kismet team reply?',
    a: 'We respond to partnership, press, and supporter inquiries within 24 business hours (Mon–Fri, Lagos WAT). For quick questions, WhatsApp is our fastest channel.',
  },
  {
    q: 'Can I book a live video call directly?',
    a: 'Yes! Switch to the "Schedule a 30-Min Call" tab below to pick a slot directly for donor briefings, local partner intros, or press interviews.',
  },
  {
    q: 'Do you charge any fee to apply or partner?',
    a: 'Never. Applying to Kismet programs or proposing a community partnership is always 100% free.',
  },
  {
    q: 'Where should confidential complaints go?',
    a: 'Please do not send confidential safeguarding or misconduct concerns via WhatsApp or email. Review our Confidential Oversight safeguards on /about#whistleblower.',
  },
];

/**
 * Renalytica-Inspired Contact Experience with Cal.com + 4 Communication Channels + Quick Help Sidebar
 */
export function ContactWorkbench() {
  const [mode, setMode] = useState<'calcom' | 'inquiry'>('calcom');
  const [timeline, setTimeline] = useState('Within 2 Weeks');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-20">
      {/* 4-Column Communication Channels Grid (Renalytica Pattern) */}
      <section aria-labelledby="channels-heading">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="font-ui text-xs font-extrabold uppercase tracking-[0.16em] text-[#1F6E66]">
            Communication Channels
          </p>
          <h2 id="channels-heading" className="font-editorial text-4xl sm:text-5xl font-bold text-[#18244B]">
            Four simple ways to connect.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. WhatsApp (FASTEST) */}
          <div className="kgf-card-lift group relative rounded-3xl bg-[#FFFFFF] p-7 border border-[#DDD6C7] flex flex-col justify-between gap-6">
            <span className="absolute top-5 right-5 rounded-full bg-[#16A34A] px-2.5 py-0.5 font-data text-[10px] font-bold uppercase text-[#FFFFFF]">
              Fastest
            </span>
            <div className="space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#E5F0EE] text-[#1F6E66] group-hover:bg-[#1F6E66] group-hover:text-[#FFFFFF] transition-colors">
                <MessageCircle className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-[#18244B]">WhatsApp Desk</h3>
              <p className="text-sm text-[#46516F]">
                Instant community, partner, and donor concierge support on{' '}
                <strong className="text-[#18244B]">{SITE_CONFIG.whatsappDisplay}</strong>.
              </p>
            </div>
            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="kgf-cta-primary w-full !min-h-[46px] !text-base"
            >
              <span>Start WhatsApp Chat</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* 2. Direct Email */}
          <div className="kgf-card-lift group rounded-3xl bg-[#FFFFFF] p-7 border border-[#DDD6C7] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F6F2EA] text-[#C85A17] group-hover:bg-[#C85A17] group-hover:text-[#FFFFFF] transition-colors">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-[#18244B]">Direct Email</h3>
              <p className="text-sm text-[#46516F]">
                Write directly to our team at{' '}
                <strong className="block mt-1 text-[#18244B] text-[13px] font-bold leading-snug break-words">
                  hello@<wbr />kismetglobalfoundation.org
                </strong>
              </p>
            </div>
            <a href={`mailto:${SITE_CONFIG.contactEmail}`} className="kgf-btn-outline w-full">
              <span>Send Email</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* 3. Telephone Support */}
          <div className="kgf-card-lift group rounded-3xl bg-[#FFFFFF] p-7 border border-[#DDD6C7] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F6F2EA] text-[#18244B] group-hover:bg-[#18244B] group-hover:text-[#F6F2EA] transition-colors">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-[#18244B]">Telephone Desk</h3>
              <p className="text-sm text-[#46516F]">
                <strong className="text-[#18244B]">{SITE_CONFIG.whatsappDisplay}</strong>
                <br />
                Mon–Fri, 8:00 AM – 6:00 PM (WAT)
              </p>
            </div>
            <a href={SITE_CONFIG.phoneHref} className="kgf-btn-outline w-full">
              <span>Call Now</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* 4. Lagos Hub */}
          <div className="kgf-card-lift group rounded-3xl bg-[#FFFFFF] p-7 border border-[#DDD6C7] flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#F6F2EA] text-[#9A6C13] group-hover:bg-[#D8A63B] group-hover:text-[#18244B] transition-colors">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="font-editorial text-2xl font-bold text-[#18244B]">Lagos Hub</h3>
              <p className="text-sm text-[#46516F]">
                Headquartered in <strong className="text-[#18244B]">Lagos, Nigeria</strong> ·
                Serving West Africa, Pan-Africa &amp; the Global South.
              </p>
            </div>
            <a href="#consultation-desk" className="kgf-btn-outline w-full">
              <span>Book or Write ↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* Consultation Mode Switcher: Cal.com vs Written Inquiry + Sticky Quick Help Sidebar */}
      <section id="consultation-desk" className="space-y-8">
        <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Choose how to contact Kismet"
            className="inline-flex flex-wrap justify-center gap-2 rounded-full bg-[#FFFFFF] p-2 border border-[#DDD6C7] shadow-sm"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'calcom'}
              onClick={() => setMode('calcom')}
              className={`inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 font-ui text-sm font-bold transition-colors ${
                mode === 'calcom'
                  ? 'bg-[#C85A17] text-[#FFFFFF] shadow-sm'
                  : 'text-[#18244B] hover:bg-[#F6F2EA]'
              }`}
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Schedule a 30-Min Call</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'inquiry'}
              onClick={() => setMode('inquiry')}
              className={`inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 font-ui text-sm font-bold transition-colors ${
                mode === 'inquiry'
                  ? 'bg-[#18244B] text-[#F6F2EA] shadow-sm'
                  : 'text-[#18244B] hover:bg-[#F6F2EA]'
              }`}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Submit Written Inquiry</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left 8 Columns: Cal.com Scheduler OR Written Inquiry Form */}
          <div className="lg:col-span-8">
            {mode === 'calcom' ? (
              <div className="rounded-3xl bg-[#FFFFFF] border border-[#DDD6C7] overflow-hidden shadow-[0_20px_50px_-28px_rgba(24,36,75,0.2)]">
                <div className="p-6 sm:p-8 border-b border-[#DDD6C7] flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#F6F2EA]/60">
                  <div>
                    <p className="font-ui text-xs font-extrabold uppercase tracking-wider text-[#1F6E66]">
                      Direct Live Calendar
                    </p>
                    <h3 className="font-editorial text-3xl font-bold text-[#18244B] mt-1">
                      Book a Discovery Call or Partnership Briefing
                    </h3>
                  </div>
                  <a
                    href={SITE_CONFIG.calcomUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="kgf-btn-indigo shrink-0 !text-xs"
                  >
                    <span>Open Full Calendar</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="bg-[#FFFFFF] p-2 sm:p-4 space-y-3">
                  <iframe
                    src={`${SITE_CONFIG.calcomUrl}?embed=true&theme=light`}
                    title="Schedule a call with Kismet Global Foundation on Cal.com"
                    className="w-full h-[600px] rounded-2xl border border-[#DDD6C7]/60 bg-[#F6F2EA]/35"
                    allow="camera; microphone; fullscreen"
                    loading="lazy"
                  />
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-[#F6F2EA] px-4 py-3 text-xs text-[#46516F]">
                    <span>
                      Prefer a dedicated booking window or using strict browser privacy settings?
                    </span>
                    <a
                      href={SITE_CONFIG.calcomUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-ui font-extrabold text-[#1F6E66] hover:underline shrink-0"
                    >
                      <span>Open Booking Calendar</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-5">
                {/* Renalytica Timeline Selector Chips */}
                <div className="rounded-2xl bg-[#FFFFFF] border border-[#DDD6C7] p-5 space-y-3">
                  <p className="font-ui text-xs font-extrabold uppercase tracking-wider text-[#18244B]">
                    Preferred Response Timeline
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Immediate (Within 2 Weeks)', '1 to 2 Months', 'Planning Stage (3+ Months)'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTimeline(opt)}
                        className={`min-h-[40px] rounded-full px-4 py-1.5 font-ui text-xs font-bold transition-colors ${
                          timeline === opt
                            ? 'bg-[#C85A17] text-[#FFFFFF]'
                            : 'bg-[#F6F2EA] text-[#18244B] hover:bg-[#EFEAE0]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <PreLaunchConciergeForm
                  title="Send Us a Message"
                  subtitle="Whether you are a donor, local delivery organization, press writer, or community member—we read every note carefully."
                  subjectPrefix="Contact Inquiry"
                  submitLabel="Send Message to Kismet Team →"
                  accentPrimary
                  extraSummaryLines={[`Preferred Timeline: ${timeline}`]}
                  fields={[
                    {
                      name: 'topic',
                      label: 'How Can We Help You?',
                      type: 'select',
                      required: true,
                      options: [
                        'Institutional Giving / Founding Pledge',
                        'Local Delivery Partnership',
                        'Press, Media & Speaking Inquiry',
                        'Volunteer or Careers Question',
                        'General Community Question',
                      ],
                    },
                    { name: 'fullName', label: 'Your Full Name', type: 'text', required: true, placeholder: 'Tunde Balogun' },
                    { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
                    { name: 'org', label: 'Organization (Optional)', type: 'text', placeholder: 'Optional' },
                    { name: 'phone', label: 'Phone / WhatsApp (Optional)', type: 'text', placeholder: '+234 ...' },
                    {
                      name: 'message',
                      label: 'Tell Us About Your Question or Proposal',
                      type: 'textarea',
                      required: true,
                      placeholder: 'Share as much context as helpful...',
                    },
                  ]}
                />
              </div>
            )}
          </div>

          {/* Right 4 Columns: Sticky Quick Help Accordion (Renalytica Pattern) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-3xl bg-[#FFFFFF] border border-[#DDD6C7] p-7 space-y-5">
            <div className="flex items-center gap-2 text-[#1F6E66]">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <p className="font-ui text-xs font-extrabold uppercase tracking-wider">Quick Help</p>
            </div>
            <h3 className="font-editorial text-2xl font-bold text-[#18244B]">
              Common questions before reaching out
            </h3>

            <div className="divide-y divide-[#DDD6C7]">
              {QUICK_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className="py-3">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between gap-3 text-left font-ui text-sm font-bold text-[#18244B]"
                    >
                      <span>{item.q}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-all ${
                          isOpen ? 'bg-[#C85A17] text-[#FFFFFF] rotate-180' : 'bg-[#F6F2EA] text-[#18244B]'
                        }`}
                      >
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </button>
                    {isOpen && (
                      <p className="mt-2.5 text-xs leading-relaxed text-[#46516F]">{item.a}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
