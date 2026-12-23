import Image from 'next/image';
import { PEXELS_MANIFEST, type PexelsSlotKey } from '@/data/pexels-manifest';

interface DocumentaryFrameProps {
  photoKey?: PexelsSlotKey | null;
  caption?: string;
  aspect?: '4/3' | '16/10' | '16/9' | '4/5';
  variant?: 'clean' | 'polaroid';
  tilt?: 'left' | 'right' | 'none';
  priority?: boolean;
  className?: string;
}

/**
 * Clean Editorial Documentary Photography Frame
 * - Zero technical/stock metadata stamped over photography
 * - Supports clean Barr-style rounded frames OR Ed Sheeran tilted Polaroid cards
 */
export function DocumentaryFrame({
  photoKey,
  caption,
  aspect = '4/3',
  variant = 'clean',
  tilt = 'none',
  priority = false,
  className = '',
}: DocumentaryFrameProps) {
  const aspectClass =
    aspect === '16/9'
      ? 'aspect-[16/9]'
      : aspect === '16/10'
      ? 'aspect-[16/10]'
      : aspect === '4/5'
      ? 'aspect-[4/5]'
      : 'aspect-[4/3]';

  const record = photoKey ? PEXELS_MANIFEST[photoKey] : null;
  if (!record) return null;

  if (variant === 'polaroid') {
    const tiltStyle =
      tilt === 'left'
        ? { transform: 'rotate(-2deg)' }
        : tilt === 'right'
        ? { transform: 'rotate(2deg)' }
        : undefined;

    return (
      <figure className={`kgf-polaroid ${className}`} style={tiltStyle}>
        <div className={`relative overflow-hidden rounded-[3px] bg-[#18244B] ${aspectClass}`}>
          <Image
            src={record.image}
            alt={record.alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover object-center"
            placeholder="blur"
          />
        </div>
        {caption && (
          <figcaption className="mt-3 px-1 font-editorial text-lg font-semibold italic text-[#18244B]">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return (
    <figure
      className={`group relative overflow-hidden rounded-2xl bg-[#18244B] ${aspectClass} ${className}`}
    >
      <Image
        src={record.image}
        alt={record.alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
        className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        placeholder="blur"
      />
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#18244B]/85 via-[#18244B]/35 to-transparent px-5 pb-4 pt-12 text-xs font-ui font-semibold text-[#F6F2EA]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
