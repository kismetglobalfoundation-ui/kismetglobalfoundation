'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site-config';
import { BrushWashBackdrop } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge, type PaperEdgeTone } from '@/components/shared/RoughPaperEdge';

interface ElfsightSocialFeedProps {
  heading?: string;
  subheading?: string;
  topEdgeTone?: PaperEdgeTone | 'none';
}

export function ElfsightSocialFeed({
  heading = 'Follow the journey.',
  subheading = 'Stories, moments, and updates from our communities across our social channels.',
  topEdgeTone = 'ivory',
}: ElfsightSocialFeedProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad) return;
    if (!document.querySelector(`script[src="${SITE_CONFIG.elfsight.scriptSrc}"]`)) {
      const script = document.createElement('script');
      script.src = SITE_CONFIG.elfsight.scriptSrc;
      script.async = true;
      document.body.appendChild(script);
    }
  }, [shouldLoad]);

  return (
    <section
      ref={hostRef}
      aria-labelledby="kgf-social-feed-heading"
      className="kgf-paper-warm relative overflow-hidden py-24 md:py-28"
    >
      {topEdgeTone !== 'none' && <RoughPaperEdge position="top" tone={topEdgeTone} seed={2} />}
      <BrushWashBackdrop variant="gold" className="opacity-50" />
      <div className="kgf-container relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl">
            <p className="font-ui text-xs font-extrabold uppercase tracking-[0.16em] text-[#1F6E66] mb-2">
              Community Updates
            </p>
            <h2
              id="kgf-social-feed-heading"
              className="font-editorial text-4xl sm:text-5xl font-semibold text-[#18244B]"
            >
              {heading}
            </h2>
            <p className="mt-2.5 text-[#46516F] text-base">{subheading}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {SITE_CONFIG.socialProfiles.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#FFFFFF] px-4 py-1.5 font-ui text-xs font-bold text-[#18244B] shadow-sm hover:bg-[#18244B] hover:text-[#F6F2EA] transition-colors"
              >
                <span>{s.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-[#FFFFFF] p-5 sm:p-8 shadow-[0_20px_50px_-30px_rgba(24,36,75,0.16)] min-h-[300px]">
          <div
            className={`elfsight-app-${SITE_CONFIG.elfsight.socialFeedId}`}
            data-elfsight-app-lazy=""
          />
          {!shouldLoad && (
            <p className="text-center font-ui text-sm text-[#46516F] py-16">
              Loading community feed…
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
