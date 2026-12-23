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
 * 6 Exclusive Moments for the Homepage Gallery Section (`galHome1`..`galHome6`)
 * Zero photo overlap with `/gallery`, `/programs`, or `/events`.
 */
export const HOME_GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'home-skills-lagos',
    photoKey: 'galHome1',
    title: 'Lagos Skills Bootcamp',
    caption: 'Free hands-on digital and trade sessions built with local workshops.',
    category: 'Skills Outreach',
    activationBadge: 'Skills Activation',
    location: 'Lagos, Nigeria',
    tags: ['#SkillsToWork', '#LagosOutreach', '#YouthTools'],
    accentHex: '#1F6E66',
    tiltDeg: -1.4,
    featured: true,
  },
  {
    id: 'home-market-circle',
    photoKey: 'galHome2',
    title: 'Market Women Circle',
    caption: 'Backing neighborhood traders with fair funding and simple bookkeeping.',
    category: 'Small Business',
    activationBadge: 'Market Outreach',
    location: 'Lagos & Abuja',
    tags: ['#CapitalAccess', '#WomenLed', '#FairStart'],
    accentHex: '#D8A63B',
    tiltDeg: 1.2,
  },
  {
    id: 'home-clinic-morning',
    photoKey: 'galHome3',
    title: 'Clinic Checkup Morning',
    caption: 'Free primary screenings and maternal care close to home.',
    category: 'Health Drive',
    activationBadge: 'Health Outreach',
    location: 'Southwest Nigeria',
    tags: ['#HealthyCommunities', '#PrimaryCare', '#MaternalHealth'],
    accentHex: '#18244B',
    tiltDeg: -1.1,
  },
  {
    id: 'home-solar-setup',
    photoKey: 'galHome4',
    title: 'Clean Solar Setup',
    caption: 'Local technicians installing steady solar power for neighborhood hubs.',
    category: 'Solar Access',
    activationBadge: 'Solar Activation',
    location: 'Nigeria Pilot Hubs',
    tags: ['#CleanEnergy', '#SolarPower', '#GreenJobs'],
    accentHex: '#1F6E66',
    tiltDeg: 1.4,
    featured: true,
  },
  {
    id: 'home-harvest-drive',
    photoKey: 'galHome5',
    title: 'Fresh Harvest Drive',
    caption: 'Buying straight from local farms to feed schools and families.',
    category: 'Food & Relief',
    activationBadge: 'Food Outreach',
    location: 'Ogun & Kano',
    tags: ['#FoodSecurity', '#LocalFarms', '#SchoolMeals'],
    accentHex: '#C85A17',
    tiltDeg: -0.9,
  },
  {
    id: 'home-townhall-circle',
    photoKey: 'galHome6',
    title: 'Open Listening Circle',
    caption: 'Neighbors setting the agenda before any program starts.',
    category: 'Town Halls',
    activationBadge: 'Community Activation',
    location: 'Lagos, Nigeria',
    tags: ['#TownHall', '#LocalVoice', '#FairStart'],
    accentHex: '#18244B',
    tiltDeg: 1.1,
  },
];

/**
 * 4 Exclusive Moments for the Programs Page Gallery Strip (`galProg1`..`galProg4`)
 */
export const PROGRAMS_GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'prog-apprentice-bench',
    photoKey: 'galProg1',
    title: 'Apprenticeship Bench',
    caption: 'Practical tools in hand from day one.',
    category: 'Skills Outreach',
    activationBadge: 'Skills Activation',
    location: 'Lagos Workshops',
    tags: ['#SkillsToWork', '#Apprenticeships'],
    accentHex: '#1F6E66',
    tiltDeg: -1.3,
    featured: true,
  },
  {
    id: 'prog-artisan-shop',
    photoKey: 'galProg2',
    title: 'Artisan Shop Growth',
    caption: 'Fair funding that helps local makers hire and expand.',
    category: 'Small Business',
    activationBadge: 'Enterprise Outreach',
    location: 'Abuja & Lagos',
    tags: ['#CapitalAccess', '#LocalMakers'],
    accentHex: '#D8A63B',
    tiltDeg: 1.1,
  },
  {
    id: 'prog-solar-wiring',
    photoKey: 'galProg3',
    title: 'Solar Field Training',
    caption: 'Young technicians learning clean power installation.',
    category: 'Solar Access',
    activationBadge: 'Solar Activation',
    location: 'Ogun Corridor',
    tags: ['#CleanEnergy', '#GreenJobs'],
    accentHex: '#1F6E66',
    tiltDeg: -0.8,
  },
  {
    id: 'prog-water-care',
    photoKey: 'galProg4',
    title: 'Clinic & Clean Water',
    caption: 'Safe drinking water and local maternal care side by side.',
    category: 'Health Drive',
    activationBadge: 'Health Outreach',
    location: 'Southwest Nigeria',
    tags: ['#HealthyCommunities', '#CleanWater'],
    accentHex: '#18244B',
    tiltDeg: 1.4,
    featured: true,
  },
];

