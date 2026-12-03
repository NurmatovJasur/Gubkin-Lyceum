import {
  Apple,
  BriefcaseBusiness,
  Dumbbell,
  Flower2,
  FlaskConical,
  Library,
  Monitor,
  Presentation,
  Stethoscope,
  Theater,
  TreeDeciduous,
  TreePine,
  Utensils,
  type LucideIcon
} from 'lucide-react';
import type { CampusIcon } from '@/types';
import type { GroundsContent } from '@/lib/cms';

export const facilityIcons: Record<CampusIcon, LucideIcon> = {
  classroom: Presentation,
  computer: Monitor,
  lab: FlaskConical,
  hall: Theater,
  library: Library,
  canteen: Utensils,
  gym: Dumbbell,
  medical: Stethoscope,
  office: BriefcaseBusiness
};

export const groundIcons: Record<GroundsContent['stats'][number]['icon'], LucideIcon> = {
  tree: TreeDeciduous,
  flower: Flower2,
  fruit: Apple,
  fir: TreePine
};
