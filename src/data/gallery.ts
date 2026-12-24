import type { PexelsSlotKey } from '@/data/pexels-manifest';

export type GalleryCategory =
  | 'All'
  | 'Skills Outreach'
  | 'Small Business'
  | 'Health Drive'
  | 'Solar Access'
  | 'Food & Relief'
  | 'Town Halls';

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  'All',
  'Skills Outreach',
  'Small Business',
  'Health Drive',
  'Solar Access',
  'Food & Relief',
  'Town Halls',
] as const;

export interface GalleryMoment {
  id: string;
  photoKey: PexelsSlotKey;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'All'>;
  activationBadge: string;
  location: string;
  tags: string[];
  accentHex: string;
  tiltDeg: number;
  featured?: boolean;
}

/**
 * 6 Program Focus Previews for the Homepage Gallery Section (`galHome1`..`galHome6`)
 * Illustrative photography showing the themes of Kismet's six pillars (distinct from verified Dec 23 field photos).
 */
export const HOME_GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'home-skills-lagos',
    photoKey: 'galHome1',
    title: 'Skills & Trade Training',
    caption: 'Illustrative preview: free hands-on digital and trade sessions built with local workshops.',
    category: 'Skills Outreach',
    activationBadge: 'Pillar 01 Focus',
    location: 'Nigeria · Skills Track',
    tags: ['#SkillsToWork', '#SDG4', '#YouthTools'],
    accentHex: '#1F6E66',
    tiltDeg: -1.4,
    featured: true,
  },
  {
    id: 'home-market-circle',
    photoKey: 'galHome2',
    title: 'Market Women & Small Business',
    caption: 'Illustrative preview: backing neighborhood traders with fair funding and simple bookkeeping.',
    category: 'Small Business',
    activationBadge: 'Pillar 02 Focus',
    location: 'Africa · Capital Track',
    tags: ['#CapitalAccess', '#WomenLed', '#SDG5'],
    accentHex: '#D8A63B',
    tiltDeg: 1.2,
  },
  {
    id: 'home-clinic-morning',
    photoKey: 'galHome3',
    title: 'Primary Clinics & Maternal Care',
    caption: 'Illustrative preview: neighborhood primary screenings and maternal care close to home.',
    category: 'Health Drive',
    activationBadge: 'Pillar 03 Focus',
    location: 'Africa · Health Track',
    tags: ['#HealthyCommunities', '#SDG3', '#MaternalHealth'],
    accentHex: '#18244B',
    tiltDeg: -1.1,
  },
  {
    id: 'home-solar-setup',
    photoKey: 'galHome4',
    title: 'Clean Solar Power Access',
    caption: 'Illustrative preview: local technicians installing steady solar power for neighborhood hubs.',
    category: 'Solar Access',
    activationBadge: 'Pillar 04 Focus',
    location: 'Africa · Energy Track',
    tags: ['#CleanEnergy', '#SDG7', '#GreenJobs'],
    accentHex: '#1F6E66',
    tiltDeg: 1.4,
    featured: true,
  },
  {
    id: 'home-harvest-drive',
    photoKey: 'galHome5',
    title: 'Local Harvests & Nutrition',
    caption: 'Illustrative preview: buying straight from local farms to feed schools and families.',
    category: 'Food & Relief',
    activationBadge: 'Pillar 05 Focus',
    location: 'Africa · Food Track',
    tags: ['#FoodSecurity', '#SDG2', '#LocalFarms'],
    accentHex: '#C85A17',
    tiltDeg: -0.9,
  },
  {
    id: 'home-townhall-circle',
    photoKey: 'galHome6',
    title: 'Community Listening Circles',
    caption: 'Illustrative preview: neighbors setting priorities together before any program starts.',
    category: 'Town Halls',
    activationBadge: 'Governance Focus',
    location: 'Lagos & Partner Regions',
    tags: ['#TownHall', '#LocalVoice', '#SDG17'],
    accentHex: '#18244B',
    tiltDeg: 1.1,
  },
];

/**
 * 4 Illustrative Program Focus Previews for the Programs Page (`galProg1`..`galProg4`)
 */
