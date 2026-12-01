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
import { grounds } from '@/data/campusPages';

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

export const groundIcons: Record<(typeof grounds.stats)[number]['icon'], LucideIcon> = {
  tree: TreeDeciduous,
  flower: Flower2,
  fruit: Apple,
  fir: TreePine
};
