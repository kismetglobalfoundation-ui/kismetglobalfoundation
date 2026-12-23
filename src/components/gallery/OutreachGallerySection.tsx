'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Camera,
  ChevronLeft,
  ChevronRight,
  Expand,
  GalleryHorizontalEnd,
  Hash,
  LayoutGrid,
  MapPin,
  X,
} from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  type GalleryCategory,
  type GalleryMoment,
} from '@/data/gallery';
import { PEXELS_MANIFEST } from '@/data/pexels-manifest';
import { BrushWashBackdrop, PolaroidPaintBloom } from '@/components/shared/BrushWashBackdrop';
import { RoughPaperEdge } from '@/components/shared/RoughPaperEdge';
import { ShiningIcon } from '@/components/shared/ShiningIcon';

interface OutreachGallerySectionProps {
  id?: string;
  eyebrow?: string;
  heading: string;
  subcopy?: string;
  moments: GalleryMoment[];
  mode?: 'compact' | 'full';
  defaultView?: 'slider' | 'grid';
  surface?: 'paper' | 'white' | 'gold';
  backdropVariant?: 'warm' | 'teal' | 'gold';
  showViewAllCta?: boolean;
}

/**
 * Interactive Ed Sheeran-Inspired Earthy Polaroid Field Gallery
 * - Built-in View Switcher: 3D Perspective Coverflow Slider <-> Polaroid Grid
 * - Clickable outreach category tabs AND clickable #tag filters on every card
 * - Paint-spray bursts blooming directly behind featured Polaroid frames
 * - Full accessible keyboard-navigable Lightbox modal
 */
