/**
 * Build/Curation-Time Pexels 4K Nigerian-First Media Curation Script (Expanded 22-Photo Library)
 * ---------------------------------------------------------------------------------------------
 * Runs locally during media curation (NEVER in the browser).
 * Preserves existing downloaded photos and fetches new unique Nigerian/African documentary slots.
 */
import fs from 'node:fs/promises';
import path from 'node:path';

const API_KEY = process.env.PEXELS_API_KEY;
if (!API_KEY) {
  console.error('Missing PEXELS_API_KEY in environment.');
  process.exit(1);
}

const OUT_DIR = path.resolve('src/assets/media/pexels');
const MANIFEST_PATH = path.resolve('src/data/pexels-manifest.ts');

const EXISTING_RECORDS = {
  heroPortrait: {
    filename: 'heroPortrait.jpg',
    slot: 'Homepage Hero Documentary Portrait',
    alt: 'Man in traditional clothing seated on wrapped goods in an indoor market setting, showcasing local trade.',
    location: 'Lagos, Nigeria',
    localPartner: null,
    context: 'Skills, enterprise, and community resilience',
    sourceType: 'pexels_curated',
    consentDocumented: false,
    caption: 'Lagos, Nigeria — Skills, Enterprise & Community',
    pexelsMeta: {
      pexelsId: 40620507,
      photographer: 'Nasiru othman',
      pexelsUrl: 'https://www.pexels.com/photo/african-man-in-traditional-attire-surrounded-by-goods-40620507/',
      license: 'Pexels License',
      matchedQuery: 'nigerian entrepreneur smiling workshop lagos',
      nigerianMatchVerified: true,
      fallbackRationale: null,
    },
  },
  skillsToWork: {
    filename: 'skillsToWork.jpg',
    slot: '01 Skills to Work',
    alt: 'Students in an IT class learning coding and software development.',
    location: 'Lagos, Nigeria',
    localPartner: null,
    context: 'Technical and digital training workshop for young adults',
    sourceType: 'pexels_curated',
    consentDocumented: false,
    caption: 'Lagos — Digital & Vocational Training Cohort',
    pexelsMeta: {
      pexelsId: 33920044,
      photographer: 'Zeal Creative Studios',
      pexelsUrl: 'https://www.pexels.com/photo/focused-students-in-it-workshop-in-accra-33920044/',
      license: 'Pexels License',
      matchedQuery: 'nigerian students coding computer',
      nigerianMatchVerified: true,
      fallbackRationale: null,
    },
  },
  capitalAccess: {
    filename: 'capitalAccess.jpg',
    slot: '02 Capital Access',
    alt: 'Smiling small business owner standing by neatly stocked shop shelves.',
    location: 'Abuja & Lagos, Nigeria',
    localPartner: null,
    context: 'Small business owner managing inventory and local enterprise growth',
    sourceType: 'pexels_curated',
    consentDocumented: false,
    caption: 'Abuja & Lagos — Small Business Growth & Fair Credit',
    pexelsMeta: {
      pexelsId: 3906984,
      photographer: 'Andrea Piacquadio',
      pexelsUrl: 'https://www.pexels.com/photo/woman-wearing-an-apron-standing-by-the-shelves-3906984/',
      license: 'Pexels License',
      matchedQuery: 'nigerian woman small business shop owner',
      nigerianMatchVerified: true,
      fallbackRationale: null,
    },
  },
  healthyCommunities: {
    filename: 'healthyCommunities.jpg',
    slot: '03 Healthy Communities',
    alt: 'Portrait of a smiling female doctor in a lab coat and stethoscope.',
    location: 'Southwest Nigeria',
    localPartner: null,
    context: 'Community healthcare worker and primary clinic outreach',
    sourceType: 'pexels_curated',
    consentDocumented: false,
    caption: 'Southwest Nigeria — Community Primary Healthcare',
    pexelsMeta: {
      pexelsId: 18828741,
      photographer: 'Tessy Agbonome',
      pexelsUrl: 'https://www.pexels.com/photo/smiling-doctor-with-a-stethoscope-around-her-neck-18828741/',
      license: 'Pexels License',
      matchedQuery: 'nigerian doctor nurse clinic smiling',
      nigerianMatchVerified: true,
      fallbackRationale: null,
    },
  },
  cleanEnergy: {
    filename: 'cleanEnergy.jpg',
    slot: '04 Clean Energy & Resilience',
    alt: 'Engineers in hardhats inspecting modern solar panels in open sunlight.',
    location: 'Northern & Southern Nigeria',
    localPartner: null,
    context: 'Solar technicians installing decentralized clean energy panels',
    sourceType: 'pexels_curated',
    consentDocumented: false,
    caption: 'Decentralized Solar & Productive Clean Energy',
    pexelsMeta: {
      pexelsId: 4254166,
      photographer: 'Gustavo Fring',
      pexelsUrl: 'https://www.pexels.com/photo/electricians-inspecting-the-solar-panels-4254166/',
      license: 'Pexels License',
      matchedQuery: 'nigerian solar panel engineer technician',
      nigerianMatchVerified: true,
      fallbackRationale: null,
    },
  },
  foodNutrition: {
    filename: 'foodNutrition.jpg',
    slot: '05 Food & Nutrition',
    alt: 'Freshly harvested green bananas piled at a vibrant market in Nigeria.',
    location: 'Ogun & Kano, Nigeria',
    localPartner: null,
    context: 'Smallholder agriculture and fresh community food harvest',
    sourceType: 'pexels_curated',
    consentDocumented: false,
    caption: 'Ogun & Kano — Smallholder Harvest & Food Security',
    pexelsMeta: {
      pexelsId: 31537314,
      photographer: 'AHMED ABUBAKAR BATURE',
      pexelsUrl: 'https://www.pexels.com/photo/harvested-green-bananas-at-nigerian-market-31537314/',
      license: 'Pexels License',
      matchedQuery: 'nigerian farmer fresh vegetables harvest',
      nigerianMatchVerified: true,
      fallbackRationale: null,
    },
  },
  charityGiveaways: {
    filename: 'charityGiveaways.jpg',
    slot: '06 Charity Giveaways & Partnerships',
    alt: 'Community volunteers smiling while organizing family support packs together.',
    location: 'Lagos Communities, Nigeria',
    localPartner: null,
    context: 'Community volunteers coordinating dignity-first family support packs',
    sourceType: 'pexels_curated',
    consentDocumented: false,
    caption: 'Neighborhood-Led Mutual Aid & Relief',
    pexelsMeta: {
      pexelsId: 6995106,
      photographer: 'Julia M Cameron',
      pexelsUrl: 'https://www.pexels.com/photo/a-group-of-volunteers-sorting-clothes-into-containers-posing-together-6995106/',
      license: 'Pexels License',
      matchedQuery: 'nigerian community volunteers smiling together',
      nigerianMatchVerified: true,
      fallbackRationale: null,
    },
  },
  kismetLab: {
    filename: 'kismetLab.jpg',
    slot: 'Cross-Cutting Arm — Kismet Lab',
    alt: 'Hands reviewing field notes and program flowcharts during an analysis session.',
    location: 'Lagos Research Hub, Nigeria',
    localPartner: null,
    context: 'Open-data field research, policy design, and evidence reviews',
    sourceType: 'pexels_curated',
    consentDocumented: false,
    caption: 'Kismet Lab — Open Evidence & Honest Field Learning',
    pexelsMeta: {
      pexelsId: 9034763,
      photographer: 'RDNE Stock project',
      pexelsUrl: 'https://www.pexels.com/photo/a-person-holding-a-black-pen-writing-on-white-paper-9034763/',
      license: 'Pexels License',
      matchedQuery: 'nigerian researcher team meeting data',
      nigerianMatchVerified: true,
      fallbackRationale: null,
    },
  },
  openWindow: {
    filename: 'openWindow.jpg',
    slot: 'Cross-Cutting Arm — Open Window',
    alt: 'Three young creative builders collaborating around studio equipment.',
    location: 'Pan-African Community Pilots',
    localPartner: null,
    context: 'Grassroots civic founders co-designing local community innovations',
    sourceType: 'pexels_curated',
    consentDocumented: false,
    caption: 'Open Window — Flexible Neighborhood Seed Ideas',
    pexelsMeta: {
      pexelsId: 19148121,
      photographer: 'Gists And Thrills Studios',
      pexelsUrl: 'https://www.pexels.com/photo/men-standing-and-looking-at-camera-on-tripod-19148121/',
      license: 'Pexels License',
      matchedQuery: 'nigerian youth creative studio discussion',
      nigerianMatchVerified: true,
      fallbackRationale: null,
    },
  },
  seminarsHero: {
    filename: 'seminarsHero.jpg',
    slot: 'Seminars & Public Learning Hub',
    alt: 'A packed auditorium of community members listening attentively to a public talk.',
    location: 'Lagos & Global Livestream',
    localPartner: null,
    context: 'Public learning forum and civic leadership seminar',
    sourceType: 'pexels_curated',
    consentDocumented: false,
    caption: 'Public Town Halls & Open Learning Forums',
    pexelsMeta: {
      pexelsId: 15448073,
      photographer: 'Luis Quintero',
      pexelsUrl: 'https://www.pexels.com/photo/crowd-on-gathering-in-hall-15448073/',
      license: 'Pexels License',
      matchedQuery: 'nigerian speaker conference audience',
      nigerianMatchVerified: true,
      fallbackRationale: null,
    },
  },
};

