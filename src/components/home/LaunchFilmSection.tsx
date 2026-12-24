'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Play, RotateCcw, Subtitles } from 'lucide-react';

const FILM_PILLARS = [
  { index: '01', label: 'Education & Tech' },
  { index: '02', label: 'Healthcare' },
  { index: '03', label: 'Nutrition' },
  { index: '04', label: 'Local Enterprise' },
] as const;

/**
 * Cinema-grade 30-second Official Launch Film section positioned directly beneath
 * the homepage FullBleedHeroCarousel. Uses a dark midnight-indigo theater band so
 * it hands off seamlessly from the hero's #101936 parallax overlay before opening
 * into the warm parchment HeroFlagship section below.
 */
export function LaunchFilmSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hasStarted, setHasStarted] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);
  const [captionsOn, setCaptionsOn] = useState(false);

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (hasEnded) {
      video.currentTime = 0;
      setHasEnded(false);
    }
    setHasStarted(true);
    void video.play().catch(() => {
      // If autoplay/play promise rejects, native controls remain available
    });
  };

  const toggleCaptions = () => {
    const video = videoRef.current;
    if (!video || !video.textTracks || video.textTracks.length === 0) return;
    const track = video.textTracks[0];
    const next = !captionsOn;
    track.mode = next ? 'showing' : 'hidden';
    setCaptionsOn(next);
  };

  return (
    <section
      id="launch-film"
      aria-labelledby="launch-film-heading"
      className="relative z-[2] overflow-hidden bg-[#101936] text-[#F6F2EA] py-16 sm:py-20 lg:py-24 border-y border-[#D8A63B]/20"
    >
      {/* Subtle atmospheric sovereign-gold radial cinema glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(216,166,59,0.12) 0%, rgba(16,25,54,0) 70%)',
        }}
      />

      <div className="kgf-container relative z-10">
        {/* Editorial Header Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end pb-8 sm:pb-10">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#D8A63B]" aria-hidden="true" />
              <span className="font-data text-xs sm:text-[13px] font-semibold uppercase tracking-[0.22em] text-[#D8A63B]">
                Official Launch Film &middot; 00:30
              </span>
            </div>
            <h2
              id="launch-film-heading"
              className="font-editorial text-[clamp(2rem,4.2vw,3.65rem)] font-bold leading-[1.03] tracking-[-0.02em] text-[#F6F2EA] text-balance"
            >
              Potential meets{' '}
              <em className="italic font-semibold text-[#D8A63B]">real-world action.</em>
            </h2>
          </div>

          <div className="lg:col-span-5 space-y-4 lg:pb-1">
            <p className="text-sm sm:text-base leading-relaxed text-[#F6F2EA]/80">
              Watch how Kismet Global Foundation invests in education, digital literacy,
              healthcare, nutrition, and local entrepreneurs across Nigeria and beyond.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="/partner"
                className="group inline-flex items-center gap-2 font-ui text-xs sm:text-sm font-bold uppercase tracking-[0.14em] text-[#D8A63B] hover:text-[#F6F2EA] transition-colors"
              >
                <span>Partner With Us</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 font-ui text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#F6F2EA]/75 hover:text-[#F6F2EA] transition-colors"
              >
                <span>Explore Programs</span>
              </Link>
            </div>
          </div>
        </div>

        {/* 16:9 Cinema Frame */}
        <div className="relative rounded-sm border border-[#D8A63B]/45 bg-[#090F24] p-1.5 sm:p-2.5 shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
          <div className="relative aspect-video w-full overflow-hidden bg-[#090F24]">
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              poster="/video/kgf-launch-film-poster.jpg"
              controls={hasStarted}
              playsInline
              preload="metadata"
              onPlay={() => {
                setHasStarted(true);
                setHasEnded(false);
              }}
              onEnded={() => {
                setHasEnded(true);
              }}
            >
              <source src="/video/kgf-launch-film-30s.mp4" type="video/mp4" />
              <track
                kind="captions"
                src="/video/kgf-launch-film-captions.vtt"
                srcLang="en"
                label="English"
              />
              Your browser does not support embedded HTML5 video.
            </video>

            {/* Prestige Poster Play Overlay (before playback or cleanly on Replay) */}
            {(!hasStarted || hasEnded) && (
              <button
                type="button"
                onClick={handlePlay}
                aria-label={
                  hasEnded
                    ? 'Replay Kismet Global Foundation 30-second launch film'
                    : 'Play Kismet Global Foundation 30-second launch film'
                }
                className="group absolute inset-0 flex flex-col items-center justify-center bg-[#090F24]/30 hover:bg-[#090F24]/20 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D8A63B]"
              >
                <span className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full bg-[#D8A63B] text-[#101936] shadow-[0_14px_44px_rgba(216,166,59,0.48)] transition-transform duration-300 group-hover:scale-108">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-full border border-[#D8A63B]/55 transition-transform duration-300 group-hover:scale-110"
                  />
                  {hasEnded ? (
                    <RotateCcw className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true" />
                  ) : (
                    <Play className="h-8 w-8 sm:h-9 sm:w-9 ml-1 fill-current" aria-hidden="true" />
                  )}
                </span>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#F6F2EA]/30 bg-[#101936]/85 px-4 py-1.5 font-data text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F2EA] backdrop-blur-sm">
                  {hasEnded ? 'Watch Again · 00:30' : 'Watch Launch Film · 00:30'}
                </span>
              </button>
            )}
          </div>
        </div>

        {/* Bottom Pillar Strip + Optional Caption Toggle */}
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-[#F6F2EA]/12 pt-5">
          <div className="grid grid-cols-2 gap-x-6 gap-y-2 sm:flex sm:flex-wrap sm:items-center sm:gap-x-7">
            {FILM_PILLARS.map((item) => (
              <div key={item.index} className="inline-flex items-center gap-2">
                <span className="font-data text-xs font-semibold text-[#D8A63B]">
                  {item.index}
                </span>
                <span className="font-ui text-xs sm:text-[13px] font-semibold tracking-[0.06em] text-[#F6F2EA]/85">
                  {item.label}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {hasStarted && (
              <button
                type="button"
                onClick={toggleCaptions}
                aria-pressed={captionsOn}
                className="inline-flex items-center gap-1.5 rounded-sm border border-[#F6F2EA]/25 px-3 py-1 font-data text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F6F2EA]/85 hover:border-[#D8A63B] hover:text-[#D8A63B] transition-colors cursor-pointer"
              >
                <Subtitles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{captionsOn ? 'CC On' : 'CC Track'}</span>
              </button>
            )}
            <span className="font-data text-[11px] uppercase tracking-[0.18em] text-[#F6F2EA]/55">
              Lagos, Nigeria &middot; Fortune, Made Fair
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
