/**
 * Authentic Ed Sheeran Foundation Watercolor & Spray-Paint Splash Layer
 * ---------------------------------------------------------------------
 * Uses real alpha-transparent hand-painted watercolor/spray-paint splashes
 * (`/textures/splash-earthy-burst.png` & `/textures/splash-brush-sweep.png`)
 * placed organically at section corners and behind media so photography and
 * color paint spray mesh together as one tactile earthy artwork.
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
          src="/textures/splash-brush-sweep.png"
          alt=""
          className="absolute -left-24 -top-20 w-[440px] sm:w-[600px] lg:w-[760px] h-auto opacity-55 dark:opacity-25 -rotate-12"
        />
        <img
          src="/textures/splash-earthy-burst.png"
          alt=""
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
          src="/textures/splash-earthy-burst.png"
          alt=""
          className="absolute -right-20 -top-20 w-[480px] sm:w-[660px] lg:w-[820px] h-auto opacity-65 dark:opacity-28 rotate-6"
        />
        <img
          src="/textures/splash-brush-sweep.png"
          alt=""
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
        src="/textures/splash-earthy-burst.png"
        alt=""
        className="absolute -right-24 -top-16 w-[480px] sm:w-[680px] lg:w-[860px] h-auto opacity-65 dark:opacity-26"
      />
      <img
        src="/textures/splash-brush-sweep.png"
        alt=""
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
    variant === 'sweep' ? '/textures/splash-brush-sweep.png' : '/textures/splash-earthy-burst.png';

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className={`pointer-events-none select-none absolute -inset-12 sm:-inset-20 w-[calc(100%+6rem)] sm:w-[calc(100%+10rem)] max-w-none h-[calc(100%+6rem)] sm:h-[calc(100%+10rem)] object-contain z-0 opacity-90 dark:opacity-55 ${className}`}
    />
  );
}
