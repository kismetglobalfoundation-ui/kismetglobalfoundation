import type { PexelsSlotKey } from '@/data/pexels-manifest';

export type ProgramSlug =
  | 'skills-to-work'
  | 'capital-access'
  | 'healthy-communities'
  | 'clean-energy-resilience'
  | 'food-nutrition'
  | 'charity-giveaways'
  | 'kismet-lab'
  | 'open-window';

export interface ProgramItem {
  slug: ProgramSlug;
  index: string;
  tier: 'core_pillar' | 'cross_cutting';
  name: string;
  shortTitle: string;
  accentColor: string;
  photoKey: PexelsSlotKey;
  photoCaption: string;
  tagline: string;
  summary: string;
  whyItMatters: string;
  howItWorks: string[];
  whoCanApply: string[];
  impactGoal: string;
  capitalRecyclingNote: string;
  sdgBadges: string[];
}

export const PROGRAMS: ProgramItem[] = [
  {
    slug: 'skills-to-work',
    index: '01',
    tier: 'core_pillar',
    name: 'Skills to Work',
    shortTitle: 'Skills to Work',
    accentColor: '#1F6E66',
    photoKey: 'skillsToWork',
    photoCaption: 'Lagos · Practical Tech & Vocational Skills',
    tagline: 'Free job training that leads to real work.',
    summary:
      'Hands-on digital and trade classes with starter toolkits and paid apprenticeships for young adults and women.',
    whyItMatters:
      'Too many capable young people leave school with certificates that do not pay the rent. Practical skills and real apprenticeships change everything.',
    howItWorks: [
      'Co-design short, practical training tracks with trusted local employers and trade workshops.',
      'Cover tuition, starter toolkits, and safe transport stipends so cost never locks out talent.',
      'Connect every graduate directly to paid apprenticeships or small-business launch support.',
    ],
    whoCanApply: [
      'Young adults (18–35) and women across Nigeria and partner regions seeking practical career training.',
      'Local vocational schools, tech hubs, and master artisans training cohorts for real employment.',
    ],
    impactGoal: 'Part of our 133,000+ Year-One pilot reach goal, with at least half of all seats reserved for women.',
    capitalRecyclingNote:
      'Employer co-sponsorships and outcome partnerships help fund the next cohort of learners.',
    sdgBadges: ['SDG 4: Quality Education', 'SDG 5: Gender Equality', 'SDG 8: Decent Work'],
  },
  {
    slug: 'capital-access',
    index: '02',
    tier: 'core_pillar',
    name: 'Capital Access',
    shortTitle: 'Capital Access',
    accentColor: '#D8A63B',
    photoKey: 'capitalAccess',
    photoCaption: 'Lagos & Abuja · Small Business Growth',
    tagline: 'Fair funding for everyday small businesses.',
    summary:
      'Affordable credit guarantees that help traders, makers, and women-led shops grow without punishing interest rates.',
    whyItMatters:
      'Hard-working shop owners face sky-high loan rates that swallow their profit. Fair funding lets them restock, hire, and breathe.',
    howItWorks: [
      'Back trusted local microfinance and cooperative lenders with credit guarantees so borrowing rates drop.',
      'Pair capital with simple bookkeeping, stock planning, and digital payment readiness.',
      'Recycle repaid capital right back into the pool so every gift backs multiple business owners over time.',
    ],
    whoCanApply: [
      'Small business owners, artisans, and women-led enterprises with at least 6 months of active trading.',
      'Licensed community microfinance lenders and cooperatives committed to fair lending.',
    ],
    impactGoal: 'Anchored by our $5M founding credit-guarantee pool goal, prioritizing women-led enterprises.',
    capitalRecyclingNote:
      'As entrepreneurs succeed and repay on fair terms, funds cycle continuously to support the next business.',
    sdgBadges: ['SDG 1: No Poverty', 'SDG 5: Gender Equality', 'SDG 8: Decent Work', 'SDG 10: Reduced Inequalities'],
  },
  {
    slug: 'healthy-communities',
    index: '03',
    tier: 'core_pillar',
    name: 'Healthy Communities',
    shortTitle: 'Healthy Communities',
    accentColor: '#18244B',
    photoKey: 'healthyCommunities',
    photoCaption: 'Southwest Nigeria · Primary Care & Clean Water',
    tagline: 'Good local clinics, maternal care, and clean water.',
    summary:
      'Better neighborhood clinics, safe care for mothers and babies, local health workers, and clean drinking water.',
    whyItMatters:
      'One preventable illness or bad water pump can wipe out a family’s savings. Reliable care close to home keeps families strong.',
    howItWorks: [
      'Equip primary health centres with maternal care essentials, solar vaccine fridges, and basic diagnostics.',
      'Support community health workers and periodic free neighborhood outreach clinics.',
      'Co-fund solar-powered boreholes and locally maintained clean water points.',
    ],
    whoCanApply: [
      'Neighborhood clinics, maternal health organizations, and rural clean-water engineering teams.',
      'Licensed Nigerian and diaspora health professionals volunteering for outreach clinics.',
    ],
    impactGoal: 'Delivering preventive maternal care, safe drinking water, and primary outreach across pilot states.',
    capitalRecyclingNote:
      'Modest, community-held maintenance reserves keep water pumps and solar clinic equipment running for years.',
    sdgBadges: ['SDG 3: Good Health & Well-Being', 'SDG 6: Clean Water & Sanitation'],
  },
  {
    slug: 'clean-energy-resilience',
    index: '04',
    tier: 'core_pillar',
    name: 'Clean Energy & Resilience',
    shortTitle: 'Clean Energy',
    accentColor: '#1F6E66',
    photoKey: 'cleanEnergy',
    photoCaption: 'Nigeria · Solar Power for Clinics & Shops',
    tagline: 'Steady solar power for clinics, schools, and shops.',
    summary:
      'Clean solar systems replacing costly, noisy fuel generators for clinics, cold rooms, and local workshops.',
    whyItMatters:
      'Daily fuel costs eat up earnings for clinics and small shops alike. Clean solar power cuts bills from day one.',
    howItWorks: [
      'Co-finance solar installations for community clinics, schools, cold rooms, and artisan clusters.',
      'Train local young technicians to install, service, and maintain every solar system.',
      'Use affordable pay-as-you-go leases for business clusters so savings expand solar power to nearby streets.',
    ],
    whoCanApply: [
      'Local solar installers, clean-energy cooperatives, and community facilities ready to leave generators behind.',
      'Neighborhood climate resilience groups focused on flood safety and clean cooking.',
    ],
    impactGoal: 'Powering community health centres, schools, and productive small-business clusters cleanly.',
    capitalRecyclingNote:
      'Fuel savings allow productive business hubs to repay fair leases that fund solar for the next community.',
    sdgBadges: ['SDG 7: Affordable & Clean Energy', 'SDG 13: Climate Action'],
  },
  {
    slug: 'food-nutrition',
    index: '05',
    tier: 'core_pillar',
    name: 'Food & Nutrition',
    shortTitle: 'Food & Nutrition',
    accentColor: '#C85A17',
    photoKey: 'foodNutrition',
    photoCaption: 'Ogun & Kano · Local Harvest & School Meals',
    tagline: 'School meals, family nutrition, and stronger farms.',
    summary:
      'Buying fresh food from local farmers for school meals—and building solar cold rooms so harvests stop spoiling.',
    whyItMatters:
      'Kids cannot learn hungry, and too much fresh food spoils before market day. Simple cold rooms fix both.',
    howItWorks: [
      'Buy school and family nutrition staples directly from nearby smallholder farmers and women’s cooperatives.',
      'Co-fund solar-cooled storage rooms and simple processing equipment to reduce harvest waste.',
      'Provide targeted maternal and early-childhood nutrition packs through neighborhood health workers.',
    ],
    whoCanApply: [
      'Smallholder farm cooperatives, cold-storage builders, and community school-meal teams.',
      'Food-system sponsors committed to buying locally grown harvests.',
    ],
    impactGoal: 'Connecting local farmers directly to school meals and zero-waste community nutrition.',
    capitalRecyclingNote:
      'Affordable cold-room storage fees stay within local cooperatives to keep cooling systems running.',
    sdgBadges: ['SDG 2: Zero Hunger', 'SDG 12: Responsible Consumption'],
  },
  {
    slug: 'charity-giveaways',
    index: '06',
    tier: 'core_pillar',
    name: 'Community Relief & Giveaways',
    shortTitle: 'Community Relief',
    accentColor: '#46516F',
    photoKey: 'charityGiveaways',
    photoCaption: 'Lagos Communities · Dignity-First Support',
    tagline: 'Quiet, respectful help when families need it most.',
    summary:
      'Food vouchers, school kits, and emergency help delivered quietly with trusted neighborhood groups.',
    whyItMatters:
      'When hardship hits today, families need fast, respectful help—never cameras or staged charity.',
    howItWorks: [
      'Partner quietly with vetted neighborhood associations and local schools to reach families respectfully.',
      'Provide practical essentials—food vouchers, school kits, and household supplies—with zero photo-ops.',
      'Share clear, open summaries of costs and reach after every drive.',
    ],
    whoCanApply: [
      'Civic sponsors, diaspora circles, and in-kind goods donors backing dignity-first family drives.',
      'Trusted local neighborhood associations able to coordinate fair distribution.',
    ],
    impactGoal: 'Fast, respectful relief when families face sudden economic or seasonal shocks — inaugurated with our Dec 23, 2026 Lekki orphanage food delivery.',
    capitalRecyclingNote:
      'Direct community relief is 100% grant-funded and never carries any repayment obligation.',
    sdgBadges: ['SDG 1: No Poverty', 'SDG 2: Zero Hunger', 'SDG 17: Partnerships for the Goals'],
  },
  {
    slug: 'kismet-lab',
    index: '07',
    tier: 'cross_cutting',
    name: 'Kismet Lab',
    shortTitle: 'Kismet Lab',
    accentColor: '#18244B',
    photoKey: 'kismetLab',
    photoCaption: 'Lagos Research Hub · Open Evidence',
    tagline: 'Testing what works—and sharing it openly.',
    summary:
      'Our open research studio measuring real results and sharing simple guides—including what did not work.',
    whyItMatters:
      'When organizations hide mistakes, everyone repeats them. Honest notes help every naira go further.',
    howItWorks: [
      'Set simple, honest outcome goals before any community pilot begins.',
      'Publish open reports and practical playbooks anyone can read and apply.',
      'Collaborate with African universities and independent local researchers.',
    ],
    whoCanApply: [
      'Independent researchers, university labs, and community evaluation teams across Africa.',
    ],
    impactGoal: 'Together with Open Window, kept focused at no more than 15% of annual program spending.',
    capitalRecyclingNote:
      'Open-source lessons save local organizations years of costly trial and error.',
    sdgBadges: ['SDG 9: Innovation', 'SDG 16: Strong Institutions', 'SDG 17: Partnerships'],
  },
  {
    slug: 'open-window',
    index: '08',
    tier: 'cross_cutting',
    name: 'Open Window',
    shortTitle: 'Open Window',
    accentColor: '#D8A63B',
    photoKey: 'openWindow',
    photoCaption: 'Pan-African Pilots · Grassroots Ideas',
    tagline: 'Fast seed grants for bright neighborhood ideas.',
    summary:
      'A simple grant window backing everyday local builders solving urgent problems right on their street.',
    whyItMatters:
      'The best solutions start close to home long before big institutions notice.',
    howItWorks: [
      'Welcome short, jargon-free ideas directly from neighborhood leaders.',
      'Review fairly with clear conflict-of-interest safeguards.',
      'Help strong local pilots grow into multi-year partnerships.',
    ],
    whoCanApply: [
      'Grassroots community groups, youth collectives, and neighborhood builders across Nigeria and Africa.',
    ],
    impactGoal: 'Paired with Kismet Lab under a strict 15% ceiling so core programs always come first.',
    capitalRecyclingNote:
      'Spots bold local ideas early and connects them to long-term partners.',
    sdgBadges: ['SDG 9: Innovation', 'SDG 17: Partnerships for the Goals'],
  },
];

export const CORE_PILLARS = PROGRAMS.filter((p) => p.tier === 'core_pillar');
export const CROSS_CUTTING_ARMS = PROGRAMS.filter((p) => p.tier === 'cross_cutting');

export function getProgramBySlug(slug: string): ProgramItem | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}