export function OutreachGallerySection({
  id = 'field-gallery',
  eyebrow = 'FIELD GALLERY',
  heading,
  subcopy,
  moments,
  mode = 'compact',
  defaultView = 'grid',
  surface = 'paper',
  backdropVariant = 'warm',
  showViewAllCta = false,
}: OutreachGallerySectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('All');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'slider' | 'grid'>(defaultView);
  const [coverIdx, setCoverIdx] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const availableCategories = useMemo(() => {
    const present = new Set(moments.map((m) => m.category));
    return GALLERY_CATEGORIES.filter((cat) => cat === 'All' || present.has(cat));
  }, [moments]);

  const popularTags = useMemo(() => {
    const counts = new Map<string, number>();
    moments.forEach((m) => {
      m.tags.forEach((t) => counts.set(t, (counts.get(t) ?? 0) + 1));
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([tag]) => tag)
      .slice(0, mode === 'full' ? 12 : 6);
  }, [moments, mode]);

  const filteredMoments = useMemo(() => {
    return moments.filter((m) => {
      const catOk = selectedCategory === 'All' || m.category === selectedCategory;
      const tagOk = !selectedTag || m.tags.includes(selectedTag);
      return catOk && tagOk;
    });
  }, [moments, selectedCategory, selectedTag]);

  const safeCoverIdx =
    filteredMoments.length > 0 ? coverIdx % filteredMoments.length : 0;

  useEffect(() => {
    setCoverIdx(0);
  }, [selectedCategory, selectedTag]);

  // Gentle auto-advance in 3D Coverflow Slider mode when not hovered or in lightbox
  useEffect(() => {
    if (viewMode !== 'slider' || sliderPaused || lightboxIndex !== null || filteredMoments.length < 2) {
      return;
    }
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setCoverIdx((i) => (i + 1) % filteredMoments.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [viewMode, sliderPaused, lightboxIndex, filteredMoments.length]);

  const activeLightbox =
    lightboxIndex !== null ? filteredMoments[lightboxIndex] ?? null : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((i) => (i === null ? null : (i + 1) % filteredMoments.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + filteredMoments.length) % filteredMoments.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, filteredMoments.length]);

  const handleTagClick = (tag: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSelectedTag((prev) => (prev === tag ? null : tag));
    setLightboxIndex(null);
  };

  const prevSlide = () =>
    setCoverIdx((i) => (i - 1 + filteredMoments.length) % Math.max(1, filteredMoments.length));
  const nextSlide = () =>
    setCoverIdx((i) => (i + 1) % Math.max(1, filteredMoments.length));

  const surfaceClass =
    surface === 'gold'
      ? 'kgf-paint-gold text-[#18244B]'
      : surface === 'white'
      ? 'kgf-paper-ivory'
      : 'kgf-paper-surface';

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`${surfaceClass} relative overflow-hidden py-24 sm:py-28`}
    >
      {surface === 'gold' && (
        <>
          <RoughPaperEdge position="top" tone="parchment" seed={1} />
          <RoughPaperEdge position="bottom" tone="parchment" seed={2} />
          <img
            src="/textures/splash-brush-sweep.webp"
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none select-none absolute -top-20 -right-20 w-[440px] sm:w-[600px] h-auto opacity-45 rotate-12"
          />
        </>
      )}
      {surface !== 'gold' && <BrushWashBackdrop variant={backdropVariant} />}

      <div className="kgf-container relative z-10 space-y-9">
        {/* Header Row + View Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3 min-w-0">
            <div className="flex items-center gap-3">
              <ShiningIcon icon={Camera} tone="terracotta" size="sm" />
              <span className="kgf-label-strip">{eyebrow}</span>
            </div>
            <h2
              id={`${id}-heading`}
              className="font-editorial text-[clamp(2.1rem,4.5vw,3.6rem)] font-bold text-[#18244B] leading-[1.04] text-balance"
            >
              {heading}
            </h2>
            {subcopy && (
              <p className="text-base sm:text-lg text-[#46516F] leading-relaxed max-w-xl">
                {subcopy}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {/* 3D Coverflow Slider <-> Polaroid Grid Switcher */}
            <div
              role="group"
              aria-label="Gallery layout view"
              className="inline-flex items-center rounded-full border border-[#DDD6C7] bg-[#FFFFFF]/90 p-1 shadow-sm"
            >
              <button
                type="button"
                onClick={() => setViewMode('slider')}
                aria-pressed={viewMode === 'slider'}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-ui text-xs font-extrabold transition-all cursor-pointer ${
                  viewMode === 'slider'
                    ? 'bg-[#18244B] text-[#F6F2EA] shadow-sm'
                    : 'text-[#18244B] hover:bg-[#EFEAE0]'
                }`}
              >
                <GalleryHorizontalEnd className="h-3.5 w-3.5" aria-hidden="true" />
                <span>3D Slider</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-ui text-xs font-extrabold transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#18244B] text-[#F6F2EA] shadow-sm'
                    : 'text-[#18244B] hover:bg-[#EFEAE0]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Grid</span>
              </button>
            </div>

            {showViewAllCta && (
              <Link href="/gallery" className="kgf-btn-indigo !min-h-[46px]">
                <span>Explore Full Gallery</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {/* Category Filter Tabs + Clickable Outreach Hashtag Ribbon */}
        <div className="space-y-4">
          <div
            role="tablist"
            aria-label="Filter gallery by outreach category"
            className="flex flex-wrap items-center gap-2"
          >
            {availableCategories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[42px] rounded-full px-4 py-2 font-ui text-xs font-extrabold tracking-wide transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#18244B] text-[#F6F2EA] border-[#18244B] shadow-sm'
                      : 'bg-[#FFFFFF]/90 text-[#18244B] border-[#DDD6C7] hover:border-[#18244B]/40 hover:bg-[#EFEAE0]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-data text-[11px] font-semibold uppercase tracking-wider text-[#46516F] mr-1">
              <Hash className="h-3.5 w-3.5 text-[#C85A17]" aria-hidden="true" />
              <span>Tags:</span>
            </span>
            {popularTags.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagClick(tag)}
                  aria-pressed={active}
                  className={`rounded-full px-3 py-1 font-data text-[11px] font-semibold transition-all cursor-pointer border ${
                    active
                      ? 'bg-[#1F6E66] text-[#FFFFFF] border-[#1F6E66] shadow-sm'
                      : 'bg-[#FFFFFF]/80 text-[#18244B]/85 border-[#DDD6C7] hover:border-[#1F6E66] hover:text-[#1F6E66]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
            {(selectedCategory !== 'All' || selectedTag) && (
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedTag(null);
                }}
                className="ml-1 inline-flex items-center gap-1 rounded-full bg-[#C85A17]/12 px-3 py-1 font-ui text-[11px] font-bold text-[#C85A17] hover:bg-[#C85A17] hover:text-[#FFFFFF] transition-colors cursor-pointer"
              >
                <X className="h-3 w-3" aria-hidden="true" />
                <span>Clear Filter ({filteredMoments.length})</span>
              </button>
            )}
          </div>
        </div>

        {/* Empty State / 3D Coverflow Slider / Polaroid Grid */}
        {filteredMoments.length === 0 ? (
          <div className="rounded-3xl bg-[#FFFFFF] border border-[#DDD6C7] p-12 text-center space-y-4">
            <p className="font-editorial text-2xl font-bold text-[#18244B]">
              No moments match that exact combination yet.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTag(null);
              }}
              className="kgf-btn-indigo"
            >
              Show All Moments
            </button>
          </div>
        ) : viewMode === 'slider' ? (
          /* ================= 3D PERSPECTIVE COVERFLOW SLIDER ================= */
          <div
            onMouseEnter={() => setSliderPaused(true)}
            onMouseLeave={() => setSliderPaused(false)}
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
              if (dx > 40) prevSlide();
              if (dx < -40) nextSlide();
              touchStartX.current = null;
            }}
            className="relative pt-4 pb-2"
          >
            <div className="relative mx-auto min-h-[470px] sm:min-h-[530px] w-full max-w-5xl [perspective:1400px] flex items-center justify-center overflow-visible">
              <PolaroidPaintBloom variant="burst" className="!inset-x-10 !-inset-y-6 opacity-85" />

              {filteredMoments.map((item, idx) => {
                const record = PEXELS_MANIFEST[item.photoKey];
                if (!record) return null;

                const count = filteredMoments.length;
                let offset = idx - safeCoverIdx;
                if (count > 2) {
                  if (offset > Math.floor(count / 2)) offset -= count;
                  if (offset < -Math.floor(count / 2)) offset += count;
                }

                const absOffset = Math.abs(offset);
                const visible = absOffset <= 2;
                const isCenter = offset === 0;

                const translateX = offset * 62; // percentage shift
                const translateZ = -absOffset * 130;
                const rotateY = offset * -18;
                const rotateZ = isCenter ? 0 : offset * 2.4;
                const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.7;
                const opacity = isCenter ? 1 : absOffset === 1 ? 0.88 : 0.45;

                return (
                  <article
                    key={item.id}
                    aria-hidden={!visible}
                    style={{
                      transform: `translate3d(${translateX}%, 0px, ${translateZ}px) rotateY(${rotateY}deg) rotate(${rotateZ}deg) scale(${scale})`,
                      zIndex: 30 - absOffset * 8,
                      opacity: visible ? opacity : 0,
                      pointerEvents: visible ? 'auto' : 'none',
                    }}
                    className="absolute w-[88%] sm:w-[68%] md:w-[52%] max-w-[520px] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
                  >
                    <div
                      role="button"
                      tabIndex={isCenter ? 0 : -1}
                      onClick={() => (isCenter ? setLightboxIndex(idx) : setCoverIdx(idx))}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          if (isCenter) setLightboxIndex(idx);
                          else setCoverIdx(idx);
                        }
                      }}
                      aria-label={
                        isCenter
                          ? `Expand photo: ${item.title}`
                          : `Slide to: ${item.title}`
                      }
                      className="kgf-polaroid group cursor-pointer shadow-[0_32px_72px_-24px_rgba(24,36,75,0.42)]"
                    >
                      <div className="relative aspect-[4/2.9] w-full overflow-hidden rounded-[3px] bg-[#18244B]">
                        <Image
                          src={record.image}
                          alt={record.alt}
                          fill
                          sizes="(max-width: 768px) 90vw, 520px"
                          className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                          placeholder="blur"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#101936]/55 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                          <span
                            style={{ backgroundColor: item.accentHex }}
                            className="rounded-full px-3 py-1 font-ui text-[10.5px] font-extrabold uppercase tracking-wider text-[#FFFFFF] shadow-sm"
                          >
                            {item.activationBadge}
                          </span>
                          {isCenter && (
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#101936]/82 text-[#F6F2EA] backdrop-blur-md group-hover:bg-[#D8A63B] group-hover:text-[#101936] transition-colors">
                              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          )}
                        </div>
                        <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#101936]/82 backdrop-blur-md px-3 py-1 font-data text-[10.5px] font-semibold text-[#F6F2EA]">
                          <MapPin className="h-3 w-3 text-[#D8A63B] shrink-0" aria-hidden="true" />
                          <span>{item.location}</span>
                        </div>
                      </div>

                      <div className="pt-3.5 pb-1 px-1 space-y-2.5">
                        <div>
                          <h3 className="font-editorial text-2xl font-bold text-[#18244B] leading-snug">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#46516F] leading-snug mt-0.5">
                            {item.caption}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => {
                            const isSelected = selectedTag === tag;
                            return (
                              <button
                                key={tag}
                                type="button"
                                onClick={(e) => handleTagClick(tag, e)}
                                className={`rounded-full px-2.5 py-0.5 font-data text-[10.5px] font-semibold transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#1F6E66] text-[#FFFFFF]'
                                    : 'bg-[#F6F2EA] text-[#18244B]/85 hover:bg-[#18244B] hover:text-[#F6F2EA]'
                                }`}
                              >
                                {tag}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Coverflow Controls Bar */}
            <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous gallery photo"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#18244B]/22 bg-[#FFFFFF] text-[#18244B] shadow-sm hover:bg-[#18244B] hover:text-[#F6F2EA] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-0.5">
                {filteredMoments.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    aria-label={`Jump to ${m.title}`}
                    onMouseEnter={() => setCoverIdx(idx)}
                    onClick={() => setCoverIdx(idx)}
                    className="inline-flex min-h-[36px] items-center justify-center px-1 cursor-pointer"
                  >
                    <span
                      className={`block h-2.5 rounded-full transition-all duration-300 ${
                        idx === safeCoverIdx
                          ? 'w-9 bg-[#18244B]'
                          : 'w-2.5 bg-[#18244B]/25 hover:bg-[#18244B]/55'
                      }`}
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next gallery photo"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#18244B] text-[#F6F2EA] shadow-sm hover:bg-[#1F6E66] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        ) : (
          /* ================= TACTILE POLAROID GRID ================= */
          <div
            className={`grid grid-cols-1 gap-8 sm:grid-cols-2 ${
              mode === 'compact' && moments.length === 4 ? 'lg:grid-cols-2 xl:grid-cols-4' : 'lg:grid-cols-3'
            }`}
          >
            {filteredMoments.map((item, idx) => {
              const record = PEXELS_MANIFEST[item.photoKey];
              if (!record) return null;

              return (
                <article key={item.id} className="relative group">
                  {item.featured && (
                    <PolaroidPaintBloom
                      variant={idx % 2 === 0 ? 'burst' : 'sweep'}
                      className="!-inset-8 opacity-75 group-hover:opacity-95 transition-opacity duration-500"
                    />
                  )}

                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setLightboxIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setLightboxIndex(idx);
                      }
                    }}
                    aria-label={`Open photo: ${item.title} (${item.location})`}
                    style={{ transform: `rotate(${item.tiltDeg}deg)` }}
                    className="kgf-polaroid relative z-10 h-full flex flex-col cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:!rotate-0 hover:-translate-y-2 hover:shadow-[0_32px_68px_-24px_rgba(24,36,75,0.38)]"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[3px] bg-[#18244B]">
                      <Image
                        src={record.image}
                        alt={record.alt}
                        fill
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 31vw"
                        className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                        placeholder="blur"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#101936]/55 via-transparent to-transparent opacity-80 pointer-events-none" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                        <span
                          style={{ backgroundColor: item.accentHex }}
                          className="rounded-full px-3 py-1 font-ui text-[10.5px] font-extrabold uppercase tracking-wider text-[#FFFFFF] shadow-sm"
                        >
                          {item.activationBadge}
                        </span>
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#101936]/80 text-[#F6F2EA] backdrop-blur-md opacity-85 group-hover:bg-[#D8A63B] group-hover:text-[#101936] transition-colors">
                          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-[#101936]/82 backdrop-blur-md px-3 py-1 font-data text-[10.5px] font-semibold text-[#F6F2EA]">
                        <MapPin className="h-3 w-3 text-[#D8A63B] shrink-0" aria-hidden="true" />
                        <span>{item.location}</span>
                      </div>
                    </div>

                    <div className="pt-3.5 pb-1 px-1 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1">
                        <h3 className="font-editorial text-xl sm:text-2xl font-bold text-[#18244B] leading-snug group-hover:text-[#1F6E66] transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#46516F] leading-snug">{item.caption}</p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.tags.map((tag) => {
                          const isSelected = selectedTag === tag;
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={(e) => handleTagClick(tag, e)}
                              className={`rounded-full px-2.5 py-0.5 font-data text-[10.5px] font-semibold transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#1F6E66] text-[#FFFFFF]'
                                  : 'bg-[#F6F2EA] text-[#18244B]/85 hover:bg-[#18244B] hover:text-[#F6F2EA]'
                              }`}
                            >
                              {tag}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Interactive Accessible Lightbox Viewer */}
      {activeLightbox && PEXELS_MANIFEST[activeLightbox.photoKey] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-[120] bg-[#080E1E]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="kgf-dark relative w-full max-w-4xl rounded-3xl bg-[#101936] border border-[#F6F2EA]/16 overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-[#F6F2EA]/12 bg-[#18244B]">
              <div className="flex items-center gap-2.5 min-w-0">
                <span
                  style={{ backgroundColor: activeLightbox.accentHex }}
                  className="rounded-full px-3 py-1 font-ui text-[11px] font-extrabold uppercase tracking-wider text-[#FFFFFF] shrink-0"
                >
                  {activeLightbox.activationBadge}
                </span>
                <span className="font-data text-xs text-[#D8A63B] truncate">
                  {String((lightboxIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                  {String(filteredMoments.length).padStart(2, '0')} · {activeLightbox.location}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F6F2EA]/25 bg-[#101936] text-[#F6F2EA] hover:border-[#D8A63B] hover:text-[#D8A63B] transition-colors cursor-pointer shrink-0"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-[16/10] w-full bg-[#080E1E]">
              <Image
                src={PEXELS_MANIFEST[activeLightbox.photoKey].image}
                alt={PEXELS_MANIFEST[activeLightbox.photoKey].alt}
                fill
                sizes="(max-width: 1024px) 96vw, 900px"
                className="object-cover object-center"
              />

              {filteredMoments.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((i) =>
                        i === null ? null : (i - 1 + filteredMoments.length) % filteredMoments.length
                      )
                    }
                    aria-label="Previous gallery photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#101936]/82 border border-[#F6F2EA]/25 text-[#F6F2EA] hover:bg-[#D8A63B] hover:text-[#101936] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((i) =>
                        i === null ? null : (i + 1) % filteredMoments.length
                      )
                    }
                    aria-label="Next gallery photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#101936]/82 border border-[#F6F2EA]/25 text-[#F6F2EA] hover:bg-[#D8A63B] hover:text-[#101936] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-[#F6F2EA]">
                  {activeLightbox.title}
                </h3>
                <p className="text-sm sm:text-base text-[#F6F2EA]/82">
                  {activeLightbox.caption}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 shrink-0">
                {activeLightbox.tags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleTagClick(tag)}
                    className="rounded-full border border-[#D8A63B]/45 bg-[#18244B] px-3 py-1 font-data text-xs font-semibold text-[#D8A63B] hover:bg-[#D8A63B] hover:text-[#101936] transition-colors cursor-pointer"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