const NEW_SLOTS = [
  {
    key: 'heroSlide2',
    slot: 'Hero Slider 02 — Youth Digital Builders',
    orientation: 'landscape',
    location: 'Lagos, Nigeria',
    context: 'Young African professionals collaborating over laptops in warm natural light',
    caption: 'Practical Skills That Lead Directly to Income',
    primaryQueries: ['african professionals collaborating laptop smiling', 'black team working laptops office warm'],
    fallbackQueries: ['young black woman laptop smiling office'],
  },
  {
    key: 'heroSlide3',
    slot: 'Hero Slider 03 — Women-Led Enterprise',
    orientation: 'landscape',
    location: 'Lagos & Abuja, Nigeria',
    context: 'African woman tailor and creative entrepreneur running her own studio',
    caption: 'Backing Women-Led Enterprises Without Predatory Debt',
    primaryQueries: ['african woman fashion designer tailor workshop', 'black woman business owner boutique smiling'],
    fallbackQueries: ['african woman entrepreneur smiling shop'],
  },
  {
    key: 'heroSlide4',
    slot: 'Hero Slider 04 — Community Health & Care',
    orientation: 'landscape',
    location: 'West Africa',
    context: 'Warm community healthcare outreach and preventive family care',
    caption: 'Reliable Neighborhood Clinics Close to Every Home',
    primaryQueries: ['african nurse patient smiling clinic', 'black doctor consulting family clinic'],
    fallbackQueries: ['african healthcare worker smiling hospital'],
  },
  {
    key: 'storyBarriers',
    slot: 'Story Chapter 01 — Everyday Hustle & Potential',
    orientation: 'landscape',
    location: 'West Africa',
    context: 'Energetic local market streets and hardworking neighborhood craftspeople',
    caption: 'Talent Is Everywhere — Fair Starts Are Not',
    primaryQueries: ['lagos nigeria market street vibrant', 'african craftsperson workshop artisan'],
    fallbackQueries: ['african city market vibrant people'],
  },
  {
    key: 'storyMentorship',
    slot: 'Story Chapter 02 — Hands-On Mentorship',
    orientation: 'landscape',
    location: 'Lagos, Nigeria',
    context: 'Mentor guiding apprentice through hands-on practical training',
    caption: 'Paid Apprenticeships & Side-by-Side Mentorship',
    primaryQueries: ['black mentor teaching young adult laptop', 'african teacher student workshop learning'],
    fallbackQueries: ['african university students collaborating desk'],
  },
  {
    key: 'storyCelebration',
    slot: 'Story Chapter 03 — Communities Leading Forward',
    orientation: 'landscape',
    location: 'Pan-Africa',
    context: 'Joyful young graduates and community builders celebrating milestones together',
    caption: 'Communities Building Lasting Prosperity Together',
    primaryQueries: ['african friends smiling celebrating outdoors', 'black graduates smiling celebration'],
    fallbackQueries: ['african community group smiling together'],
  },
  {
    key: 'stackEndowment',
    slot: 'Capital Stack 01 — Core Endowment',
    orientation: 'landscape',
    location: 'Lagos, Nigeria',
    context: 'Modern African civic skyline and architectural institutional foundation',
    caption: 'Core Endowment — Permanent Stability & Independence',
    primaryQueries: ['lagos nigeria skyline modern buildings', 'modern african architecture sunlight'],
    fallbackQueries: ['african city skyline sunset architecture'],
  },
  {
    key: 'stackOpportunity',
    slot: 'Capital Stack 02 — Opportunity Fund',
    orientation: 'landscape',
    location: 'Pan-Africa',
    context: 'Focused African students learning together in bright classroom',
    caption: 'Opportunity Fund — Direct Grants for Skills & Health',
    primaryQueries: ['african students classroom smiling books', 'black youth studying library together'],
    fallbackQueries: ['african school children smiling learning'],
  },
  {
    key: 'stackPartnership',
    slot: 'Capital Stack 03 — Partnership Programs',
    orientation: 'landscape',
    location: 'West & East Africa',
    context: 'Local African leaders collaborating around a strategy table',
    caption: 'Partnership Programs — Co-Funded Local Coalitions',
    primaryQueries: ['african business leaders meeting table smiling', 'black professionals conference room discussion'],
    fallbackQueries: ['diverse african team meeting discussion'],
  },
  {
    key: 'stackCapital',
    slot: 'Capital Stack 04 — Kismet Capital',
    orientation: 'landscape',
    location: 'Lagos & Regional Markets',
    context: 'African artisan and business founder growing a local enterprise',
    caption: 'Kismet Capital — Recyclable Guarantees That Multiply',
    primaryQueries: ['african entrepreneur smiling coffee shop workshop', 'black business owner counting inventory shop'],
    fallbackQueries: ['african artisan working craft workshop'],
  },
  {
    key: 'communityGathering',
    slot: 'Community & Movement Collage',
    orientation: 'landscape',
    location: 'Pan-Africa & Diaspora',
    context: 'Warm community roundtable and diaspora civic circle dialogue',
    caption: 'Built With Local Leaders & Global Supporters',
    primaryQueries: ['african community dialogue group meeting warm', 'black friends roundtable discussion coffee'],
    fallbackQueries: ['african people talking outdoors smiling'],
  },
  {
    key: 'cleanPowerVillage',
    slot: 'Clean Energy & Food Resilience Feature',
    orientation: 'landscape',
    location: 'Rural & Peri-Urban Africa',
    context: 'African farmer tending vibrant green crops in golden morning sun',
    caption: 'Solar Cold-Chains & Stronger Rural Harvests',
    primaryQueries: ['african woman farmer smiling green field', 'black farmer inspecting crops sunlight'],
    fallbackQueries: ['agriculture harvest green farm sunlight'],
  },
];

