import type { StaticImageData } from 'next/image';
import obinnaPortrait from '@/assets/media/team/obinna-ezeala.jpg';
import alfredPortrait from '@/assets/media/team/alfred-williams.jpg';

export interface StoryChapter {
  index: string;
  beatLabel: string;
  title: string;
  body: string;
}

export interface ScholarlyPublication {
  title: string;
  links: Array<{
    label: string;
    href: string;
  }>;
}

export interface CommunityHighlight {
  org: string;
  detail: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  eyebrow: string;
  location: string;
  portrait: StaticImageData;
  portraitAlt: string;
  objectPosition: string;
  disciplines: string[];
  bio: string;
  communityRoots: CommunityHighlight[];
  publications?: ScholarlyPublication[];
  capabilities?: string[];
  credentials: string[];
  linkedinUrl: string;
  linkedinLabel: string;
}

export interface SupportTeamDesk {
  id: string;
  title: string;
  location: string;
  summary: string;
  iconKey: 'outreach' | 'operations' | 'comms';
}

export const FOUNDER_STORY = {
  eyebrow: "OUR FOUNDER'S STORY · ACTION BEFORE THE TITLE",
  heading: 'It started with showing up, long before there was a foundation.',
  lead:
    'Kismet Global Foundation grew out of years of quiet, hands-on community work in Nigeria. Long before registration paperwork or a formal board charter existed, Founder Obinna Ezeala was already showing up in neighborhoods, volunteering from the heart, and learning how real local impact actually works.',
  snapshotHeading: 'From Grassroots Volunteering to Open Institution',
  snapshotMilestones: [
    {
      label: 'Grassroots Roots',
      value: 'Volunteered across local outreach organizations out of genuine care for community.',
    },
    {
      label: 'NYSC Leadership',
      value: 'Served as NYSC President, leading community health campaigns and neighborhood cleaning drives.',
    },
    {
      label: 'Operational Grounding',
      value: 'Worked inside an impact organization to learn field delivery, structure, and what scales.',
    },
    {
      label: 'Analytical Discipline',
      value: 'Combines finance, AI, fintech, and corporate governance research with local action in Lagos.',
    },
  ],
  chapters: [
    {
      index: '01',
      beatLabel: 'The Spark',
      title: 'Drawn to outreach from the heart',
      body:
        'Obinna Ezeala did not come to social impact through policy reports or distant conferences. He has always cared deeply about outreach work, choosing to volunteer for organizations simply because he wanted to be useful to the people around him. Spending time directly in communities showed him something simple: talent and drive are already everywhere, while fair access to skills, capital, health, and reliable power is not.',
    },
    {
      index: '02',
      beatLabel: 'The Early Groundwork',
      title: 'Leading health and sanitation drives during NYSC',
      body:
        'During his National Youth Service Corps (NYSC) year, that instinct turned into organized local action. Serving as President, Obinna mobilized fellow corps members and neighbors to lead practical community initiatives in public health outreach and environmental cleaning. Operating on tight local resources taught him that meaningful change starts with consistent presence on the ground, not waiting for a big title or large grant.',
    },
    {
      index: '03',
      beatLabel: 'The Turning Point',
      title: 'Learning the ropes from the inside',
      body:
        'Working inside an organization running similar community programs gave Obinna an honest education in execution. He learned how outreach efforts are planned, where good intentions stall without clear accountability, and how much further community support travels when paired with disciplined structure. Alongside his professional career in finance, data analysis, fintech, and corporate governance, he began mapping how local goodwill could grow into durable local opportunity.',
    },
    {
      index: '04',
      beatLabel: 'Building to Last',
      title: 'Turning personal conviction into Kismet Global Foundation',
      body:
        'Shaped by his personal journey and by what he saw communities achieve with the right backing, Obinna founded Kismet Global Foundation in Lagos to close everyday opportunity gaps for good. Just as importantly, he chose to build Kismet as an institution rather than a one-person project: anchored by a Majority Global South Board Charter, clear separation between founder vision and independent oversight, and open financial books anyone can inspect.',
    },
  ] satisfies StoryChapter[],
  closingNoteTitle: 'Why action came before the label',
  closingNoteBody:
    'Many organizations start with an office and look for a cause later. Kismet began the other way around: volunteering first, learning from seasoned local work, and only then putting formal governance around a commitment that was already real.',
} as const;

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    id: 'obinna-ezeala',
    name: 'Obinna Ezeala',
    role: 'Founder',
    eyebrow: 'FOUNDING LEADERSHIP · STRATEGY & GOVERNANCE',
    location: 'Lagos, Nigeria',
    portrait: obinnaPortrait,
    portraitAlt: 'Portrait of Obinna Ezeala, Founder of Kismet Global Foundation',
    objectPosition: 'object-[50%_4%]',
    disciplines: ['Philanthropy', 'Finance & Fintech', 'AI & Data Analysis', 'Corporate Governance'],
    bio:
      'Philanthropist, researcher, and strategic management specialist with deep experience across finance, artificial intelligence, fintech, and corporate governance. Also Founder and Lead Researcher at Renalytica, Obinna is an international award-winning author whose peer-reviewed work applies quantitative methods and emerging technology to financial markets and developing economies. At Kismet, he brings that analytical rigor together with years of hands-on volunteering and NYSC community leadership.',
    communityRoots: [
      {
        org: 'NYSC Community Leadership',
        detail: 'Served as President during his NYSC year, leading community health initiatives and neighborhood environmental cleaning drives.',
      },
      {
        org: 'Grassroots Outreach Experience',
        detail: 'Long-time community volunteer who also worked inside an outreach-focused organization, learning program delivery firsthand.',
      },
    ],
    publications: [
      {
        title:
          'An Empirical Analysis of Capital Structure, Liquidity and Banking Sector Performance in Nigeria (2011–2021)',
        links: [
          {
            label: 'ResearchGate',
            href: 'https://www.researchgate.net/publication/373618126_An_Empirical_Analysis_of_Capital_Structure_Liquidity_and_Banking_Sector_Performance_in_Nigeria_2011-2021',
          },
          {
            label: 'Google Scholar',
            href: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=l2UepQYAAAAJ&citation_for_view=l2UepQYAAAAJ:u5HHmVD_uO8C',
          },
        ],
      },
      {
        title: 'Financial Technology Innovations and Banking Performance in Developing Economies',
        links: [
          {
            label: 'RePEc / IDEAS',
            href: 'https://ideas.repec.org/a/aif/journl/v26y2023i1p207-223.html',
          },
          {
            label: 'Scholar Citations',
            href: 'https://scholar.google.com/citations?view_op=view_citation&hl=en&user=l2UepQYAAAAJ&citation_for_view=l2UepQYAAAAJ:u-x6o8ySG0sC',
          },
        ],
      },
    ],
    credentials: ['International Award-Winning Author', 'Quantitative Finance & Governance'],
    linkedinUrl: 'https://www.linkedin.com/in/ezeala-obinna-5821a8119/',
    linkedinLabel: 'Connect with Obinna on LinkedIn',
  },
  {
    id: 'alfred-williams',
    name: 'Alfred Williams',
    role: 'Chief Technology Officer (CTO)',
    eyebrow: 'TECHNOLOGY · DIGITAL SYSTEMS & OPEN KNOWLEDGE',
    location: 'Lagos, Nigeria',
    portrait: alfredPortrait,
    portraitAlt: 'Portrait of Alfred Williams, Chief Technology Officer at Kismet Global Foundation',
    objectPosition: 'object-[50%_0%]',
    disciplines: ['Web Architecture', 'Digital Strategy', 'Education Training', 'Media & Editorial'],
    bio:
      'Digital strategist, technologist, writer, editor, and research consultant with over five years of professional experience across education training, media, and communications. Also Chief Technology Officer at Renalytica, Alfred combines research, editorial craft, web engineering, and practical digital strategy to help organizations build clear, dependable systems. At Kismet, he leads our digital platform, open-records infrastructure, and public communications.',
    communityRoots: [
      {
        org: 'Volunteer Corps (Nigeria)',
        detail: 'Contributed hands-on volunteer service through Volunteer Corps, a community-focused volunteering initiative in Nigeria.',
      },
      {
        org: 'University of Lagos (UNILAG) — Academic Committee Lead',
        detail:
          'Organized free academic training sessions across all undergraduate levels for students in the Department of English and Literary Studies.',
      },
      {
        org: 'Lagos Leadership Training',
        detail: 'Selected student participant in Lagos Leadership Training, strengthening civic leadership and public-service roots.',
      },
    ],
    capabilities: [
      'Web Design & Digital Systems Architecture',
      'Content, Editorial & Digital Strategy',
      'Search Visibility & Open Knowledge Distribution',
      'Education Training, Media & Communications',
    ],
    credentials: ['5+ Years Education, Media & Comms', 'Digital Systems & Editorial Lead'],
    linkedinUrl: 'https://www.linkedin.com/in/williams-e-alfred/',
    linkedinLabel: 'Connect with Alfred on LinkedIn',
  },
];

export const SUPPORT_TEAM_DESKS: SupportTeamDesk[] = [
  {
    id: 'outreach-support',
    title: 'Community Outreach & Field Support',
    location: 'Lagos Desk',
    summary:
      'Coordinates neighborhood listening visits, local partner check-ins, and grassroots outreach logistics alongside our founder.',
    iconKey: 'outreach',
  },
  {
    id: 'operations-support',
    title: 'Operations & Open-Records Support',
    location: 'Lagos Desk',
    summary:
      'Handles day-to-day administration, registration filings, partner documentation, and transparent record-keeping as we prepare for full launch.',
    iconKey: 'operations',
  },
  {
    id: 'comms-volunteer-support',
    title: 'Communications & Volunteer Desk',
    location: 'Lagos & Remote',
    summary:
      'Supports dignity-first photography, community inquiries, public event coordination, and early volunteer onboarding.',
    iconKey: 'comms',
  },
];