/**
 * 4 Exclusive Moments for the Events Page Gallery Strip (`galEvent1`..`galEvent4`)
 */
export const EVENTS_GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'event-townhall-voices',
    photoKey: 'galEvent1',
    title: 'Lagos Town Hall Voices',
    caption: 'Open Q&A with neighbors, builders, and partners.',
    category: 'Town Halls',
    activationBadge: 'Town Hall',
    location: 'Lagos, Nigeria',
    tags: ['#TownHall', '#OpenBooks'],
    accentHex: '#18244B',
    tiltDeg: -1.2,
    featured: true,
  },
  {
    id: 'event-youth-coding',
    photoKey: 'galEvent2',
    title: 'Youth Coding Circle',
    caption: 'Mentors sitting beside first-time learners.',
    category: 'Skills Outreach',
    activationBadge: 'Youth Workshop',
    location: 'Yaba, Lagos',
    tags: ['#SkillsToWork', '#YouthMentors'],
    accentHex: '#1F6E66',
    tiltDeg: 1.3,
  },
  {
    id: 'event-market-roundtable',
    photoKey: 'galEvent3',
    title: 'Market Leaders Session',
    caption: 'Plain-English talks on fair community lending.',
    category: 'Small Business',
    activationBadge: 'Lending Workshop',
    location: 'Lagos & Ibadan',
    tags: ['#CapitalAccess', '#MarketLeaders'],
    accentHex: '#D8A63B',
    tiltDeg: -1.0,
  },
  {
    id: 'event-volunteer-day',
    photoKey: 'galEvent4',
    title: 'Neighborhood Support Day',
    caption: 'Volunteers packing quiet, respectful family kits.',
    category: 'Food & Relief',
    activationBadge: 'Community Relief',
    location: 'Lagos Communities',
    tags: ['#CommunityRelief', '#DignityFirst'],
    accentHex: '#C85A17',
    tiltDeg: 1.1,
    featured: true,
  },
];

/**
 * 13 Exclusive Moments for the Dedicated `/gallery` Page (`galMain1`..`galMain13`)
 */
