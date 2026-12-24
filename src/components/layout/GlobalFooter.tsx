import Link from 'next/link';
import { ArrowUpRight, Calendar, Instagram, Linkedin, Youtube, Send } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { AnimatedFooterBrand } from './AnimatedFooterBrand';
import { CookieSettingsButton } from './CookieSettingsButton';
import { SITE_CONFIG } from '@/data/site-config';

function SocialPlatformIcon({ id }: { id: string }) {
  switch (id) {
    case 'instagram':
      return <Instagram className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />;
    case 'youtube':
      return <Youtube className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />;
    case 'telegram':
      return <Send className="h-3.5 w-3.5 text-[#D8A63B] shrink-0" aria-hidden="true" />;
    case 'x':
      return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-[#D8A63B] shrink-0" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case 'pinterest':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-[#D8A63B] shrink-0" aria-hidden="true">
          <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.356 9.318-.087-.79-.166-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.6-.299-1.486c0-1.39.806-2.428 1.81-2.428.852 0 1.264.64 1.264 1.408 0 .858-.546 2.14-.828 3.33-.236.995.5 1.807 1.48 1.807 1.778 0 3.144-1.874 3.144-4.58 0-2.393-1.72-4.068-4.176-4.068-2.845 0-4.516 2.135-4.516 4.34 0 .859.331 1.781.745 2.281a.3.3 0 0 1 .069.288l-.278 1.133c-.044.183-.145.223-.335.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.965-.525-2.291-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
        </svg>
      );
    default:
      return null;
  }
}

/**
 * Ed Sheeran x Two26 Flagship Footer with Recognizable Social Icons, Generous Readable Copy & Centered Motion "KISMET"
 */