export const PROGRAMS_GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'prog-apprentice-bench',
    photoKey: 'galProg1',
    title: 'Apprenticeship Bench',
    caption: 'Illustrative preview: practical tools in hand from day one.',
    category: 'Skills Outreach',
    activationBadge: 'Pillar 01 Focus',
    location: 'Skills Track · Planned',
    tags: ['#SkillsToWork', '#Apprenticeships'],
    accentHex: '#1F6E66',
    tiltDeg: -1.3,
    featured: true,
  },
  {
    id: 'prog-artisan-shop',
    photoKey: 'galProg2',
    title: 'Artisan Shop Growth',
    caption: 'Illustrative preview: fair funding helping local makers hire and expand.',
    category: 'Small Business',
    activationBadge: 'Pillar 02 Focus',
    location: 'Capital Track · Planned',
    tags: ['#CapitalAccess', '#LocalMakers'],
    accentHex: '#D8A63B',
    tiltDeg: 1.1,
  },
  {
    id: 'prog-solar-wiring',
    photoKey: 'galProg3',
    title: 'Solar Technical Training',
    caption: 'Illustrative preview: young technicians learning clean power installation.',
    category: 'Solar Access',
    activationBadge: 'Pillar 04 Focus',
    location: 'Energy Track · Planned',
    tags: ['#CleanEnergy', '#GreenJobs'],
    accentHex: '#1F6E66',
    tiltDeg: -0.8,
  },
  {
    id: 'prog-water-care',
    photoKey: 'galProg4',
    title: 'Clinic & Clean Water',
    caption: 'Illustrative preview: safe drinking water and local maternal care side by side.',
    category: 'Health Drive',
    activationBadge: 'Pillar 03 Focus',
    location: 'Health Track · Planned',
    tags: ['#HealthyCommunities', '#CleanWater'],
    accentHex: '#18244B',
    tiltDeg: 1.4,
    featured: true,
  },
];

/**
 * 4 Illustrative Preview Cards for the Events Page (`galEvent1`..`galEvent4`)
 */
export const EVENTS_GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'event-townhall-voices',
    photoKey: 'galEvent1',
    title: 'Community Town Hall Voices',
    caption: 'Illustrative preview: open Q&A with neighbors, builders, and partners.',
    category: 'Town Halls',
    activationBadge: 'Town Hall Series',
    location: 'Lagos & Livestream',
    tags: ['#TownHall', '#OpenBooks'],
    accentHex: '#18244B',
    tiltDeg: -1.2,
    featured: true,
  },
  {
    id: 'event-youth-coding',
    photoKey: 'galEvent2',
    title: 'Youth Digital Circle',
    caption: 'Illustrative preview: mentors sitting beside first-time learners.',
    category: 'Skills Outreach',
    activationBadge: 'Youth Focus',
    location: 'Skills Series · Planned',
    tags: ['#SkillsToWork', '#YouthMentors'],
    accentHex: '#1F6E66',
    tiltDeg: 1.3,
  },
  {
    id: 'event-market-roundtable',
    photoKey: 'galEvent3',
    title: 'Market Leaders Session',
    caption: 'Practical conversations on fair community lending.',
    category: 'Small Business',
    activationBadge: 'Lending Focus',
    location: 'Planned Series',
    tags: ['#CapitalAccess', '#MarketLeaders'],
    accentHex: '#D8A63B',
    tiltDeg: -1.0,
  },
  {
    id: 'event-volunteer-day',
    photoKey: 'galEvent4',
    title: 'Neighborhood Relief Support',
    caption: 'Illustrative preview: volunteers preparing respectful family food essentials.',
    category: 'Food & Relief',
    activationBadge: 'Community Relief',
    location: 'Relief Track',
    tags: ['#CommunityRelief', '#DignityFirst'],
    accentHex: '#C85A17',
    tiltDeg: 1.1,
    featured: true,
  },
];

/**
 * 13 Illustrative Program Focus Previews for the Dedicated `/gallery` Page (`galMain1`..`galMain13`)
 */
