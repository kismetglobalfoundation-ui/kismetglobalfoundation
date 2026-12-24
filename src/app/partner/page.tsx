import { Download, ArrowRight } from 'lucide-react';
import { buildPageMetadata } from '@/lib/seo';
import { SITE_CONFIG } from '@/data/site-config';
import { PreLaunchConciergeForm } from '@/components/shared/PreLaunchConciergeForm';
import { ParallaxPhoto } from '@/components/motion/GsapMotionPrimitives';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export const metadata = buildPageMetadata({
  title: 'Get Involved — Partner & Volunteer',
  description:
    'Co-fund local programs, deliver community impact across Nigeria and Africa, or share your skills as a Kismet Global Foundation mentor and volunteer.',
  path: '/partner',
});

export default function PartnerPage() {
  return (
    <div className="kgf-paper-surface">
      <section className="kgf-paper-surface relative overflow-hidden pt-12 pb-20 md:pt-18 md:pb-24">
        <BrushWashBackdrop variant="warm" />
        <div className="kgf-container relative z-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5 min-w-0">
              <span className="kgf-label-strip">GET INVOLVED</span>
              <h1 className="font-editorial text-[clamp(2.35rem,5.2vw,4.25rem)] font-bold text-[#18244B] leading-[1.02] text-balance">
                Build alongside local communities—not above them.
              </h1>
              <p className="text-lg sm:text-[1.2rem] text-[#46516F] leading-[1.68]">
                We team up with Nigerian and African delivery organizations, institutional
                co-funders, in-kind equipment donors, and hands-on skills mentors.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={SITE_CONFIG.organizationalProfilePdf}
                  download
                  className="kgf-btn-indigo !min-h-[48px]"
                >
                  <Download className="h-4 w-4 text-[#D8A63B]" aria-hidden="true" />
                  <span>Download Organizational Profile (PDF)</span>
                </a>
                <a href="#volunteer" className="kgf-btn-outline !min-h-[48px]">
                  <span>Join Volunteer Corps</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="lg:col-span-6 min-w-0">
              <ParallaxPhoto
                photoKey="partnerHero"
                caption="Co-designed local coalitions & hands-on skills mentorship"
                aspect="16/10"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="kgf-paint-teal relative overflow-hidden py-24 md:py-32">
        <RoughPaperEdge position="top" tone="parchment" seed={1} />
        <img
          src="/textures/splash-brush-sweep.webp"
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -top-20 -right-24 w-[440px] sm:w-[620px] h-auto opacity-28 mix-blend-screen rotate-12"
        />
        <img
          src="/textures/splash-earthy-burst.webp"
          loading="lazy"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -bottom-24 -left-24 w-[420px] sm:w-[580px] h-auto opacity-28 mix-blend-screen -rotate-12"
        />

        <div className="kgf-container relative z-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <PreLaunchConciergeForm
          title="Partner With Kismet"
          subtitle="For local organizations, training hubs, clinics, microfinance lenders, solar teams, and institutional co-funders."
          subjectPrefix="Partnership Inquiry"
          submitLabel="Send Partnership Note"
          accentPrimary
          fields={[
            { name: 'orgName', label: 'Organization Name', type: 'text', required: true, placeholder: 'Community Skills Hub Lagos' },
            { name: 'contactName', label: 'Your Name', type: 'text', required: true, placeholder: 'Amina Yusuf' },
            { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'contact@organization.org' },
            {
              name: 'partnershipTrack',
              label: 'How You Would Like to Partner',
              type: 'select',
              required: true,
              options: [
                'Local Delivery Partner (NGO / School / Clinic / Cooperative)',
                'Institutional Funder / Coalition',
                'Corporate Sponsor or In-Kind Support',
                'Research or University Collaboration',
              ],
            },
            {
              name: 'proposalSummary',
              label: 'Tell us about your work & region',
              type: 'textarea',
              required: true,
              placeholder: 'Share where you operate and how we could build together.',
            },
          ]}
        />

        <div id="volunteer">
          <PreLaunchConciergeForm
            title="Join the Kismet Volunteer Corps"
            subtitle="Serve through Community Outreach Teams, Skill-Based Fellows, or Community Ambassadors—with orientation, structured cohorts, and a Certificate of Service."
            subjectPrefix="Kismet Volunteer Corps Application"
            submitLabel="Join the Volunteer Corps"
            fields={[
              { name: 'fullName', label: 'Your Name', type: 'text', required: true, placeholder: 'Seyi Adeyemi' },
              { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
              {
                name: 'corpsTrack',
                label: 'Preferred Volunteer Corps Track',
                type: 'select',
                required: true,
                options: [
                  'Community Outreach Team (Health drives, workshops & relief)',
                  'Skill-Based Fellow (Tech, healthcare, finance, solar, or comms)',
                  'Community Ambassador (City or campus representation)',
                ],
              },
              {
                name: 'skillArea',
                label: 'Primary Area of Contribution',
                type: 'select',
                required: true,
                options: [
                  'Digital & Vocational Mentorship',
                  'Licensed Healthcare Outreach',
                  'Small Business Bookkeeping & Advisory',
                  'Solar & Clean Energy Engineering',
                  'Community Drives & Logistics',
                ],
              },
              { name: 'location', label: 'City & Availability', type: 'text', required: true, placeholder: 'Lagos (Weekends / 4+ hrs/month) or Remote' },
              {
                name: 'background',
                label: 'Short Note About Your Background',
                type: 'textarea',
                placeholder: 'Tell us how you want to learn, serve, and lead with Kismet.',
              },
            ]}
          />
        </div>
        </div>
      </section>
    </div>
  );
}