export function GlobalFooter() {
  const year = new Date().getFullYear();

  return (
    <footer id="kgf-site-footer" className="kgf-dark bg-[#18244B] text-[#F6F2EA] overflow-hidden">
      {/* Ed Sheeran warm Sovereign Gold top ribbon */}
      <div className="h-3.5 w-full bg-[#D8A63B]" aria-hidden="true" />

      <div className="kgf-container pt-16 pb-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12 pb-14 border-b border-[#F6F2EA]/16">
          {/* Identity & Direct Desk */}
          <div className="lg:col-span-4 space-y-5">
            <BrandMark variant="wordmark" surface="dark" />
            <p className="font-editorial text-2xl sm:text-[1.75rem] italic text-[#D8A63B]">
              {SITE_CONFIG.primaryTagline}
            </p>
            <p className="text-[0.98rem] sm:text-base leading-relaxed text-[#F6F2EA]/86 max-w-sm">
              {SITE_CONFIG.mission}
            </p>
            <p className="font-data text-xs uppercase tracking-[0.16em] text-[#F6F2EA]/68">
              {SITE_CONFIG.supportingTagline}
            </p>
            <div className="space-y-2 pt-1 text-[0.96rem] sm:text-base text-[#F6F2EA]/90">
              <p>{SITE_CONFIG.registeredAddressCopy}</p>
              <p>
                <a
                  href={`mailto:${SITE_CONFIG.contactEmail}`}
                  className="hover:text-[#D8A63B] underline underline-offset-4 transition-colors"
                >
                  {SITE_CONFIG.contactEmail}
                </a>
              </p>
              <p>
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="hover:text-[#D8A63B] underline underline-offset-4 transition-colors"
                >
                  {SITE_CONFIG.whatsappDisplay}
                </a>
              </p>
            </div>
          </div>

          {/* Our Work */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-ui text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#D8A63B]">
              Our Work
            </h2>
            <ul className="space-y-3 text-[0.96rem] sm:text-base text-[#F6F2EA]/88">
              <li><Link href="/programs" className="hover:text-[#D8A63B] transition-colors">All 6 Pillars</Link></li>
              <li><Link href="/impact" className="hover:text-[#D8A63B] transition-colors">Annual Impact</Link></li>
              <li><Link href="/programs/skills-to-work" className="hover:text-[#D8A63B] transition-colors">Skills to Work</Link></li>
              <li><Link href="/programs/capital-access" className="hover:text-[#D8A63B] transition-colors">Capital Access</Link></li>
              <li><Link href="/programs/kismet-lab" className="hover:text-[#D8A63B] transition-colors">Kismet Lab</Link></li>
              <li><Link href="/apply" className="hover:text-[#D8A63B] transition-colors">Apply</Link></li>
            </ul>
          </div>

          {/* Foundation & Press */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-ui text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#D8A63B]">
              Foundation &amp; Stories
            </h2>
            <ul className="space-y-3 text-[0.96rem] sm:text-base text-[#F6F2EA]/88">
              <li><Link href="/about" className="hover:text-[#D8A63B] transition-colors">About &amp; Governance</Link></li>
              <li><Link href="/gallery" className="hover:text-[#D8A63B] transition-colors">Gallery</Link></li>
              <li><Link href="/news" className="hover:text-[#D8A63B] transition-colors">News &amp; Pressroom</Link></li>
              <li><Link href="/blog" className="hover:text-[#D8A63B] transition-colors">Blog &amp; Essays</Link></li>
              <li><Link href="/ebooks" className="hover:text-[#D8A63B] transition-colors">Free Playbooks</Link></li>
              <li><Link href="/events" className="hover:text-[#D8A63B] transition-colors">Events &amp; Seminars</Link></li>
              <li><Link href="/careers" className="hover:text-[#D8A63B] transition-colors">Careers &amp; Fellowships</Link></li>
            </ul>
          </div>

          {/* Connect & Socials with Recognizable Platform Icons */}
          <div className="lg:col-span-3 space-y-5">
            <h2 className="font-ui text-[13px] font-extrabold uppercase tracking-[0.16em] text-[#D8A63B]">
              Connect
            </h2>
            <div className="flex flex-wrap gap-2">
              {SITE_CONFIG.socialProfiles.map((profile) => (
                <a
                  key={profile.id}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#F6F2EA]/24 bg-[#F6F2EA]/8 px-3.5 py-1.5 font-ui text-[13px] font-bold text-[#F6F2EA] hover:border-[#D8A63B] hover:bg-[#101936] hover:text-[#D8A63B] transition-all"
                >
                  <SocialPlatformIcon id={profile.id} />
                  <span>{profile.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-65 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" aria-hidden="true" />
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-3 pt-1">
              <Link href="/donate" className="kgf-cta-primary w-full text-center">
                Support a Fair Start
              </Link>
              <a
                href={SITE_CONFIG.calcomUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="kgf-btn-outline-light w-full text-center whitespace-nowrap"
              >
                <Calendar className="h-4 w-4 text-[#D8A63B] shrink-0" aria-hidden="true" />
                <span>Schedule a Call</span>
              </a>
            </div>
          </div>
        </div>

        {/* Clean Legal Strip */}
        <div className="pt-7 pb-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-[13.5px] sm:text-sm text-[#F6F2EA]/78">
          <p>© {year} {SITE_CONFIG.officialName} · {SITE_CONFIG.headquartersLabel}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/contact" className="hover:text-[#D8A63B]">Contact</Link>
            <Link href="/join" className="hover:text-[#D8A63B]">Join</Link>
            <Link href="/faq" className="hover:text-[#D8A63B]">FAQ</Link>
            <Link href="/about#whistleblower" className="hover:text-[#D8A63B]">Confidential Oversight</Link>
            <Link href="/legal/ndpa-privacy" className="hover:text-[#D8A63B]">Privacy</Link>
            <CookieSettingsButton />
            <Link href="/legal/terms" className="hover:text-[#D8A63B]">Terms</Link>
          </div>
        </div>
      </div>

      {/* Mathematically Centered Motion-Designed Concept 08 "KISMET" Wordmark */}
      <AnimatedFooterBrand />
    </footer>
  );
}
