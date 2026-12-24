import type { PexelsSlotKey } from '@/data/pexels-manifest';

export interface KnowledgeArticle {
  id: string;
  category: string;
  title: string;
  dateLabel: string;
  readTime: string;
  excerpt: string;
  photoKey: PexelsSlotKey;
  href: string;
}

export interface EbookItem {
  id: string;
  title: string;
  subtitle: string;
  pagesLabel: string;
  coverIllustration: string;
  summary: string;
  keyTakeaways: string[];
}

export interface SeminarItem {
  id: string;
  title: string;
  format: string;
  statusLabel: string;
  duration: string;
  summary: string;
  photoKey: PexelsSlotKey;
  transcriptPreview: string;
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: 'art-01',
    category: 'Capital Model',
    title: 'Why Capital Recycling Lets Every Founding Gift Work Twice',
    dateLabel: 'Founding Essay',
    readTime: '7 min read',
    excerpt:
      'Blending direct grants with fair credit guarantees helps neighborhood traders and artisans build wealth that stays in the community.',
    photoKey: 'knowledgeArt1',
    href: '/blog/capital-that-works-twice',
  },
  {
    id: 'art-02',
    category: 'Governance',
    title: 'Why Majority Global South Board Leadership Changes Everything',
    dateLabel: 'Governance',
    readTime: '6 min read',
    excerpt:
      'Inside our founding charter—60%+ Global South Board seats, a 20% single-donor cap, and open audits.',
    photoKey: 'knowledgeArt2',
    href: '/blog/majority-global-south',
  },
  {
    id: 'art-03',
    category: 'Skills & Work',
    title: 'From Classroom to Paid Work: Why Apprenticeships Beat Paper Certificates',
    dateLabel: 'Program Insights',
    readTime: '7 min read',
    excerpt:
      'Why short, hands-on apprenticeships and starter toolkits beat classroom-only certificates every time.',
    photoKey: 'knowledgeArt3',
    href: '/blog/apprenticeships-beat-certificates',
  },
];

export const EBOOKS: EbookItem[] = [
  {
    id: 'ebook-01',
    title: 'The Fair Start Blueprint',
    subtitle: 'Our Practical Guide to Skills, Capital, Health & Clean Energy',
    pagesLabel: 'Free Open-Access Edition · Coming Soon',
    coverIllustration: '/illustrations/ebook-fair-start.jpg',
    summary:
      'How six connected community pillars reinforce one another so families build lasting momentum.',
    keyTakeaways: [
      'Why solving skills, health, energy, and capital together prevents setbacks.',
      'How local Nigerian and African delivery partners are selected and supported.',
      'How Kismet Lab and Open Window keep learning sharp and community-led.',
    ],
  },
  {
    id: 'ebook-02',
    title: 'Capital That Recycles',
    subtitle: 'A Practical Playbook on Fair Credit Guarantees & Blended Giving',
    pagesLabel: 'Free Open-Access Edition · Coming Soon',
    coverIllustration: '/illustrations/ebook-capital-recycling.jpg',
    summary:
      'Written for donors, diaspora groups, and community lenders turning generosity into affordable credit.',
    keyTakeaways: [
      'How a credit guarantee pool unlocks multiples in fair local-currency lending.',
      'How we prioritize women-led small businesses for at least half of all backing.',
      'Simple public reporting standards anyone can read at a glance.',
    ],
  },
  {
    id: 'ebook-03',
    title: 'The Governance Charter',
    subtitle: 'Accountability, Safeguarding & Community Dignity Standards',
    pagesLabel: 'Free Open-Access Edition · Coming Soon',
    coverIllustration: '/illustrations/ebook-governance-charter.jpg',
    summary:
      'Our open handbook on Majority Global South governance, ethical funding rules, and safeguarding.',
    keyTakeaways: [
      'Structuring a Majority Global South Board with an Independent Chair.',
      'Protecting community dignity in every story and photograph.',
      'Building a truly safe, confidential oversight channel.',
    ],
  },
];

export const SEMINARS: SeminarItem[] = [
  {
    id: 'sem-01',
    title: 'Founding Town Hall: Building a Transparent Pan-African Foundation',
    format: 'Public Town Hall',
    statusLabel: 'Date Announcing Soon · Lagos & Livestream',
    duration: '60 min',
    summary:
      'An open Q&A walking through our six pillars, Capital Stack, Board formation, and early ways to partner.',
    photoKey: 'seminarsHero',
    transcriptPreview:
      'Full captioned recording and readable written transcript will publish right here after the live session.',
  },
  {
    id: 'sem-02',
    title: 'How Fair Credit Guarantees Lower Small-Business Costs Across Nigeria',
    format: 'Open Workshop',
    statusLabel: 'Year-One Learning Series',
    duration: '45 min',
    summary:
      'A practical conversation for market leaders, women business owners, and community microfinance managers.',
    photoKey: 'seminarCard2',
    transcriptPreview:
      'Every workshop includes a clear summary and downloadable transcript for easy low-data reading.',
  },
];
