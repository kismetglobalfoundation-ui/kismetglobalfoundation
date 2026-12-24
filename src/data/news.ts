import type { StaticImageData } from 'next/image';
import dec23IndoorResidentsImg from '@/assets/media/field/dec23-indoor-residents-supplies.jpg';
import type { PexelsSlotKey } from '@/data/pexels-manifest';

export interface NewsSection {
  heading?: string;
  paragraphs: string[];
}

export interface NewsVerifiedFact {
  label: string;
  value: string;
}

export interface NewsEntry {
  id: string;
  slug: string;
  tag: 'Community Outreach' | 'Announcement' | 'Accountability' | 'Programs';
  date: string;
  publishedIso: string;
  location: string;
  author: string;
  readTime: string;
  title: string;
  summary: string;
  tags: string[];
  sdgBadges: string[];
  photoKey?: PexelsSlotKey;
  customPhoto?: {
    image: StaticImageData;
    alt: string;
    caption: string;
  };
  verifiedFactBox?: NewsVerifiedFact[];
  sections: NewsSection[];
  relatedLinks: Array<{ label: string; href: string }>;
}

export const NEWS_ENTRIES: NewsEntry[] = [
  {
    id: 'dec-23-lekki-orphanage-outreach',
    slug: 'inaugural-charity-outreach-lekki-orphanage-dec-23',
    tag: 'Community Outreach',
    date: 'December 23, 2026',
    publishedIso: '2026-12-23',
    location: 'Lekki, Lagos, Nigeria',
    author: 'Kismet Global Foundation Editorial Desk',
    readTime: '4 min read',
    title:
      'Kismet Global Foundation Marks Official Unveiling With Inaugural Charity Outreach in Lekki, Lagos',
    summary:
      'On December 23, 2026, Founder Obinna Ezeala and the Kismet Global Foundation outreach team visited Sri Sathya Sai Global Council National Headquarters & Orphanage in Lekki, delivering approximately 4 bags of rice, 8 cartons of Indomie noodles, vegetable oil, and other essentials to the orphanage staff and approximately 10 residents.',
    tags: ['Inaugural Outreach', 'Lekki, Lagos', 'Community Relief', 'Verified Record'],
    sdgBadges: [
      'SDG 1: No Poverty',
      'SDG 2: Zero Hunger',
      'SDG 17: Partnerships for the Goals',
    ],
    customPhoto: {
      image: dec23IndoorResidentsImg,
      alt: 'Founder Obinna Ezeala with orphanage residents and donated bags of rice, cartons of Indomie noodles, and vegetable oil at Sri Sathya Sai Global Council National Headquarters and Orphanage in Lekki, Lagos on December 23, 2026',
      caption:
        'Lekki, Lagos · Sri Sathya Sai Global Council Orphanage · Founder Obinna Ezeala with residents and donated rice, Indomie, and vegetable oil (Dec 23, 2026)',
    },
    verifiedFactBox: [
      { label: 'Date', value: 'December 23, 2026' },
      { label: 'Lead', value: 'Founder Obinna Ezeala & Kismet Outreach Team' },
      {
        label: 'Host Institution',
        value: 'Sri Sathya Sai Global Council National Headquarters & Orphanage',
      },
      {
        label: 'Venue Address',
        value:
          '1-3 Sathya Sai Close, Besides PHCN Substation, Opp. Royal Garden Estate Gate 1, Lekki Expressway, Lekki, Lagos, Nigeria',
      },
      {
        label: 'Supplies Delivered',
        value:
          'Approximately 4 bags of rice, approximately 8 cartons of Indomie instant noodles, vegetable oil, and other essential household items',
      },
      {
        label: 'People Reached',
        value: 'Staff of the orphanage organization and approximately 10 residents of the orphanage group',
      },
    ],
    sections: [
      {
        heading: 'A Practical First Step in Lekki, Lagos',
        paragraphs: [
          'On December 23, 2026, Kismet Global Foundation carried out its inaugural charity outreach in Lagos, Nigeria. Led by Founder Obinna Ezeala alongside members of the foundation’s outreach team, the visit took place at the Sri Sathya Sai Global Council National Headquarters & Orphanage, located at 1-3 Sathya Sai Close, Besides PHCN Substation, Opposite Royal Garden Estate Gate 1, Lekki Expressway, Lekki, Lagos.',
          'Marking both Founder Obinna Ezeala’s birthday and the official public unveiling of Kismet Global Foundation, the visit reflected the foundation’s practical spirit: starting directly with community care rather than waiting for ceremony.',
        ],
      },
      {
        heading: 'What Was Delivered',
        paragraphs: [
          'Working directly with the orphanage staff to meet immediate daily pantry needs, the Kismet Global Foundation team brought essential food and household supplies for the home’s residents and caregivers.',
          'The verified delivery consisted of approximately four bags of rice, approximately eight cartons of Indomie instant noodles, vegetable oil, and other everyday essentials. The provisions were received by the orphanage staff representative together with approximately ten residents of the orphanage group.',
        ],
      },
      {
        heading: 'Putting Community Relief in Action',
        paragraphs: [
          'Community Relief & Giveaways is one of Kismet Global Foundation’s six core pillars, alongside Skills to Work, Capital Access, Healthy Communities, Clean Energy & Resilience, and Food & Nutrition. In alignment with the United Nations Sustainable Development Goals—specifically SDG 1 (No Poverty), SDG 2 (Zero Hunger), and SDG 17 (Partnerships for the Goals)—the Lekki outreach focused on direct, respectful support.',
          'During the visit, Obinna Ezeala and the team sat with the orphanage staff representative to listen and learn about day-to-day priorities before handing over the supplies and spending warm, unhurried time with the residents.',
        ],
      },
      {
        heading: 'Documented Openly From Day One',
        paragraphs: [
          'As Kismet Global Foundation builds toward its Year-One goals and completes its Nigerian Corporate Affairs Commission (CAC) Incorporated Trustees registration, the foundation keeps a clear line between verified actions already taken and long-term founding targets.',
          'This December 23 visit stands as Kismet’s first recorded community outreach—logged openly on our Impact Dashboard with verified quantities, location details, and documentary photography. Empowering lives, transforming communities. Fortune, made fair.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'View Live Impact Dashboard', href: '/impact#verified-outreach' },
      { label: 'Explore Community Relief Pillar', href: '/programs/charity-giveaways' },
      { label: 'Support Upcoming Outreaches', href: '/donate' },
    ],
  },
  {
    id: 'six-pillar-mandate',
    slug: 'six-pillar-pan-african-fair-start-mandate',
    tag: 'Announcement',
    date: 'Founding Release · 2026',
    publishedIso: '2026-12-23',
    location: 'Lagos, Nigeria',
    author: 'Kismet Global Foundation',
    readTime: '5 min read',
    title:
      'Kismet Global Foundation Unveils Six-Pillar Pan-African Fair Start Mandate From Lagos',
    summary:
      'Headquartered in Lagos, Nigeria, Kismet outlines its six UN SDG-aligned pillars, Capital Stack model, Majority Global South Board Charter (60%+), and Year-One targets.',
    tags: ['Founding Mandate', 'UN SDGs', 'Six Pillars', 'Lagos HQ'],
    sdgBadges: [
      'SDG 1: No Poverty',
      'SDG 4: Quality Education',
      'SDG 5: Gender Equality',
      'SDG 7: Clean Energy',
      'SDG 8: Decent Work',
    ],
    photoKey: 'newsRel1',
    sections: [
      {
        heading: 'A Lagos-Based Institution With a Global South Mandate',
        paragraphs: [
          'Kismet Global Foundation has unveiled its founding framework from Lagos, Nigeria, setting out a six-pillar model built to expand practical opportunity across Africa and the Global South.',
          'Guided by its vision—that where a person is born should never decide what they can become—and its official tagline, Empowering lives, transforming communities, the foundation brings together skills training, small-business capital, primary healthcare, clean solar energy, nutrition, and direct community relief under one coordinated roof.',
        ],
      },
      {
        heading: 'Six Core Pillars and Two Learning Arms',
        paragraphs: [
          'Rather than addressing interconnected household challenges in isolation, Kismet organizes its work across six frontline tracks: Skills to Work (free digital and trade training with starter toolkits and apprenticeships), Capital Access (first-loss credit guarantees and recyclable local capital for traders and women-led enterprises), Healthy Communities (primary clinics, maternal care, and clean water), Clean Energy & Resilience (decentralized solar power for clinics, cold rooms, schools, and workshops), Food & Nutrition (local smallholder sourcing and solar-cooled storage), and Community Relief & Giveaways (direct, respectful essentials during moments of immediate need).',
          'Alongside these six pillars sit Kismet Lab, an open research studio sharing practical evidence on what works and what falls short, and Open Window, a responsive seed channel for neighborhood-led ideas—both capped together at no more than 15 percent of annual program spending.',
        ],
      },
      {
        heading: 'Aligned With UN Sustainable Development Goals, Governed Close to Home',
        paragraphs: [
          'Every Kismet track aligns directly with the United Nations Sustainable Development Goals (SDGs), spanning poverty reduction, zero hunger, good health, quality education, gender equality, clean water, clean energy, decent work, and climate resilience.',
          'At the governance level, Kismet’s founding charter requires at least 60 percent of its Board of Trustees to be rooted in Africa and the Global South, reserves at least 50 percent of training and enterprise capital commitments for women and girls, and enforces a 20 percent cap on any single donor. While the foundation works toward its Year-One targets of $5M–$25M in founding commitments and 133,000+ combined reach, all targets remain clearly separated from verified outreach records such as the December 23, 2026 Lekki orphanage visit. Fortune, made fair.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Explore All Six Pillars', href: '/programs' },
      { label: 'See UN SDG Alignment Matrix', href: '/impact#sdg-alignment' },
      { label: 'Read Our Story & Governance', href: '/about' },
    ],
  },
  {
    id: 'twenty-percent-donor-cap',
    slug: 'twenty-percent-donor-cap-open-audit-vault',
    tag: 'Accountability',
    date: 'Governance Update · 2026',
    publishedIso: '2026-12-23',
    location: 'Lagos, Nigeria',
    author: 'Kismet Global Foundation Governance Desk',
    readTime: '4 min read',
    title: 'Establishing Our 20% Single-Donor Independence Cap & Open Audit Vault',
    summary:
      'How Kismet Global Foundation protects mission independence from day one through a 20% single-donor limit, a Majority Global South Board Charter, public policy disclosures, and confidential oversight.',
    tags: ['Governance', '20% Donor Cap', 'Open Audits', 'SDG 16'],
    sdgBadges: ['SDG 16: Strong Institutions', 'SDG 17: Partnerships for the Goals'],
    photoKey: 'newsRel2',
    sections: [
      {
        heading: 'Building Independence Into the Founding Rules',
        paragraphs: [
          'Public trust in a philanthropic institution begins with clear, written rules that anyone can inspect. From its earliest planning stages in Lagos, Kismet Global Foundation established structural safeguards so that community priorities—never the preference of any single funder—guide how resources are allocated.',
        ],
      },
      {
        heading: 'The 20% Single-Donor Independence Cap',
        paragraphs: [
          'Under Kismet’s Ethical Gift Acceptance Policy, no single donor, family office, or institutional funder may contribute more than 20 percent of annual operating support. By setting this ceiling at the outset, the foundation ensures local program decisions remain balanced, resilient, and accountable to the communities they serve.',
        ],
      },
      {
        heading: 'Majority Global South Governance & Open Filings',
        paragraphs: [
          'Kismet’s Board Charter mandates that at least 60 percent of Board of Trustees seats be held by leaders from Africa and the Global South, alongside an Independent Chair structure that separates founder vision from formal oversight.',
          'As Nigerian Corporate Affairs Commission (CAC) Incorporated Trustees registration and inaugural Board appointments are finalized, every ratified document and annual external financial audit will publish openly in our Public Governance Library.',
        ],
      },
      {
        heading: 'Clear Standards and Safe Oversight',
        paragraphs: [
          'Accountability also depends on accessible reporting and safe feedback channels. Kismet publishes its policies openly, upholds strict respectful photography standards requiring informed consent, and is preparing an encrypted, non-retaliatory reporting channel reviewed solely by its Independent Audit Committee.',
          'Both verified activities and Year-One goals are published honestly—empowering lives, transforming communities with transparency at every step.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Read Donor Acceptance Policy', href: '/governance/donor-acceptance-policy' },
      { label: 'Open Governance Vault', href: '/about#compliance-vault' },
      { label: 'View Live Impact Dashboard', href: '/impact' },
    ],
  },
  {
    id: 'capital-recycling-women-businesses',
    slug: 'capital-recycling-women-led-businesses',
    tag: 'Programs',
    date: 'Program Architecture · 2026',
    publishedIso: '2026-12-23',
    location: 'Lagos, Nigeria',
    author: 'Kismet Global Foundation Program Desk',
    readTime: '4 min read',
    title:
      'Capital Recycling: Pairing Direct Grants With Fair-Term Guarantees for Women-Led Businesses',
    summary:
      'Inside Kismet’s Capital Stack and $5M Year-One Capital Access guarantee pool target—designed to lower borrowing costs for small businesses and recycle repayments back into local communities.',
    tags: ['Capital Recycling', 'Women-Led Business', 'Credit Guarantees', 'SDG 5'],
    sdgBadges: ['SDG 1: No Poverty', 'SDG 5: Gender Equality', 'SDG 8: Decent Work'],
    photoKey: 'newsRel3',
    sections: [
      {
        heading: 'Why Small Businesses Need Fair-Term Capital',
        paragraphs: [
          'Across Nigeria and neighboring economies, millions of traders, tailors, food processors, and skilled artisans already run viable neighborhood businesses. Yet when they seek capital to restock inventory, purchase equipment, or hire an apprentice, steep interest rates and rigid collateral rules often stand in the way.',
        ],
      },
      {
        heading: 'How the Capital Access Pool Is Structured',
        paragraphs: [
          'Kismet Global Foundation’s Capital Access pillar aims to build a $5M founding credit-guarantee pool as part of its Year-One target architecture. Instead of lending directly as a bank, Kismet plans to partner with vetted local microfinance institutions and community cooperatives, providing first-loss credit guarantees that reduce lender risk and bring borrowing costs down to fair, clear terms.',
        ],
      },
      {
        heading: 'Prioritizing Women-Led Enterprises and Local Recycling',
        paragraphs: [
          'In alignment with UN SDG 1 (No Poverty), SDG 5 (Gender Equality), and SDG 8 (Decent Work and Economic Growth), at least 50 percent of business funding and training support is committed to women-led shops and women learners. Capital is paired with practical bookkeeping, stock planning, and digital payment readiness so business owners can grow steadily without unmanageable debt.',
          'As businesses succeed and repay on fair terms, the guaranteed funds remain inside the charitable pool—ready to back the next local entrepreneur automatically. Within Kismet’s broader Capital Stack—alongside the Core Endowment (25% target), Opportunity Fund multi-year grants, and Partner Pools—Kismet Capital turns one gift into a continuous cycle of shared local prosperity.',
        ],
      },
    ],
    relatedLinks: [
      { label: 'Explore Capital Access Pillar', href: '/programs/capital-access' },
      { label: 'Read Full Capital Recycling Essay', href: '/blog/capital-that-works-twice' },
      { label: 'Partner With Our Giving Desk', href: '/partner' },
    ],
  },
];

export function getNewsEntryBySlug(slug: string): NewsEntry | undefined {
  return NEWS_ENTRIES.find((entry) => entry.slug === slug);
}
