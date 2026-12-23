import {
  Briefcase,
  Coins,
  HeartPulse,
  Sun,
  Sprout,
  HandHeart,
  FlaskConical,
  Compass,
  type LucideIcon,
} from 'lucide-react';
import type { ProgramSlug } from '@/data/programs';

export const PILLAR_ICONS: Record<ProgramSlug, LucideIcon> = {
  'skills-to-work': Briefcase,
  'capital-access': Coins,
  'healthy-communities': HeartPulse,
  'clean-energy-resilience': Sun,
  'food-nutrition': Sprout,
  'charity-giveaways': HandHeart,
  'kismet-lab': FlaskConical,
  'open-window': Compass,
};
