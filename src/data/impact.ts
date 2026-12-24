import type { ProgramSlug } from '@/data/programs';

export interface VerifiedOutreachMetric {
  id: string;
  figure: string;
  label: string;
  detail: string;
}

export interface VerifiedOutreachRecord {
  id: string;
  dateLabel: string;
  dateIso: string;
  title: string;
  lead: string;
  hostInstitution: string;
  address: string;
  cityState: string;
  summary: string;
  suppliesDelivered: string[];
  peopleReached: string;
  alignedSdgs: string[];
  newsHref: string;
}

export interface UnSdgAlignmentRow {
  trackIndex: string;
  trackName: string;
  slug: ProgramSlug | null;
  focusSummary: string;
  sdgs: Array<{ code: string; name: string }>;
}

export const VERIFIED_DASHBOARD_METRICS: VerifiedOutreachMetric[] = [
  {
    id: 'outreaches',
    figure: '1',
    label: 'Verified Outreach Logged',
    detail: 'December 23, 2026 inaugural charity visit in Lekki, Lagos.',
  },
  {
    id: 'residents-staff',
    figure: '~10 + Staff',
    label: 'Residents & Staff Reached',
    detail: 'Orphanage staff and approximately 10 residents of the orphanage group.',
  },
  {
    id: 'rice',
    figure: '~4 Bags',
    label: 'Rice Provided',
    detail: 'Essential food staples delivered directly to the orphanage pantry.',
  },
  {
    id: 'indomie-oil',
    figure: '~8 Cartons + Oil',
    label: 'Indomie, Oil & Essentials',
    detail: 'Approximately 8 cartons of Indomie noodles, vegetable oil, and other essentials.',
  },
];

export const VERIFIED_OUTREACH_RECORDS: VerifiedOutreachRecord[] = [
  {
    id: 'dec-23-2026-lekki-orphanage',
    dateLabel: 'December 23, 2026',
    dateIso: '2026-12-23',
    title: 'Inaugural Charity Outreach — Lekki Orphanage Food & Essentials Delivery',
    lead: 'Founder Obinna Ezeala & Kismet Global Foundation Outreach Team',
    hostInstitution: 'Sri Sathya Sai Global Council National Headquarters & Orphanage',
    address:
      '1-3 Sathya Sai Close, Besides PHCN Substation, Opp. Royal Garden Estate Gate 1, Lekki Expressway, Lekki, Lagos, Nigeria',
    cityState: 'Lekki, Lagos, Nigeria',
    summary:
      'To mark the foundation’s public unveiling, Founder Obinna Ezeala and the Kismet team visited Sri Sathya Sai Global Council Orphanage in Lekki to spend time with the caregivers and residents and deliver everyday food staples directly to the home.',
    suppliesDelivered: [
      'Approximately 4 bags of rice',
      'Approximately 8 cartons of Indomie instant noodles',
      'Vegetable oil and other essential household items',
    ],
    peopleReached:
      'Staff of the orphanage organization and approximately 10 residents of the orphanage group',
    alignedSdgs: ['SDG 1: No Poverty', 'SDG 2: Zero Hunger', 'SDG 17: Partnerships for the Goals'],
    newsHref: '/news/inaugural-charity-outreach-lekki-orphanage-dec-23',
  },
];

export const UN_SDG_INSTITUTIONAL_COPY = {
  eyebrow: 'UN SUSTAINABLE DEVELOPMENT GOALS',
  heading: 'Aligned with the UN Sustainable Development Goals for Africa and the Global South.',
  lead:
    'Kismet Global Foundation aligns its work across Nigeria, Africa, and the Global South with the United Nations Sustainable Development Goals (SDGs). Instead of treating poverty, unemployment, ill health, and energy access as separate problems, our six community pillars and two learning arms connect practical local action to shared global priorities—helping families build steady livelihoods, healthier homes, and lasting dignity.',
} as const;

