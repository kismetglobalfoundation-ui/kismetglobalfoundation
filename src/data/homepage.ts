export interface ImpactStatBlock {
  id: string;
  figure: string;
  label: string;
  detail: string;
  bgHex: string;
  textHex: string;
  stripBg: string;
  stripText: string;
}

export interface JourneyStop {
  step: string;
  stageTitle: string;
  headline: string;
  body: string;
  accentHex: string;
}

export interface CapitalLayer {
  index: string;
  id: 'core_endowment' | 'opportunity_fund' | 'partnership_programs' | 'kismet_capital';
  name: string;
  shareBadge: string;
  colorHex: string;
  summary: string;
  plainEnglish: string;
  safeguard: string;
}

export interface DeckPrinciple {
  number: string;
  tag: string;
  quote: string;
  authorLine: string;
  accentHex: string;
}

/**
 * Ed Sheeran-inspired bold, joyful, uncluttered color-blocked impact highlights
 * (100% honest founding goals — zero fabricated audited claims).
 */
export const IMPACT_HIGHLIGHTS: ImpactStatBlock[] = [
  {
    id: 'reach',
    figure: '133,000+',
    label: 'YEAR-ONE REACH TARGET',
    detail: 'Target people reached with skills, fair loans, health care, and clean solar power.',
    bgHex: '#1F6E66',
    textHex: '#F6F2EA',
    stripBg: '#18244B',
    stripText: '#F6F2EA',
  },
  {
    id: 'fund',
    figure: '$5M–$25M',
    label: 'FOUNDING FUND TARGET',
    detail: 'Target grants and fair capital pool that recycles to support the next family.',
    bgHex: '#D8A63B',
    textHex: '#18244B',
    stripBg: '#18244B',
    stripText: '#F6F2EA',
  },
  {
    id: 'women',
    figure: '50%+',
    label: 'WOMEN & GIRLS COMMITMENT',
    detail: 'At least half of our training seats and business funding go to women.',
    bgHex: '#18244B',
    textHex: '#F6F2EA',
    stripBg: '#D8A63B',
    stripText: '#18244B',
  },
  {
    id: 'governance',
    figure: '60%+',
    label: 'LOCAL BOARD CHARTER',
    detail: 'Led close to home, with a strict 20% cap on any single donor.',
    bgHex: '#EFEAE0',
    textHex: '#18244B',
    stripBg: '#1F6E66',
    stripText: '#FFFFFF',
  },
];

export const STORY_JOURNEY: JourneyStop[] = [
  {
    step: '01',
    stageTitle: 'The Wall',
    headline: 'Talent is everywhere. Fair chances are not.',
    body: 'Too many smart, hard-working people are held back by missing training, unfair loans, weak clinics, and costly fuel.',
    accentHex: '#C85A17',
  },
  {
    step: '02',
    stageTitle: 'The Bridge',
    headline: 'Skills, fair funding, clinics, and clean power.',
    body: 'We team up with local schools, clinics, solar crews, and community lenders to build real help that lasts.',
    accentHex: '#1F6E66',
  },
  {
    step: '03',
    stageTitle: 'The Loop',
    headline: 'A fair start that keeps paying forward.',
    body: 'When one shop grows and repays a fair loan, that same money helps the next family start.',
    accentHex: '#D8A63B',
  },
];

export const CAPITAL_STACK_LAYERS: CapitalLayer[] = [
  {
    index: '01',
    id: 'core_endowment',
    name: 'Core Endowment',
    shareBadge: '~25% Bedrock',
    colorHex: '#18244B',
    summary: 'Covers our running costs and audits for the long haul.',
    plainEnglish:
      'Think of it as the floor under the house—so everyday donations go straight into local communities.',
    safeguard: 'Protected by open annual audits.',
  },
  {
    index: '02',
    id: 'opportunity_fund',
    name: 'Opportunity Fund',
    shareBadge: '5–15 Year Grants',
    colorHex: '#46516F',
    summary: 'Steady multi-year grants for trusted local schools and clinics.',
    plainEnglish:
      'Good work takes time. Multi-year backing lets local teams plan ahead, hire staff, and deliver real results.',
    safeguard: 'Simple milestones and open reporting.',
  },
  {
    index: '03',
    id: 'partnership_programs',
    name: 'Partner Pools',
    shareBadge: 'Co-Funded Tracks',
    colorHex: '#D8A63B',
    summary: 'Shared funding where friends, diaspora circles, and partners team up.',
    plainEnglish:
      'Together, partners can power a clinic, train a whole class of apprentices, or back a market hub.',
    safeguard: 'Capped at 20% per donor so our work stays independent.',
  },
  {
    index: '04',
    id: 'kismet_capital',
    name: 'Kismet Capital',
    shareBadge: 'Recyclable Capital',
    colorHex: '#1F6E66',
    summary: 'Fair credit guarantees and solar leases that come back to help again.',
    plainEnglish:
      'Instead of money being spent once and gone, every repayment unlocks a fair loan for the next shop owner.',
    safeguard: '100% of returned money stays in community work.',
  },
];

export const FOUNDING_DECK: DeckPrinciple[] = [
  {
    number: '01 / 04',
    tag: 'Dignity First',
    quote: 'We work with people, not above them. Never a charity photo-op.',
    authorLine: 'Respectful Storytelling',
    accentHex: '#1F6E66',
  },
  {
    number: '02 / 04',
    tag: 'Plain Numbers',
    quote: 'We tell the truth about where we are. Every future figure publishes with proof.',
    authorLine: 'Open Audit Promise',
    accentHex: '#D8A63B',
  },
  {
    number: '03 / 04',
    tag: 'Local Voices',
    quote: 'At least 60% of our Board comes from Africa and the Global South.',
    authorLine: 'Led Close to Home',
    accentHex: '#18244B',
  },
  {
    number: '04 / 04',
    tag: 'Money That Loops',
    quote: 'When a shop repays a fair loan, that money helps the next family start.',
    authorLine: 'Recyclable Capital',
    accentHex: '#C85A17',
  },
];