export const FULL_GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'gal-digital-cohort',
    photoKey: 'galMain1',
    title: 'Digital Skills Training',
    caption: 'Illustrative preview: young adults building practical software and design portfolios.',
    category: 'Skills Outreach',
    activationBadge: 'Pillar 01 Preview',
    location: 'Skills Focus · SDG 4 & 8',
    tags: ['#SkillsToWork', '#SDG4', '#YouthTools'],
    accentHex: '#1F6E66',
    tiltDeg: -1.5,
    featured: true,
  },
  {
    id: 'gal-women-tailoring',
    photoKey: 'galMain2',
    title: 'Women-Led Craft Studios',
    caption: 'Illustrative preview: fair funding helping local studios invest in equipment.',
    category: 'Small Business',
    activationBadge: 'Pillar 02 Preview',
    location: 'Capital Focus · SDG 5 & 8',
    tags: ['#CapitalAccess', '#WomenLed', '#LocalMakers'],
    accentHex: '#D8A63B',
    tiltDeg: 1.2,
  },
  {
    id: 'gal-health-outreach',
    photoKey: 'galMain3',
    title: 'Neighborhood Primary Care',
    caption: 'Illustrative preview: accessible checkups and preventive care close to home.',
    category: 'Health Drive',
    activationBadge: 'Pillar 03 Preview',
    location: 'Health Focus · SDG 3',
    tags: ['#HealthyCommunities', '#PrimaryCare', '#SDG3'],
    accentHex: '#18244B',
    tiltDeg: -0.9,
  },
  {
    id: 'gal-solar-rollout',
    photoKey: 'galMain4',
    title: 'Community Solar Power',
    caption: 'Illustrative preview: replacing costly fuel generators with clean solar energy.',
    category: 'Solar Access',
    activationBadge: 'Pillar 04 Preview',
    location: 'Energy Focus · SDG 7 & 13',
    tags: ['#CleanEnergy', '#SolarPower', '#GreenJobs'],
    accentHex: '#1F6E66',
    tiltDeg: 1.4,
    featured: true,
  },
  {
    id: 'gal-harvest-coop',
    photoKey: 'galMain5',
    title: 'Smallholder Harvest Storage',
    caption: 'Illustrative preview: keeping fresh produce cool before market day.',
    category: 'Food & Relief',
    activationBadge: 'Pillar 05 Preview',
    location: 'Food Focus · SDG 2 & 12',
    tags: ['#FoodSecurity', '#LocalFarms', '#SolarPower'],
    accentHex: '#C85A17',
    tiltDeg: -1.1,
  },
  {
    id: 'gal-open-dialogue',
    photoKey: 'galMain6',
    title: 'Community Listening Sessions',
    caption: 'Illustrative preview: sitting together to listen to neighborhood priorities.',
    category: 'Town Halls',
    activationBadge: 'Governance Preview',
    location: 'Governance · SDG 16 & 17',
    tags: ['#TownHall', '#LocalVoice', '#SDG17'],
    accentHex: '#18244B',
    tiltDeg: 0.9,
  },
  {
    id: 'gal-trade-repairs',
    photoKey: 'galMain7',
    title: 'Hands-On Trade Workshops',
    caption: 'Illustrative preview: apprentices learning alongside experienced technicians.',
    category: 'Skills Outreach',
    activationBadge: 'Pillar 01 Preview',
    location: 'Skills Focus · SDG 4 & 8',
    tags: ['#SkillsToWork', '#Apprenticeships', '#YouthTools'],
    accentHex: '#1F6E66',
    tiltDeg: -1.3,
  },
  {
    id: 'gal-shop-restock',
    photoKey: 'galMain8',
    title: 'Small Shop Working Capital',
    caption: 'Illustrative preview: fair credit guarantees keeping neighborhood shops stocked.',
    category: 'Small Business',
    activationBadge: 'Pillar 02 Preview',
    location: 'Capital Focus · SDG 1 & 8',
    tags: ['#CapitalAccess', '#WomenLed', '#SDG8'],
    accentHex: '#D8A63B',
    tiltDeg: 1.5,
    featured: true,
  },
  {
    id: 'gal-mothers-morning',
    photoKey: 'galMain9',
    title: 'Maternal & Child Health',
    caption: 'Illustrative preview: safe maternal checkups and family nutrition support.',
    category: 'Health Drive',
    activationBadge: 'Pillar 03 Preview',
    location: 'Health Focus · SDG 3',
    tags: ['#HealthyCommunities', '#MaternalHealth', '#PrimaryCare'],
    accentHex: '#18244B',
    tiltDeg: -1.0,
  },
  {
    id: 'gal-solar-stalls',
    photoKey: 'galMain10',
    title: 'Solar-Powered Artisan Hubs',
    caption: 'Illustrative preview: steady power helping workshops run safely and cleanly.',
    category: 'Solar Access',
    activationBadge: 'Pillar 04 Preview',
    location: 'Energy Focus · SDG 7',
    tags: ['#CleanEnergy', '#SolarPower', '#LocalMakers'],
    accentHex: '#1F6E66',
    tiltDeg: 1.1,
  },
  {
    id: 'gal-school-meals',
    photoKey: 'galMain11',
    title: 'School Meals & Nutrition',
    caption: 'Illustrative preview: locally sourced food and learning support for students.',
    category: 'Food & Relief',
    activationBadge: 'Pillar 05 Preview',
    location: 'Nutrition Focus · SDG 2',
    tags: ['#FoodSecurity', '#SchoolMeals', '#SDG2'],
    accentHex: '#C85A17',
    tiltDeg: -1.4,
    featured: true,
  },
  {
    id: 'gal-relief-packs',
    photoKey: 'galMain12',
    title: 'Dignified Community Relief',
    caption: 'Illustrative preview: essential food staples delivered respectfully with local homes.',
    category: 'Food & Relief',
    activationBadge: 'Pillar 06 Preview',
    location: 'Relief Focus · SDG 1 & 2',
    tags: ['#CommunityRelief', '#DignityFirst', '#SDG1'],
    accentHex: '#46516F',
    tiltDeg: 1.2,
  },
  {
    id: 'gal-townhall-qa',
    photoKey: 'galMain13',
    title: 'Public Briefings & Open Books',
    caption: 'Illustrative preview: sharing plans and records openly with local communities.',
    category: 'Town Halls',
    activationBadge: 'Governance Preview',
    location: 'Lagos & Livestream',
    tags: ['#TownHall', '#OpenBooks', '#LocalVoice'],
    accentHex: '#18244B',
    tiltDeg: -0.8,
  },
];