export const UN_SDG_HIGHLIGHT_PILLS = [
  { code: 'SDG 1', label: 'No Poverty' },
  { code: 'SDG 2', label: 'Zero Hunger' },
  { code: 'SDG 3', label: 'Good Health' },
  { code: 'SDG 4', label: 'Quality Education' },
  { code: 'SDG 5', label: 'Gender Equality' },
  { code: 'SDG 7', label: 'Clean Energy' },
  { code: 'SDG 8', label: 'Decent Work' },
  { code: 'SDG 13', label: 'Climate Action' },
  { code: 'SDG 17', label: 'Partnerships' },
] as const;

export const UN_SDG_ALIGNMENTS: UnSdgAlignmentRow[] = [
  {
    trackIndex: '01',
    trackName: 'Skills to Work',
    slug: 'skills-to-work',
    focusSummary:
      'Free digital and trade training, starter toolkits, and pathways into paid apprenticeships for youth and women.',
    sdgs: [
      { code: 'SDG 4', name: 'Quality Education' },
      { code: 'SDG 5', name: 'Gender Equality' },
      { code: 'SDG 8', name: 'Decent Work & Economic Growth' },
    ],
  },
  {
    trackIndex: '02',
    trackName: 'Capital Access',
    slug: 'capital-access',
    focusSummary:
      'Fair credit guarantees and recyclable local capital for small businesses, market traders, and women-led enterprises.',
    sdgs: [
      { code: 'SDG 1', name: 'No Poverty' },
      { code: 'SDG 5', name: 'Gender Equality' },
      { code: 'SDG 8', name: 'Decent Work & Economic Growth' },
      { code: 'SDG 10', name: 'Reduced Inequalities' },
    ],
  },
  {
    trackIndex: '03',
    trackName: 'Healthy Communities',
    slug: 'healthy-communities',
    focusSummary:
      'Stronger primary clinics, maternal and newborn care, community health workers, and clean drinking water.',
    sdgs: [
      { code: 'SDG 3', name: 'Good Health & Well-Being' },
      { code: 'SDG 6', name: 'Clean Water & Sanitation' },
    ],
  },
  {
    trackIndex: '04',
    trackName: 'Clean Energy & Resilience',
    slug: 'clean-energy-resilience',
    focusSummary:
      'Reliable solar power for clinics, cold rooms, schools, and small workshops, alongside local green-job training.',
    sdgs: [
      { code: 'SDG 7', name: 'Affordable & Clean Energy' },
      { code: 'SDG 13', name: 'Climate Action' },
    ],
  },
  {
    trackIndex: '05',
    trackName: 'Food & Nutrition',
    slug: 'food-nutrition',
    focusSummary:
      'Locally sourced school and family nutrition paired with solar-cooled produce storage for smallholder farmers.',
    sdgs: [
      { code: 'SDG 2', name: 'Zero Hunger' },
      { code: 'SDG 12', name: 'Responsible Consumption & Production' },
    ],
  },
  {
    trackIndex: '06',
    trackName: 'Community Relief & Giveaways',
    slug: 'charity-giveaways',
    focusSummary:
      'Direct food and household essentials delivered respectfully alongside local institutions and neighborhood groups.',
    sdgs: [
      { code: 'SDG 1', name: 'No Poverty' },
      { code: 'SDG 2', name: 'Zero Hunger' },
      { code: 'SDG 17', name: 'Partnerships for the Goals' },
    ],
  },
  {
    trackIndex: '07–08',
    trackName: 'Kismet Lab & Open Window',
    slug: 'kismet-lab',
    focusSummary:
      'Open evidence sharing and fast seed backing for community-led ideas solving everyday local challenges.',
    sdgs: [
      { code: 'SDG 9', name: 'Industry, Innovation & Infrastructure' },
      { code: 'SDG 16', name: 'Peace, Justice & Strong Institutions' },
      { code: 'SDG 17', name: 'Partnerships for the Goals' },
    ],
  },
];
