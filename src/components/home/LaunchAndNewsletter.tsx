import { PreLaunchConciergeForm } from '@/components/shared/PreLaunchConciergeForm';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';

export function LaunchAndNewsletter() {
  return (
    <section
      id="launch-event"
      aria-labelledby="launch-newsletter-heading"
      className="kgf-paper-surface relative overflow-hidden py-24 md:py-32"
    >
      <RoughPaperEdge position="top" tone="warm" seed={1} />
      <BrushWashBackdrop variant="warm" className="opacity-65" />
      <div className="kgf-container relative z-10">
        <div className="max-w-2xl mb-12">
          <span className="kgf-label-strip mb-4">STAY IN TOUCH</span>
          <h2
            id="launch-newsletter-heading"
            className="font-editorial text-4xl sm:text-5xl font-semibold text-[#18244B]"
          >
            Come say hello.
          </h2>
          <p className="mt-3 text-base sm:text-lg text-[#46516F]">
            Join our Lagos town hall, watch online, or get short plain-English updates when programs open.
          </p>
        </div>

        <div id="newsletter" className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <PreLaunchConciergeForm
            title="Reserve Your Town Hall Seat"
            subtitle="Join us in Lagos or online for our founding public conversation."
            subjectPrefix="Founding Town Hall RSVP"
            submitLabel="Reserve Seat"
            fields={[
              { name: 'fullName', label: 'Your Name', type: 'text', required: true, placeholder: 'Adaeze Okafor' },
              { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
              {
                name: 'attendance',
                label: 'How You Would Like to Join',
                type: 'select',
                required: true,
                options: ['Lagos In-Person', 'Global Livestream', 'Press / Community Partner'],
              },
              { name: 'organization', label: 'Organization (Optional)', type: 'text', placeholder: 'Optional' },
            ]}
          />

          <PreLaunchConciergeForm
            title="Get Plain-English Updates"
            subtitle="Hear first when scholarships, small-business backing, and open playbooks go live."
            subjectPrefix="Kismet Updates Sign-Up"
            submitLabel="Join the List"
            subscribeNewsletter
            fields={[
              { name: 'fullName', label: 'Your Name', type: 'text', required: true, placeholder: 'Tunde Balogun' },
              { name: 'email', label: 'Email Address', type: 'email', required: true, placeholder: 'you@example.com' },
              {
                name: 'interest',
                label: 'What Interests You Most',
                type: 'select',
                required: true,
                options: [
                  'All Foundation News & Reports',
                  'Training & Small-Business Programs',
                  'Giving & Institutional Partnerships',
                  'Free Ebooks & Public Seminars',
                ],
              },
              { name: 'location', label: 'City / Country (Optional)', type: 'text', placeholder: 'Lagos, Nigeria' },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
