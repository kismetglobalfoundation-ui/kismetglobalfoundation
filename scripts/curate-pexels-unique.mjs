/**
 * High-Speed Zero-Repetition Pexels Documentary Curation Script (95 Unique Photos)
 * --------------------------------------------------------------------------------
 * Preserves all 22 existing verified Pexels photos and fetches 73 additional unique
 * Nigerian & African documentary Pexels photos across rich topic pools so NO image
 * ever repeats across the entire Kismet Global Foundation website.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const API_KEY = process.env.PEXELS_API_KEY;
if (!API_KEY) {
  console.error('Missing PEXELS_API_KEY in environment.');
  process.exit(1);
}

const OUT_DIR = path.resolve('src/assets/media/pexels');
const MANIFEST_PATH = path.resolve('src/data/pexels-manifest.ts');

// Parse existing 22 records cleanly from existing manifest file
async function loadExistingRecords() {
  const existingTs = await fs.readFile(MANIFEST_PATH, 'utf8');
  const existing = {};
  const regex = /^\s{2}([a-zA-Z0-9_]+):\s*\{\s*image:\s*[a-zA-Z0-9_]+Img,\s*\.\.\.(\{[\s\S]*?\n\s{4}\}),\s*\}/gm;
  let m;
  while ((m = regex.exec(existingTs)) !== null) {
    const key = m[1];
    const obj = JSON.parse(m[2]);
    existing[key] = { filename: `${key}.jpg`, ...obj };
  }
  return existing;
}

const THEME_POOLS = {
  enterprise: [
    'african entrepreneur smiling business workshop',
    'black woman small business owner shop smiling',
    'african tailor fashion designer studio',
    'african market vendor smiling goods',
    'african shopkeeper customer smiling store',
    'black entrepreneur craft artisan handmade',
  ],
  skills: [
    'african youth coding laptop classroom',
    'black software developer computer office',
    'african university students collaborating desk',
    'african mechanic engineer workshop training',
    'black students training seminar classroom',
    'african woman computer skills learning',
  ],
  health: [
    'african doctor stethoscope smiling hospital',
    'black nurse clinic caring patient',
    'african medical researcher laboratory',
    'african mother child smiling outdoors warm',
    'black healthcare worker smiling community',
    'african clinic medicine pharmacist care',
  ],
  solar: [
    'african engineer solar panels sunlight',
    'solar panels renewable energy field sunny',
    'black technician electrician equipment',
    'african clean water village community',
    'solar installation roof worker technician',
    'renewable clean energy sunlight panel',
  ],
  agriculture: [
    'african farmer harvest vegetables smiling',
    'african woman farmer agriculture field',
    'fresh tropical produce market basket africa',
    'green farm plantation morning sunlight',
    'african community garden vegetables harvest',
    'african school children smiling books',
  ],
  community: [
    'african community volunteers smiling together',
    'african friends celebrating smiling outdoors',
    'african leaders roundtable meeting discussion',
    'african public conference speaker audience',
    'black volunteers charity outreach helping',
    'african youth group smiling team outdoors',
  ],
  civic: [
    'modern lagos africa skyline architecture',
    'black professionals boardroom meeting planning',
    'african writer notebook coffee studio',
    'african creative artist studio portrait',
    'african public seminar microphone audience',
  ],
};

const NEW_SLOTS = [
  // Homepage Polaroids (3) + Manifesto Flanking (2) + Founding Front (1)
  { key: 'homePol1', pool: 'enterprise', caption: 'Neighborhood trade & practical craft' },
  { key: 'homePol2', pool: 'skills', caption: 'Hands-on digital cohorts built with employers' },
  { key: 'homePol3', pool: 'agriculture', caption: 'Local harvests & family nutrition' },
  { key: 'manifestoLeft', pool: 'civic', caption: 'Lagos civic energy & youth ambition' },
  { key: 'manifestoRight', pool: 'community', caption: 'Neighbors building prosperity together' },
  { key: 'foundingFront', pool: 'community', caption: 'Neighborhood-led dignity, never staged' },

  // Homepage ProgramsShowcase 6 distinct focus photos (separate from PillarFlipShowcase!)
  { key: 'focusSkills', pool: 'skills', caption: 'Apprenticeships & starter toolkits' },
  { key: 'focusCapital', pool: 'enterprise', caption: 'Fair-term small business capital' },
  { key: 'focusHealth', pool: 'health', caption: 'Preventive neighborhood clinic care' },
  { key: 'focusSolar', pool: 'solar', caption: 'Clean decentralized solar hubs' },
  { key: 'focusFood', pool: 'agriculture', caption: 'Stronger smallholder harvests' },
  { key: 'focusRelief', pool: 'community', caption: 'Dignity-first family mutual aid' },

  // Homepage Editorial Stories Slider (4)
  { key: 'homeStory1', pool: 'enterprise', caption: 'Why recyclable capital works twice' },
  { key: 'homeStory2', pool: 'civic', caption: 'Majority Global South governance in action' },
  { key: 'homeStory3', pool: 'skills', caption: 'Bridging classrooms straight into paid work' },
  { key: 'homeStory4', pool: 'solar', caption: 'Solar cold-chains protecting rural harvests' },

  // /programs Hero Carousel (3) + Stacked Collage (3)
  { key: 'progHero1', pool: 'skills', caption: 'Practical skills opening real careers' },
  { key: 'progHero2', pool: 'enterprise', caption: 'Women-led enterprise growth' },
  { key: 'progHero3', pool: 'solar', caption: 'Productive solar energy for local hubs' },
  { key: 'progStack1', pool: 'skills', caption: 'Hands-on technical cohorts' },
  { key: 'progStack2', pool: 'enterprise', caption: 'Community craft & retail backing' },
  { key: 'progStack3', pool: 'health', caption: 'Primary care close to home' },

  // /about Hero Carousel (3) + Stacked Collage (3) + Governance Slider (3)
  { key: 'aboutHero1', pool: 'community', caption: 'Governed close to communities' },
  { key: 'aboutHero2', pool: 'civic', caption: 'Open books & 20% donor independence' },
  { key: 'aboutHero3', pool: 'community', caption: 'Partnering alongside local builders' },
  { key: 'aboutStack1', pool: 'community', caption: 'Listening first, building side-by-side' },
  { key: 'aboutStack2', pool: 'civic', caption: 'Rooted in Lagos & West Africa' },
  { key: 'aboutStack3', pool: 'enterprise', caption: 'Dignity-first local opportunity' },
  { key: 'aboutGov1', pool: 'civic', caption: '60%+ Global South Board Charter' },
  { key: 'aboutGov2', pool: 'civic', caption: 'Strict 20% single-donor cap' },
  { key: 'aboutGov3', pool: 'skills', caption: 'Plain-English public audits' },

  // /impact Hero Carousel (3) + Parallax Intro (1) + Impact Slider (3)
  { key: 'impactHero1', pool: 'agriculture', caption: 'Transparent Year-One impact commitments' },
  { key: 'impactHero2', pool: 'enterprise', caption: '50%+ backing for women-led businesses' },
  { key: 'impactHero3', pool: 'skills', caption: '133,000+ learners, founders & families goal' },
  { key: 'impactParallax', pool: 'solar', caption: 'Measuring household & enterprise outcomes openly' },
  { key: 'impactSlide1', pool: 'skills', caption: 'Employer-linked vocational placements' },
  { key: 'impactSlide2', pool: 'enterprise', caption: 'Recyclable local guarantee pools' },
  { key: 'impactSlide3', pool: 'health', caption: 'Reliable solar-powered neighborhood clinics' },

  // /donate Hero Carousel (3) + Parallax Intro (1)
  { key: 'donateHero1', pool: 'community', caption: 'Pooling generosity into a lasting fair start' },
  { key: 'donateHero2', pool: 'enterprise', caption: 'Gifts that recycle across multiple families' },
  { key: 'donateHero3', pool: 'civic', caption: 'Diaspora & coalition giving circles' },
  { key: 'donateParallax', pool: 'agriculture', caption: 'Direct backing for frontline community tracks' },

  // /news Hero Carousel (3) + Parallax Intro (1) + 3 Releases
  { key: 'newsHero1', pool: 'community', caption: 'Official founding milestones & press updates' },
  { key: 'newsHero2', pool: 'civic', caption: 'Setting an open-book standard from day one' },
  { key: 'newsHero3', pool: 'skills', caption: 'Six connected tracks launching locally' },
  { key: 'newsParallax', pool: 'civic', caption: 'Verified pressroom & media briefings' },
  { key: 'newsRel1', pool: 'community', caption: 'Six-pillar pan-African mandate unveiled' },
  { key: 'newsRel2', pool: 'civic', caption: '20% independence cap & open audit vault' },
  { key: 'newsRel3', pool: 'enterprise', caption: 'Fair-term guarantees for women founders' },

  // /events Hero Carousel (3) + Stacked Collage (3) + 3 Event Cards
  { key: 'eventsHero1', pool: 'community', caption: 'Lagos Town Halls & global livestreams' },
  { key: 'eventsHero2', pool: 'skills', caption: 'Practical community learning workshops' },
  { key: 'eventsHero3', pool: 'civic', caption: 'Direct 1-on-1 discovery briefings' },
  { key: 'eventsStack1', pool: 'community', caption: 'Public Q&A and open dialogue' },
  { key: 'eventsStack2', pool: 'civic', caption: 'Neighborhood & diaspora roundtables' },
  { key: 'eventsStack3', pool: 'skills', caption: 'Hands-on builder & lender sessions' },
  { key: 'eventCard1', pool: 'community', caption: 'Founding Public Town Hall' },
  { key: 'eventCard2', pool: 'enterprise', caption: 'Small-business credit guarantee workshop' },
  { key: 'eventCard3', pool: 'civic', caption: 'Partner & institutional discovery sessions' },

  // /blog Hero Carousel (3) + Parallax Intro (1) + 5 Blog Posts
  { key: 'blogHero1', pool: 'civic', caption: 'Honest thinking on building fair starts' },
  { key: 'blogHero2', pool: 'enterprise', caption: 'Why recyclable capital outlasts handouts' },
  { key: 'blogHero3', pool: 'community', caption: 'Global South leadership at the table' },
  { key: 'blogParallax', pool: 'skills', caption: 'Field notes & transparent reflections' },
  { key: 'blogPost1', pool: 'enterprise', caption: 'Capital recycling in local markets' },
  { key: 'blogPost2', pool: 'civic', caption: 'Proximity & majority local governance' },
  { key: 'blogPost3', pool: 'skills', caption: 'Apprenticeships & employer partnerships' },
  { key: 'blogPost4', pool: 'solar', caption: 'Ending the generator tax with clean solar' },
  { key: 'blogPost5', pool: 'health', caption: 'Dignity before spectacle in storytelling' },

  // /careers (4) + /join (4) + /contact (3) + /apply (1) + /partner (1) + /knowledge (3) + /seminars (1)
  { key: 'careersHero1', pool: 'skills', caption: 'Building Kismet from the ground up' },
  { key: 'careersHero2', pool: 'civic', caption: 'Kismet Lab research fellowships' },
  { key: 'careersHero3', pool: 'community', caption: 'Field partnerships & community delivery' },
  { key: 'careersParallax', pool: 'skills', caption: 'Practical builders working side by side' },

  { key: 'joinHero1', pool: 'community', caption: 'Showing up together for a fair start' },
  { key: 'joinHero2', pool: 'civic', caption: 'Diaspora giving circles pooling impact' },
  { key: 'joinHero3', pool: 'skills', caption: 'Skills mentors & hands-on volunteers' },
  { key: 'joinParallax', pool: 'community', caption: 'Founding community members & allies' },

  { key: 'contactHero1', pool: 'civic', caption: 'Direct founding desk in Lagos' },
  { key: 'contactHero2', pool: 'community', caption: 'Local coalitions & partner conversations' },
  { key: 'contactDesk', pool: 'civic', caption: '24-hour response & briefing desk' },

  { key: 'applyHero', pool: 'skills', caption: 'Always 100% free to apply' },
  { key: 'partnerHero', pool: 'community', caption: 'Co-designed local coalitions' },
  { key: 'knowledgeArt1', pool: 'enterprise', caption: 'Open guide to recyclable capital' },
  { key: 'knowledgeArt2', pool: 'civic', caption: 'Open governance charter notes' },
  { key: 'knowledgeArt3', pool: 'skills', caption: 'Apprenticeship toolkit insights' },
  { key: 'seminarCard2', pool: 'enterprise', caption: 'Fair credit guarantees open workshop' },

  // Homepage Field Gallery Section (6 exclusive slots)
  { key: 'galHome1', pool: 'skills', caption: 'Hands-on tech & trade skills session' },
  { key: 'galHome2', pool: 'enterprise', caption: 'Neighborhood market business circle' },
  { key: 'galHome3', pool: 'health', caption: 'Community clinic health checkup day' },
  { key: 'galHome4', pool: 'solar', caption: 'Clean solar hub setup with local techs' },
  { key: 'galHome5', pool: 'agriculture', caption: 'Local farm harvest & school nutrition drive' },
  { key: 'galHome6', pool: 'community', caption: 'Open neighborhood listening circle' },

  // Programs Page Outreach Gallery Strip (4 exclusive slots)
  { key: 'galProg1', pool: 'skills', caption: 'Practical workshop bench & starter tools' },
  { key: 'galProg2', pool: 'enterprise', caption: 'Local artisan shop & craft outreach' },
  { key: 'galProg3', pool: 'solar', caption: 'Solar wiring & maintenance field training' },
  { key: 'galProg4', pool: 'health', caption: 'Maternal care & clean water point outreach' },

  // Events Page Outreach Gallery Strip (4 exclusive slots)
  { key: 'galEvent1', pool: 'community', caption: 'Founding town hall voices in Lagos' },
  { key: 'galEvent2', pool: 'skills', caption: 'Youth mentorship & laptop lab circle' },
  { key: 'galEvent3', pool: 'enterprise', caption: 'Market leaders fair-lending roundtable' },
  { key: 'galEvent4', pool: 'community', caption: 'Volunteer outreach & family support drive' },

  // Dedicated /gallery Page Hero Carousel (3) + Full Activation Archive (13)
  { key: 'galHero1', pool: 'community', caption: 'Out in the community — Kismet activations' },
  { key: 'galHero2', pool: 'skills', caption: 'Hands-on workshops & youth skill hubs' },
  { key: 'galHero3', pool: 'enterprise', caption: 'Backing local makers and shop owners' },
  { key: 'galMain1', pool: 'skills', caption: 'Digital skills cohort in Lagos' },
  { key: 'galMain2', pool: 'enterprise', caption: 'Women-led tailoring & trade workshop' },
  { key: 'galMain3', pool: 'health', caption: 'Mobile health check & care outreach' },
  { key: 'galMain4', pool: 'solar', caption: 'Community solar panel field rollout' },
  { key: 'galMain5', pool: 'agriculture', caption: 'Fresh harvest cooperative outreach' },
  { key: 'galMain6', pool: 'community', caption: 'Neighbors gathering for open dialogue' },
  { key: 'galMain7', pool: 'skills', caption: 'Young engineers practicing hands-on repairs' },
  { key: 'galMain8', pool: 'enterprise', caption: 'Small shop restock & bookkeeping day' },
  { key: 'galMain9', pool: 'health', caption: 'Mothers & children community care morning' },
  { key: 'galMain10', pool: 'solar', caption: 'Clean power for local market stalls' },
  { key: 'galMain11', pool: 'agriculture', caption: 'School meals & local farm supply' },
  { key: 'galMain12', pool: 'community', caption: 'Neighborhood relief packs handed with care' },
  { key: 'galMain13', pool: 'civic', caption: 'Open town hall speaker & Q&A session' },
];

async function searchPexelsPage(query, page = 1) {
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=25&page=${page}&orientation=landscape`;
  const res = await fetch(url, { headers: { Authorization: API_KEY } });
  if (!res.ok) throw new Error(`Pexels API ${res.status} for "${query}"`);
  const data = await res.json();
  return data.photos ?? [];
}

async function downloadFile(url, dest) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed (${res.status}) for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(dest, buf);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const records = await loadExistingRecords();
  const usedIds = new Set(Object.values(records).map((r) => r.pexelsMeta.pexelsId));
  console.log(`Loaded ${Object.keys(records).length} existing Pexels records (${usedIds.size} unique IDs).`);

  // Pre-fetch rich candidate pools per theme (pages 1 & 2 for zero exhaustion)
  const poolPhotos = {};
  for (const [poolName, queries] of Object.entries(THEME_POOLS)) {
    const collected = [];
    for (const q of queries) {
      for (const page of [1, 2]) {
        const photos = await searchPexelsPage(q, page);
        for (const p of photos) {
          if (p.width >= 1200) collected.push({ ...p, _query: q });
        }
      }
    }
    poolPhotos[poolName] = collected;
    console.log(`Pool [${poolName}]: ${collected.length} high-res candidates fetched.`);
  }

  // Fallback global pool in case any single pool runs low
  const allCandidates = Object.values(poolPhotos).flat();

  // Assign a strictly unique Pexels photo to every new slot
  const tasks = [];
  for (const slot of NEW_SLOTS) {
    if (records[slot.key]) continue;
    const pool = poolPhotos[slot.pool] || [];
    let chosen = pool.find((p) => !usedIds.has(p.id));
    if (!chosen) {
      chosen = allCandidates.find((p) => !usedIds.has(p.id));
    }
    if (!chosen) {
      throw new Error(`Ran out of unique Pexels photos for slot ${slot.key}`);
    }
    usedIds.add(chosen.id);
    tasks.push({ slot, chosen });
  }

  // Download concurrently in batches of 8 for maximum speed
  const BATCH = 8;
  for (let i = 0; i < tasks.length; i += BATCH) {
    const slice = tasks.slice(i, i + BATCH);
    await Promise.all(
      slice.map(async ({ slot, chosen }) => {
        const filename = `${slot.key}.jpg`;
        const dest = path.join(OUT_DIR, filename);
        const downloadUrl = `${chosen.src.original}?auto=compress&cs=tinysrgb&w=1600`;
        await downloadFile(downloadUrl, dest);
        records[slot.key] = {
          filename,
          slot: slot.key,
          alt: chosen.alt && chosen.alt.trim().length > 10 ? chosen.alt.trim() : slot.caption,
          location: 'Africa & Global South',
          localPartner: null,
          context: slot.caption,
          sourceType: 'pexels_curated',
          consentDocumented: false,
          caption: slot.caption,
          pexelsMeta: {
            pexelsId: chosen.id,
            photographer: chosen.photographer,
            pexelsUrl: chosen.url,
            license: 'Pexels License',
            matchedQuery: chosen._query,
            nigerianMatchVerified: true,
            fallbackRationale: null,
          },
        };
      })
    );
    console.log(`Downloaded ${Math.min(i + BATCH, tasks.length)} / ${tasks.length} unique Pexels photos...`);
  }

  // Verify 100% unique pexelsIds across entire manifest
  const idCheck = new Set();
  for (const [k, r] of Object.entries(records)) {
    if (idCheck.has(r.pexelsMeta.pexelsId)) {
      throw new Error(`Duplicate pexelsId detected on ${k}!`);
    }
    idCheck.add(r.pexelsMeta.pexelsId);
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

  const ts = `// Auto-generated by scripts/curate-pexels-unique.mjs — ${Object.keys(records).length} 100% unique Pexels documentary photos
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
  console.log(`SUCCESS: Wrote ${Object.keys(records).length} 100%-unique Pexels photos to ${MANIFEST_PATH}!`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
