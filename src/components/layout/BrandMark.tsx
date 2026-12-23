import Image from 'next/image';

interface BrandMarkProps {
  variant?: 'wordmark' | 'monogram';
  surface?: 'light' | 'dark';
  className?: string;
}

/**
 * Enforces BRAND-GUIDE.md v2.0 strict 2-mark system:
 * - Concept 08 Wordmark (min width 160px)
 * - Clean Icon B1 KGF Monogram (min width 32px)
 * - Mandatory `-dark.svg` switching on #18244B dark surfaces
 * - Zero circular seals.
 */
export function BrandMark({
  variant = 'wordmark',
  surface = 'light',
  className = '',
}: BrandMarkProps) {
  if (variant === 'monogram') {
    const src =
      surface === 'dark'
        ? '/brand/kismet-kgf-monogram-dark.svg'
        : '/brand/kismet-kgf-monogram.svg';
    return (
      <Image
        src={src}
        alt="Kismet Global Foundation (KGF)"
        width={48}
        height={48}
        priority
        className={`h-10 w-auto min-w-[32px] select-none ${className}`}
      />
    );
  }

  const src =
    surface === 'dark'
      ? '/brand/kismet-global-foundation-logo-dark.svg'
      : '/brand/kismet-global-foundation-logo.svg';

  return (
    <Image
      src={src}
      alt="Kismet Global Foundation"
      width={216}
      height={44}
      priority
      className={`h-9 w-auto min-w-[160px] select-none sm:h-10 ${className}`}
    />
  );
}
