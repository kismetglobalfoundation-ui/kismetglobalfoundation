export interface VolunteerCorpsTrack {
  id: 'outreach-teams' | 'skill-fellows' | 'community-ambassadors';
  index: string;
  title: string;
  badge: string;
  summary: string;
  accentHex: string;
}

export interface VolunteerGrowthStep {
  step: string;
  verb: string;
  title: string;
  detail: string;
}

export const VOLUNTEER_CORPS_META = {
  name: 'The Kismet Volunteer Corps',
  eyebrow: 'PEOPLE-POWERED SERVICE',
  subheadline: 'Turning willingness to serve into organized, lasting community impact.',
  intro:
    'Our Volunteer Corps brings together students, professionals, and community leaders into organized service teams that carry Kismet’s mission directly into neighborhoods—empowering lives and transforming communities.',
  audience: 'Students, young professionals, skilled specialists, and community advocates',
  focus: 'Hands-on community outreach, professional mentorship, and local ambassadorship',
  commitment: 'Flexible project-based drives or ongoing monthly cohorts (starting from 4 hours/month)',
  sdgBadge: 'SDG 17: Partnerships for the Goals',
  ctaLabel: 'Join the Volunteer Corps',
} as const;

export const VOLUNTEER_CORPS_TRACKS: VolunteerCorpsTrack[] = [
  {
    id: 'outreach-teams',
    index: '01',
    title: 'Community Outreach Teams',
    badge: 'Hands-On Service',
    summary:
      'Support neighborhood health drives, learning workshops, and respectful relief distributions alongside local partners.',
    accentHex: '#1F6E66',
  },
  {
    id: 'skill-fellows',
    index: '02',
    title: 'Skill-Based Fellows',
    badge: 'Professional Expertise',
    summary:
      'Contribute practical expertise in tech, healthcare, finance, solar engineering, or communications to strengthen local projects.',
    accentHex: '#D8A63B',
  },
  {
    id: 'community-ambassadors',
    index: '03',
    title: 'Community Ambassadors',
    badge: 'Local & Campus Leadership',
    summary:
      'Represent Kismet in your city or campus, mobilize local support, and flag urgent neighborhood needs early.',
    accentHex: '#C85A17',
  },
];

export const VOLUNTEER_CORPS_GROWTH_STEPS: VolunteerGrowthStep[] = [
  {
    step: '01',
    verb: 'Learn',
    title: 'Structured Orientation',
    detail:
      'Receive practical onboarding in ethical community service, safeguarding, and respectful local collaboration.',
  },
  {
    step: '02',
    verb: 'Serve',
    title: 'Organized Cohort Projects',
    detail:
      'Join focused project teams with clear schedules, real deliverables, and a verified Certificate of Service.',
  },
  {
    step: '03',
    verb: 'Lead',
    title: 'Grow Into Local Leadership',
    detail:
      'Progress from a first-time Corps member into a city or campus project lead within a pan-African and diaspora peer network.',
  },
];

export const VOLUNTEER_CORPS_JOIN_OPTIONS = [
  'Kismet Volunteer Corps — Community Outreach Team',
  'Kismet Volunteer Corps — Skill-Based Fellow',
  'Kismet Volunteer Corps — Community Ambassador',
  'Founding Community Member',
  'Diaspora Giving Circle Host / Supporter',
] as const;