export const FULL_GALLERY_MOMENTS: GalleryMoment[] = [
  {
    id: 'gal-digital-cohort',
    photoKey: 'galMain1',
    title: 'Digital Skills Cohort',
    caption: 'Young adults building real software and design portfolios.',
    category: 'Skills Outreach',
    activationBadge: 'Skills Activation',
    location: 'Lagos, Nigeria',
    tags: ['#SkillsToWork', '#LagosOutreach', '#YouthTools'],
    accentHex: '#1F6E66',
    tiltDeg: -1.5,
    featured: true,
  },
  {
    id: 'gal-women-tailoring',
    photoKey: 'galMain2',
    title: 'Women-Led Craft Studio',
    caption: 'Fair funding helping local studios buy better machines.',
    category: 'Small Business',
    activationBadge: 'Market Outreach',
    location: 'Lagos, Nigeria',
    tags: ['#CapitalAccess', '#WomenLed', '#LocalMakers'],
    accentHex: '#D8A63B',
    tiltDeg: 1.2,
  },
  {
    id: 'gal-health-outreach',
    photoKey: 'galMain3',
    title: 'Neighborhood Health Outreach',
    caption: 'Friendly checkups and health talks right on the street.',
    category: 'Health Drive',
    activationBadge: 'Health Drive',
    location: 'Ogun State',
    tags: ['#HealthyCommunities', '#PrimaryCare', '#FairStart'],
    accentHex: '#18244B',
    tiltDeg: -0.9,
  },
  {
    id: 'gal-solar-rollout',
    photoKey: 'galMain4',
    title: 'Community Solar Rollout',
    caption: 'Replacing loud, costly fuel generators with clean sunlight.',
    category: 'Solar Access',
    activationBadge: 'Solar Activation',
    location: 'Oyo & Ogun',
    tags: ['#CleanEnergy', '#SolarPower', '#GreenJobs'],
    accentHex: '#1F6E66',
    tiltDeg: 1.4,
    featured: true,
  },
  {
    id: 'gal-harvest-coop',
    photoKey: 'galMain5',
    title: 'Smallholder Harvest Co-op',
    caption: 'Fresh produce kept cool so nothing spoils before market.',
    category: 'Food & Relief',
    activationBadge: 'Harvest Drive',
    location: 'Kano & Ogun',
    tags: ['#FoodSecurity', '#LocalFarms', '#SolarPower'],
    accentHex: '#C85A17',
    tiltDeg: -1.1,
  },
  {
    id: 'gal-open-dialogue',
    photoKey: 'galMain6',
    title: 'Community Listening Day',
    caption: 'Sitting together to ask what each street needs most.',
    category: 'Town Halls',
    activationBadge: 'Community Outreach',
    location: 'Lagos, Nigeria',
    tags: ['#TownHall', '#LocalVoice', '#FairStart'],
    accentHex: '#18244B',
    tiltDeg: 0.9,
  },
  {
    id: 'gal-trade-repairs',
    photoKey: 'galMain7',
    title: 'Hands-On Repair Workshop',
    caption: 'Apprentices learning trade skills beside master technicians.',
    category: 'Skills Outreach',
    activationBadge: 'Skills Activation',
    location: 'Enugu, Nigeria',
    tags: ['#SkillsToWork', '#Apprenticeships', '#YouthTools'],
    accentHex: '#1F6E66',
    tiltDeg: -1.3,
  },
  {
    id: 'gal-shop-restock',
    photoKey: 'galMain8',
    title: 'Small Shop Restock Day',
    caption: 'Fair credit guarantees keeping everyday neighborhood shops full.',
    category: 'Small Business',
    activationBadge: 'Market Outreach',
    location: 'Abuja, Nigeria',
    tags: ['#CapitalAccess', '#WomenLed', '#FairStart'],
    accentHex: '#D8A63B',
    tiltDeg: 1.5,
    featured: true,
  },
  {
    id: 'gal-mothers-morning',
    photoKey: 'galMain9',
    title: 'Mothers & Kids Care Day',
    caption: 'Safe maternal checkups and warm nutrition support.',
    category: 'Health Drive',
    activationBadge: 'Health Drive',
    location: 'Southwest Nigeria',
    tags: ['#HealthyCommunities', '#MaternalHealth', '#PrimaryCare'],
    accentHex: '#18244B',
    tiltDeg: -1.0,
  },
  {
    id: 'gal-solar-stalls',
    photoKey: 'galMain10',
    title: 'Solar-Powered Market Hub',
    caption: 'Clean power helping artisans work safely after dark.',
    category: 'Solar Access',
    activationBadge: 'Solar Activation',
    location: 'West Africa Hubs',
    tags: ['#CleanEnergy', '#SolarPower', '#LocalMakers'],
    accentHex: '#1F6E66',
    tiltDeg: 1.1,
  },
  {
    id: 'gal-school-meals',
    photoKey: 'galMain11',
    title: 'School Meals & Books',
    caption: 'Good local food and school supplies for growing kids.',
    category: 'Food & Relief',
    activationBadge: 'School Outreach',
    location: 'Nigeria Pilot Schools',
    tags: ['#FoodSecurity', '#SchoolMeals', '#FairStart'],
    accentHex: '#C85A17',
    tiltDeg: -1.4,
    featured: true,
  },
  {
    id: 'gal-relief-packs',
    photoKey: 'galMain12',
    title: 'Quiet Family Relief Drive',
    caption: 'Direct essentials delivered respectfully with local associations.',
    category: 'Food & Relief',
    activationBadge: 'Community Relief',
    location: 'Lagos Communities',
    tags: ['#CommunityRelief', '#DignityFirst', '#LagosOutreach'],
    accentHex: '#46516F',
    tiltDeg: 1.2,
  },
  {
    id: 'gal-townhall-qa',
    photoKey: 'galMain13',
    title: 'Public Q&A & Briefing',
    caption: 'Sharing our plans and books openly with everyone in the room.',
    category: 'Town Halls',
    activationBadge: 'Town Hall',
    location: 'Lagos & Livestream',
    tags: ['#TownHall', '#OpenBooks', '#LocalVoice'],
    accentHex: '#18244B',
    tiltDeg: -0.8,
  },
];
