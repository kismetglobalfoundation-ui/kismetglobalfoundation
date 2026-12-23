import type { LucideIcon } from 'lucide-react';

export type IconTone = 'teal' | 'gold' | 'terracotta' | 'indigo' | 'paper' | 'glass';

const TONE_CLASSES: Record<IconTone, string> = {
  teal: 'bg-gradient-to-br from-[#1F6E66] to-[#134D47] text-[#F6F2EA] ring-1 ring-[#1F6E66]/30 shadow-[0_12px_28px_-10px_rgba(31,110,102,0.55)]',
  gold: 'bg-gradient-to-br from-[#ECC15B] via-[#D8A63B] to-[#B7851F] text-[#18244B] ring-1 ring-[#D8A63B]/45 shadow-[0_12px_28px_-10px_rgba(216,166,59,0.55)]',
  terracotta:
    'bg-gradient-to-br from-[#DC6A24] to-[#AE4C11] text-[#FFFFFF] ring-1 ring-[#C85A17]/35 shadow-[0_12px_28px_-10px_rgba(200,90,23,0.52)]',
  indigo:
    'bg-gradient-to-br from-[#23346B] to-[#101936] text-[#D8A63B] ring-1 ring-[#D8A63B]/30 shadow-[0_12px_28px_-10px_rgba(16,25,54,0.5)]',
  paper:
    'bg-gradient-to-br from-[#FFFFFF] to-[#EFEAE0] text-[#18244B] ring-1 ring-[#DDD6C7] shadow-[0_10px_24px_-12px_rgba(24,36,75,0.22)]',
  glass:
    'bg-[#FFFFFF]/14 backdrop-blur-md text-[#F3C969] ring-1 ring-[#F6F2EA]/25 shadow-[0_10px_28px_-10px_rgba(0,0,0,0.45)]',
};

/**
 * Tactile Luminous Framing for Lucide Icons (Pure Server + Client Compatible)
 */
export function ShiningIcon({
  icon: Icon,
  tone = 'teal',
  size = 'md',
  className = '',
}: {
  icon: LucideIcon;
  tone?: IconTone;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const box =
    size === 'sm' ? 'h-10 w-10 rounded-xl' : size === 'lg' ? 'h-14 w-14 rounded-2xl' : 'h-12 w-12 rounded-2xl';
  const glyph = size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';

  return (
    <span
      aria-hidden="true"
      className={`kgf-icon-shine relative inline-flex shrink-0 items-center justify-center overflow-hidden transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 ${box} ${TONE_CLASSES[tone]} ${className}`}
    >
      <span className="kgf-icon-shine__glint" />
      <Icon className={`${glyph} relative z-10 stroke-[2.1]`} />
    </span>
  );
}