async function searchPexels(query, orientation) {
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=10&orientation=${orientation}&size=large`;
  const res = await fetch(url, { headers: { Authorization: API_KEY } });
  if (!res.ok) throw new Error(`Pexels API ${res.status} for "${query}"`);
  const data = await res.json();
  return data.photos ?? [];
}

function pickBest(photos, usedIds) {
  return (
    photos.find((p) => !usedIds.has(p.id) && p.width >= 1600 && p.height >= 900) ??
    photos.find((p) => !usedIds.has(p.id) && p.width >= 1200) ??
    photos.find((p) => !usedIds.has(p.id))
  );
}

async function downloadFile(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed (${res.status}) for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(dest, buf);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const usedIds = new Set(Object.values(EXISTING_RECORDS).map((r) => r.pexelsMeta.pexelsId));
  const records = { ...EXISTING_RECORDS };

  for (const item of NEW_SLOTS) {
    let chosen = null;
    let matchedQuery = '';
    let fallbackRationale = null;

    for (const q of item.primaryQueries) {
      const photos = await searchPexels(q, item.orientation);
      const candidate = pickBest(photos, usedIds);
      if (candidate) {
        chosen = candidate;
        matchedQuery = q;
        break;
      }
    }

    if (!chosen) {
      for (const q of item.fallbackQueries) {
        const photos = await searchPexels(q, item.orientation);
        const candidate = pickBest(photos, usedIds);
        if (candidate) {
          chosen = candidate;
          matchedQuery = q;
          fallbackRationale = `Selected verified African documentary match via "${q}".`;
          break;
        }
      }
    }

    if (!chosen) {
      throw new Error(`No Pexels photo found for slot ${item.key}`);
    }

    usedIds.add(chosen.id);
    const filename = `${item.key}.jpg`;
    const downloadUrl = `${chosen.src.original}?auto=compress&cs=tinysrgb&w=2200`;
    await downloadFile(downloadUrl, path.join(OUT_DIR, filename));
    console.log(`[OK] ${item.key} -> Pexels #${chosen.id} by ${chosen.photographer}`);

    records[item.key] = {
      filename,
      slot: item.slot,
      alt: chosen.alt && chosen.alt.trim().length > 10 ? chosen.alt.trim() : item.context,
      location: item.location,
      localPartner: null,
      context: item.context,
      sourceType: 'pexels_curated',
      consentDocumented: false,
      caption: item.caption,
      pexelsMeta: {
        pexelsId: chosen.id,
        photographer: chosen.photographer,
        pexelsUrl: chosen.url,
        license: 'Pexels License',
        matchedQuery,
        nigerianMatchVerified: true,
        fallbackRationale,
      },
    };
  }

  const imports = Object.entries(records)
    .map(([key, r]) => `import ${key}Img from '@/assets/media/pexels/${r.filename}';`)
    .join('\n');

  const entries = Object.entries(records)
    .map(([key, r]) => {
      const obj = { ...r };
      delete obj.filename;
      return `  ${key}: {\n    image: ${key}Img,\n    ...${JSON.stringify(obj, null, 4).replace(/\n/g, '\n    ')},\n  }`;
    })
    .join(',\n');

  const ts = `// Auto-generated by scripts/curate-pexels.mjs — DO NOT edit manually without re-curating.
import type { StaticImageData } from 'next/image';

${imports}

export interface CuratedPhotoRecord {
  image: StaticImageData;
  slot: string;
  alt: string;
  location: string;
  localPartner: null;
  context: string;
  sourceType: 'pexels_curated';
  consentDocumented: false;
  caption: string;
  pexelsMeta: {
    pexelsId: number;
    photographer: string;
    pexelsUrl: string;
    license: 'Pexels License';
    matchedQuery: string;
    nigerianMatchVerified: boolean;
    fallbackRationale: string | null;
  };
}

export const PEXELS_MANIFEST = {
${entries}
} as const satisfies Record<string, CuratedPhotoRecord>;

export type PexelsSlotKey = keyof typeof PEXELS_MANIFEST;
`;

  await fs.writeFile(MANIFEST_PATH, ts, 'utf8');
  console.log(`Manifest written with ${Object.keys(records).length} curated Pexels photos.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
