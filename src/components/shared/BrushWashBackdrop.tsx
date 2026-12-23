/**
 * Authentic Ed Sheeran Foundation Watercolor & Spray-Paint Splash Layer
 * ---------------------------------------------------------------------
 * Uses compressed alpha-transparent WebP watercolor/spray-paint splashes
 * (`/textures/splash-earthy-burst.webp` & `/textures/splash-brush-sweep.webp`)
 * lazily decoded so they never compete with above-the-fold LCP imagery.
 */
export function BrushWashBackdrop({
  variant = 'warm',
  className = '',
}: {
  variant?: 'warm' | 'teal' | 'gold';
  className?: string;
}) {
  if (variant === 'teal') {
    return (
      <div
        aria-hidden="true"
        className={`kgf-brush-wash pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      >
        <img
          src="/textures/splash-brush-sweep.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute -left-24 -top-20 w-[440px] sm:w-[600px] lg:w-[760px] h-auto opacity-55 dark:opacity-25 -rotate-12"
        />
        <img
          src="/textures/splash-earthy-burst.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute -right-28 -bottom-24 w-[420px] sm:w-[580px] lg:w-[740px] h-auto opacity-55 dark:opacity-25 rotate-12"
        />
      </div>
    );
  }

  if (variant === 'gold') {
    return (
      <div
        aria-hidden="true"
        className={`kgf-brush-wash pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
      >
        <img
          src="/textures/splash-earthy-burst.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute -right-20 -top-20 w-[480px] sm:w-[660px] lg:w-[820px] h-auto opacity-65 dark:opacity-28 rotate-6"
        />
        <img
          src="/textures/splash-brush-sweep.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute -left-28 -bottom-24 w-[440px] sm:w-[600px] lg:w-[720px] h-auto opacity-50 dark:opacity-22 -rotate-6"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`kgf-brush-wash pointer-events-none absolute inset-0 overflow-hidden select-none ${className}`}
    >
      <img
        src="/textures/splash-earthy-burst.webp"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute -right-24 -top-16 w-[480px] sm:w-[680px] lg:w-[860px] h-auto opacity-65 dark:opacity-26"
      />
      <img
        src="/textures/splash-brush-sweep.webp"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute -left-48 bottom-[-185px] w-[380px] sm:w-[500px] lg:w-[600px] h-auto opacity-35 dark:opacity-20 rotate-12"
      />
    </div>
  );
}

/**
 * Explosive Paint-Bloom Mat Behind Tilted Polaroids & Photo Collages
 * (Exact Ed Sheeran Foundation visual signature: multi-color watercolor & spray paint
 * erupting out from all four edges behind crisp white-bordered tilted Polaroids)
 */
export function PolaroidPaintBloom({
  variant = 'burst',
  className = '',
}: {
  variant?: 'burst' | 'sweep';
  className?: string;
}) {
  const src =
    variant === 'sweep' ? '/textures/splash-brush-sweep.webp' : '/textures/splash-earthy-burst.webp';

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      loading="lazy"
      decoding="async"
      className={`pointer-events-none select-none absolute -inset-12 sm:-inset-20 w-[calc(100%+6rem)] sm:w-[calc(100%+10rem)] max-w-none h-[calc(100%+6rem)] sm:h-[calc(100%+10rem)] object-contain z-0 opacity-90 dark:opacity-55 ${className}`}
    />
  );
}
