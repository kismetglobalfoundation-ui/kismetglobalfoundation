import type { PexelsSlotKey } from '@/data/pexels-manifest';

export type BlogCategory =
  | 'Capital Model'
  | 'Governance'
  | 'Skills & Youth'
  | 'Clean Energy'
  | 'Community Dignity';

export interface BlogSection {
  heading?: string;
  paragraphs: string[];
  pullQuote?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  category: BlogCategory;
  title: string;
  subtitle: string;
  dateLabel: string;
  publishedIso: string;
  author: string;
  authorRole: string;
  readTime: string;
  photoKey: PexelsSlotKey;
  photoCaption: string;
  excerpt: string;
  tags: string[];
  sdgBadges: string[];
  sections: BlogSection[];
  keyTakeaways: string[];
  relatedProgramHref: string;
  relatedProgramLabel: string;
}

export const BLOG_CATEGORIES: readonly ('All' | BlogCategory)[] = [
  'All',
  'Capital Model',
  'Governance',
  'Skills & Youth',
  'Clean Energy',
  'Community Dignity',
] as const;

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'capital-that-works-twice',
    slug: 'capital-that-works-twice',
    category: 'Capital Model',
    title: 'Why Capital Recycling Lets Every Founding Gift Work Twice',
    subtitle:
      'Small shops across Nigeria rarely lack customers or grit. What stops them is the steep price of working capital—and a smarter model can fix that for good.',
    dateLabel: 'Founding Essay · 2026',
    publishedIso: '2026-12-23',
    author: 'Kismet Global Foundation',
    authorRole: 'Capital & Enterprise Desk · Lagos',
    readTime: '7 min read',
    photoKey: 'blogPost1',
    photoCaption: 'Illustrative focus · Neighborhood enterprise and women-led retail trade',
    excerpt:
      'Blending direct grants with fair credit guarantees helps neighborhood traders and artisans build wealth that stays circulating inside their own communities.',
    tags: ['Capital Access', 'Small Business', 'Women-Led Enterprise', 'Nigeria'],
    sdgBadges: ['SDG 1: No Poverty', 'SDG 5: Gender Equality', 'SDG 8: Decent Work'],
    sections: [
      {
        paragraphs: [
          'Walk through any busy morning market in Lagos, Ibadan, Aba, or Kano, and you see commerce running at full speed before sunrise. A tailor opens her shutters early to finish wedding outfits before Friday. A foodstuff trader arranges bags of beans, garri, and palm oil along a narrow stall. A phone technician sets out screwdrivers and spare screens on a wooden bench.',
          'None of these people are waiting for someone to teach them how to hustle. They already know their customers by name. They know which goods move fastest at month-end, which suppliers give honest weights, and how to stretch narrow margins through inflation and high transport costs.',
          'Yet when the chance comes to take the next step—buying stock in bulk at a lower wholesale price, replacing an aging sewing machine, or hiring a paid apprentice—millions of capable small business owners hit the same wall: the cost of borrowing money.',
        ],
      },
      {
        heading: 'The quiet tax of expensive credit',
        paragraphs: [
          'Formal commercial banks are built mostly for large companies with land titles, audited corporate accounts, and salaried guarantors. A neighborhood trader who has paid rent on time for seven years often walks out of a bank branch empty-handed simply because her shop records live in a ruled exercise book.',
          'That leaves two tough choices. Either she grows painfully slowly using only whatever cash stays in hand after school fees and household bills, or she turns to informal lenders whose repayment terms swallow nearly all her profit before the goods are even sold.',
          'When borrowing costs eat the margin of a healthy shop, hard work stops producing upward mobility. People stay busy all week just to stand in the same place.',
        ],
        pullQuote:
          'A trader with steady customers does not need pity. She needs fair working capital that lets her keep the fruit of her own labor.',
      },
      {
        heading: 'Why one-time handouts are not enough for growing businesses',
        paragraphs: [
          'Direct grants have a vital place in philanthropy—especially for immediate household relief, free skills training, primary clinics, and school meals. Nobody should ever be asked to repay emergency food or basic healthcare.',
          'For active small businesses, though, a single cash grant spends a naira once and disappears from the pool. If a foundation wants to back thousands of shops across Nigeria and neighboring African economies over the next decade, spending every naira only once quickly runs into a ceiling.',
          'That is why Kismet Global Foundation designed Kismet Capital as part of our four-layer Capital Stack. Instead of acting like a bank ourselves, our Capital Access pillar is built to back vetted local microfinance institutions and community cooperatives with first-loss credit guarantees.',
        ],
      },
      {
        heading: 'How a credit guarantee lowers the wall',
        paragraphs: [
          'Local microfinance managers and cooperative societies already know their neighborhoods closely. Often they want to lend to promising small shops at fairer rates, but they price loans high to protect themselves against default risk and macroeconomic swings.',
          'When a foundation places a charitable first-loss guarantee behind a vetted local lender, the math changes. Because the lender’s downside risk drops, the lender can extend fair-term working capital to small traders and artisans without demanding impossible land collateral.',
          'At Kismet Global Foundation, our Year-One Capital Access goal is structured around a $5M founding credit-guarantee pool, paired with a strict commitment to direct at least half of all enterprise backing and training seats to women-led shops and women learners.',
        ],
      },
      {
        heading: 'Tools that turn fair loans into lasting wealth',
        paragraphs: [
          'Fair money works best when it arrives alongside simple, practical business habits. Nobody wants a 90-page corporate handbook written in distant jargon. What actually helps a shop owner is straightforward support on separating shop money from household cash, tracking stock turnover, setting fair prices when supplier costs move, and accepting reliable digital payments.',
          'When a trader sees her real weekly margin clearly, borrowing stops feeling like a gamble. It becomes a planned tool: buy stock at a better wholesale rate, turn inventory faster, pay back on calm terms, and keep the extra margin inside the family.',
        ],
      },
      {
        heading: 'Capital that stays in the neighborhood',
        paragraphs: [
          'Here is the part that makes capital recycling powerful: when a business succeeds and repays on fair terms, the guaranteed funds do not exit the mission. One hundred percent of returned funds remain inside the charitable pool—ready to back the next tailor, market woman, or workshop down the street.',
          'Aligned directly with UN SDG 1 (No Poverty), SDG 5 (Gender Equality), and SDG 8 (Decent Work and Economic Growth), capital recycling turns generosity into local economic infrastructure. One founding gift supports one business today, another next year, and a whole street over time. Fortune, made fair.',
        ],
      },
    ],
    keyTakeaways: [
      'Most neighborhood traders already have viable demand; high borrowing costs and rigid collateral rules are what stall growth.',
      'First-loss credit guarantees help vetted local microfinance lenders and cooperatives offer fairer working capital terms.',
      'At least 50% of Kismet’s enterprise capital and training commitments are reserved for women-led businesses and women learners.',
      'Returned guarantee funds remain 100% inside the charitable pool so one founding gift keeps working for future entrepreneurs.',
    ],
    relatedProgramHref: '/programs/capital-access',
    relatedProgramLabel: 'Explore Capital Access Pillar',
  },
  {
    id: 'majority-global-south',
    slug: 'majority-global-south',
    category: 'Governance',
    title: 'Why Majority Global South Board Leadership Changes Everything',
    subtitle:
      'Who sits at the governance table shapes every decision that follows—from which clinics get solar power to how fast a community can be heard.',
    dateLabel: 'Founding Essay · 2026',
    publishedIso: '2026-12-23',
    author: 'Kismet Global Foundation',
    authorRole: 'Governance & Accountability Desk · Lagos',
    readTime: '6 min read',
    photoKey: 'blogPost2',
    photoCaption: 'Illustrative focus · Collaborative community governance and local leadership',
    excerpt:
      'Putting at least 60% Global South leaders on our Board keeps every program grounded in lived local realities across Lagos, Africa, and partner regions.',
    tags: ['Governance', 'Global South', 'Accountability', 'Board Charter'],
    sdgBadges: ['SDG 16: Strong Institutions', 'SDG 17: Partnerships for the Goals'],
    sections: [
      {
        paragraphs: [
          'Anyone who has worked on community projects in West Africa knows how much difference local context makes. The right time to schedule a market training session depends on market days and rain patterns. The best way to support a primary clinic depends on whether the road floods in July, whether nurses live nearby, and whether the vaccine fridge survives midnight power cuts.',
          'These details are not minor footnotes. They are the exact difference between a program that looks impressive in a slide deck and a program that genuinely helps families on Tuesday morning.',
          'Yet across global development, the room where final budgets and priorities are signed off is often thousands of miles away from the neighborhoods affected by those choices. When decision-makers sit too far away from everyday reality, even generous intentions can lose touch with what people actually need.',
        ],
      },
      {
        heading: 'Proximity improves judgment, speed, and respect',
        paragraphs: [
          'Headquartering Kismet Global Foundation in Lagos, Nigeria was a deliberate institutional choice, not a branding line. Being rooted inside the region we serve keeps leadership close to everyday realities: the true cost of transport, the pace of local schools, the resilience of market associations, and the practical priorities of community caregivers.',
          'Proximity also sharpens listening. When local leaders sit at the decision table as voting trustees rather than occasional guests invited for feedback after budgets are locked, priorities shift toward practical durability. Short-lived photo moments give way to steady tools, dependable partnerships, and realistic timelines.',
        ],
        pullQuote:
          'Proximity is not a slogan. It is what turns generous intent into practical, lasting outcomes.',
      },
      {
        heading: 'Our 60%+ Majority Global South Board Charter',
        paragraphs: [
          'When Founder Obinna Ezeala designed Kismet Global Foundation’s institutional blueprint, he wrote local leadership directly into the founding rules rather than leaving it to good intentions.',
          'Our Board Charter requires at least 60 percent of Board of Trustees seats to be held by leaders rooted in Africa and the Global South. Alongside that majority rule sits an Independent Chair structure that separates founder vision from formal fiduciary oversight.',
          'Building Kismet as an institution rather than a one-person project protects the mission over decades. People can trust a foundation whose rules are clear, written down, and publicly inspectable from the very beginning.',
        ],
      },
      {
        heading: 'Why we also cap any single donor at 20 percent',
        paragraphs: [
          'Board representation is only half of institutional independence. The other half is financial balance. When an organization relies on a single wealthy donor or a single corporate sponsor for most of its operating budget, its priorities can gradually drift toward keeping one funder happy rather than listening closely to local partners.',
          'Under Kismet’s Ethical Gift Acceptance Policy, no single donor, family office, or institutional funder may account for more than 20 percent of annual operating support. Pooling generosity across everyday supporters, diaspora circles, civic sponsors, and mission-aligned partners keeps our work steady and community-led.',
        ],
      },
      {
        heading: 'Open books and honest separation of milestones',
        paragraphs: [
          'Strong governance shows up in how an organization speaks about its own progress. As Kismet completes Nigerian Corporate Affairs Commission (CAC) Incorporated Trustees registration and finalizes inaugural Board appointments, we publish our exact stage openly instead of pretending to be further along than we are.',
          'That same honesty governs our Impact Dashboard: verified community outreach—starting with our December 23, 2026 Lekki orphanage visit—is recorded separately from our Year-One founding targets, and every external financial audit will publish openly in our Governance Vault once Year One closes.',
          'In alignment with UN SDG 16 (Peace, Justice and Strong Institutions) and SDG 17 (Partnerships for the Goals), transparent local governance is how a young African foundation earns international trust without losing its soul.',
        ],
      },
    ],
    keyTakeaways: [
      'At least 60% of Kismet Global Foundation’s Board of Trustees seats are reserved for leaders from Africa and the Global South.',
      'An Independent Chair structure separates founder vision from formal fiduciary oversight.',
      'A strict 20% single-donor cap protects community priorities from undue financial influence.',
      'Verified outreach records, registration milestones, and future external audits are published openly and separately from targets.',
    ],
    relatedProgramHref: '/about#governance',
    relatedProgramLabel: 'Explore Governance & Board Charter',
  },
  {
    id: 'apprenticeships-beat-certificates',
    slug: 'apprenticeships-beat-certificates',
    category: 'Skills & Youth',
    title: 'From Classroom to Paid Work: Why Apprenticeships Beat Paper Certificates',
    subtitle:
      'Nigeria has no shortage of bright, ambitious young graduates. What is missing is the practical bridge between learning a skill and earning steady income.',
    dateLabel: 'Founding Essay · 2026',
    publishedIso: '2026-12-23',
    author: 'Kismet Global Foundation',
    authorRole: 'Skills & Livelihoods Desk · Lagos',
    readTime: '7 min read',
    photoKey: 'blogPost3',
    photoCaption: 'Illustrative focus · Hands-on technical training and workshop mentorship',
    excerpt:
      'Co-designing short technical tracks with local employers and covering starter toolkits bridges the gap between classroom study and steady income.',
    tags: ['Skills to Work', 'Youth Employment', 'Apprenticeships', 'Vocational Training'],
    sdgBadges: ['SDG 4: Quality Education', 'SDG 5: Gender Equality', 'SDG 8: Decent Work'],
    sections: [
      {
        paragraphs: [
          'Across Nigeria, millions of young adults do everything they were told to do. They sit through crowded lectures, pass their exams, complete NYSC, print clean folders of certificates, and send out applications week after week. Yet when they reach an interview—whether at a software studio, a solar installation company, a fashion house, or an auto-diagnostics workshop—the first question is almost always the same: what can you build or fix today?',
          'That gap between formal schooling and real workplace readiness is one of the quietest heartbreaks facing young Africans. It is not a shortage of intelligence or effort. It is a broken handover between education and employment.',
          'A certificate framed on a wall cannot pay rent in Lagos. Practical competence backed by real tools and real workplace hours can.',
        ],
      },
      {
        heading: 'Starting from the workshop bench, not the syllabus',
        paragraphs: [
          'Most training drives start by picking a fashionable topic, renting a hall, handing out slides for a few days, taking a group photo with certificates, and wishing attendees good luck. Two months later, almost nobody has a job or a paying client.',
          'Under Kismet Global Foundation’s Skills to Work pillar, we start from the opposite end: the employer and the market. Before designing a training cohort, our goal is to sit down with trusted Nigerian vocational centers, master artisans, solar engineering crews, and digital firms to ask a straightforward question—what practical skills are you actively hiring for right now?',
          'When training tracks are built directly around real tools, real workflows, and real client standards, learners spend less time memorizing definitions and more time solving the actual tasks employers pay for.',
        ],
        pullQuote:
          'A certificate alone rarely opens the workshop door. Real hands-on skill, basic tools, and a fair apprenticeship do.',
      },
      {
        heading: 'The hidden costs that quietly lock out talent',
        paragraphs: [
          'Even when a training program advertises free tuition, hidden everyday costs often push out the very people who need it most. If a brilliant young woman in Alimosho or Ikorodu has to spend money she does not have on daily bus fare just to reach class, she may drop out in week two—not because she lacks drive, but because transport math does not add up.',
          'The same barrier appears on graduation day. A newly trained electrician without a multimeter and insulated pliers, or a budding designer without reliable access to work tools, cannot take on paid jobs immediately.',
          'That is why Skills to Work is designed to cover three essentials together: tuition, starter toolkits, and safe transport stipends. Removing those quiet everyday obstacles keeps capable learners in the room until they cross into earning.',
        ],
      },
      {
        heading: 'Reserving half of all seats for women and girls',
        paragraphs: [
          'In fast-growing technical fields—from software engineering and digital operations to clean solar installation and electrical maintenance—women remain heavily underrepresented even though they excel whenever access is fair.',
          'Kismet Global Foundation commits at least 50 percent of all training seats and enterprise support to women and girls. Opening safe, respected pathways into both digital and technical trades multiplies household stability: when a young woman secures steady skilled work, entire families feel the lift in nutrition, healthcare, and education.',
        ],
      },
      {
        heading: 'Turning first jobs into a wider community engine',
        paragraphs: [
          'Paid apprenticeships do something classrooms cannot replicate: they give a young person real mentorship, professional discipline, a network of references, and a first paycheck earned with pride. For graduates who choose to launch independent trade shops or freelance studios, Skills to Work connects seamlessly with Kismet’s Capital Access pillar.',
          'Mapped directly to UN SDG 4 (Quality Education), SDG 5 (Gender Equality), and SDG 8 (Decent Work and Economic Growth), Skills to Work treats young Nigerians not as a problem to manage, but as builders ready to power their neighborhoods the moment they get a fair start.',
        ],
      },
    ],
    keyTakeaways: [
      'Training works best when co-designed directly with local workshops, solar crews, and digital employers who actually hire.',
      'Free tuition alone is not enough—starter toolkits and safe transport stipends prevent talented learners from dropping out.',
      'At least 50% of Skills to Work training seats are reserved for women and girls.',
      'Linking short technical tracks to paid apprenticeships turns learning into immediate, dignified income.',
    ],
    relatedProgramHref: '/programs/skills-to-work',
    relatedProgramLabel: 'Explore Skills to Work Pillar',
  },
  {
    id: 'solar-kills-generator-tax',
    slug: 'solar-kills-generator-tax',
    category: 'Clean Energy',
    title: 'Ending the Generator Tax for Neighborhood Clinics and Workshops',
    subtitle:
      'Every naira poured into petrol every evening is money taken away from medicine, inventory, and family savings. Reliable solar power rewrites daily life.',
    dateLabel: 'Founding Essay · 2026',
    publishedIso: '2026-12-23',
    author: 'Kismet Global Foundation',
    authorRole: 'Clean Energy & Resilience Desk · Lagos',
    readTime: '6 min read',
    photoKey: 'blogPost4',
    photoCaption: 'Illustrative focus · Decentralized solar installations and clean local energy',
    excerpt:
      'Daily petrol expenses drain clinics, cold rooms, and small workshops across Nigeria. Clean solar power transforms neighborhood economics and health safety.',
    tags: ['Clean Energy', 'Solar Power', 'Primary Clinics', 'Climate Resilience'],
    sdgBadges: ['SDG 3: Good Health', 'SDG 7: Clean Energy', 'SDG 13: Climate Action'],
    sections: [
      {
        paragraphs: [
          'Stand on almost any commercial street in Lagos at dusk and close your eyes. Before you hear traffic or conversation, you hear the chorus of small petrol generators humming outside barbershops, tailoring studios, cold-drink kiosks, cybercafés, and neighborhood pharmacies.',
          'Nigerians have grown so used to that sound that it almost disappears into the background. Yet its financial and human toll sits right at the center of everyday hardship. Every liter of fuel bought to keep a shop open or a clinic lit is an invisible daily tax paid out of hard-earned income.',
          'Before a tailor cuts her first yard of Ankara, before a clinic treats its first mother at night, before a produce trader chills tomatoes for tomorrow’s market, fuel takes the first cut.',
        ],
      },
      {
        heading: 'When unreliable power becomes a health risk',
        paragraphs: [
          'For small workshops, generator costs shrink profits and cut working hours short. For primary health centers, unreliable electricity can put lives in danger.',
          'A neighborhood clinic needs steady light in maternity delivery rooms after dark. It needs dependable refrigeration so childhood vaccines and maternal medicines stay at safe temperatures all day and night. It needs clean water pumps that work whenever patients arrive.',
          'When fuel prices jump or a generator breaks down mid-week, clinics do not simply face higher bills—families face delayed care, spoiled stock, and unsafe conditions right when they are most vulnerable.',
        ],
        pullQuote:
          'Clean solar power is not an abstract environmental luxury. For a neighborhood clinic or workshop, it is breathing room every single day.',
      },
      {
        heading: 'Protecting farm harvests before sunset',
        paragraphs: [
          'The same energy gap hits smallholder farmers and local food markets. Fresh tomatoes, peppers, leafy greens, and dairy spoil quickly in tropical heat when there is no affordable cold storage near the farm gate or market hub.',
          'When farmers lack cooling, they are often forced to sell entire harvests at rock-bottom prices before evening simply to avoid losing everything overnight. Connecting Kismet’s Clean Energy & Resilience track with our Food & Nutrition pillar solves both sides at once: solar-cooled storage extends shelf life, protects farmer income, and keeps fresher, healthier food reaching local families.',
        ],
      },
      {
        heading: 'Pairing solar hardware with local green jobs',
        paragraphs: [
          'Installing solar panels and walking away rarely lasts. Batteries age, inverters need diagnostics, dust settles on panels during harmattan, and switches need routine maintenance. Hardware lasts only when skilled hands live nearby.',
          'That is why Kismet’s Clean Energy & Resilience pillar pairs decentralized solar co-financing for clinics, schools, cold rooms, and artisan clusters with hands-on technical training for young local solar technicians. Communities gain clean, quiet electricity while local youth step into dependable green-energy careers maintaining those systems over time.',
        ],
      },
      {
        heading: 'Savings that keep expanding down the street',
        paragraphs: [
          'Clean energy also fits directly into Kismet’s capital-recycling approach. For community clinics and public health anchors, solar systems are supported with dedicated maintenance reserves so power stays steady year after year. For productive artisan clusters and small-business hubs, fair pay-as-you-go leases allow daily fuel savings to repay the system on manageable terms—freeing those funds to power the next street over.',
          'Advancing UN SDG 7 (Affordable and Clean Energy), SDG 3 (Good Health and Well-Being), and SDG 13 (Climate Action) together, ending the generator tax gives clinics peace of mind and gives small businesses their margins back.',
        ],
      },
    ],
    keyTakeaways: [
      'Petrol generator fuel and maintenance act as a heavy daily tax on Nigerian clinics, cold rooms, and small workshops.',
      'Solar power keeps maternity wards lit, vaccines chilled, and smallholder harvests fresh longer before market day.',
      'Training young local technicians to install and service systems ensures equipment stays reliable long after installation.',
      'Fair solar leases for artisan hubs allow daily fuel savings to help expand clean power to neighboring streets.',
    ],
    relatedProgramHref: '/programs/clean-energy-resilience',
    relatedProgramLabel: 'Explore Clean Energy Pillar',
  },
  {
    id: 'dignity-not-spectacle',
    slug: 'dignity-not-spectacle',
    category: 'Community Dignity',
    title: 'Dignity Before Spectacle: Rethinking How Foundations Tell Stories',
    subtitle:
      'Support should leave a person standing taller, never feeling small. Inside the respect, consent, and honesty rules that guide every Kismet update.',
    dateLabel: 'Founding Essay · 2026',
    publishedIso: '2026-12-23',
    author: 'Kismet Global Foundation',
    authorRole: 'Communications & Community Standards · Lagos',
    readTime: '6 min read',
    photoKey: 'blogPost5',
    photoCaption: 'Illustrative focus · Eye-level, respectful community storytelling and partnership',
    excerpt:
      'No family should ever have to trade their dignity for support. How respect, informed consent, and truthful reporting shape everything Kismet shares.',
    tags: ['Community Dignity', 'Storytelling', 'Transparency', 'Ethics'],
    sdgBadges: ['SDG 1: No Poverty', 'SDG 2: Zero Hunger', 'SDG 17: Partnerships for the Goals'],
    sections: [
      {
        paragraphs: [
          'Every person remembers how it feels to be treated with respect—and how quickly a room turns uncomfortable when someone talks down to you. That human instinct does not disappear simply because a community needs support, a student needs a toolkit, or an orphanage needs food supplies.',
          'Yet too often in public life, generosity gets wrapped in heavy drama. Cameras zoom in on sadness to grab attention online. Strangers are photographed without real consent, reduced to silent props in someone else’s highlight reel.',
          'At Kismet Global Foundation, we built our communications around a simple belief: nobody should ever have to trade their dignity to receive fair support.',
        ],
      },
      {
        heading: 'Words shape how communities are seen',
        paragraphs: [
          'Language matters because it sets the posture of a relationship. When we describe the people we work alongside, we call them learners, traders, artisans, parents, caregivers, residents, and local partners. We speak about real ambition, real work, and practical barriers—never helpless subjects waiting to be rescued.',
          'Dignity also shapes how we design practical outreach. Community Relief & Giveaways is one of our six core pillars because immediate needs are real. When families or care homes need everyday essentials today, fast and respectful support matters deeply. The goal is simple usefulness—delivering staple supplies cleanly, listening carefully to caregivers, and treating every person in the room as an equal.',
        ],
        pullQuote:
          'Real respect shows up in the quiet moments: listening before speaking, asking before taking a photo, and telling the truth about what was done.',
      },
      {
        heading: 'What that looked like on December 23 in Lekki',
        paragraphs: [
          'When Kismet Global Foundation marked its public unveiling on December 23, 2026, Founder Obinna Ezeala and our outreach team spent the day at the Sri Sathya Sai Global Council National Headquarters & Orphanage in Lekki, Lagos.',
          'Before taking group photos or handing over supplies, Obinna and the team sat with the orphanage staff representative to listen and understand daily needs at the home. The delivery focused on practical everyday pantry staples—approximately four bags of rice, eight cartons of Indomie noodles, vegetable oil, and other essentials for the orphanage staff and approximately ten residents.',
          'When we published our record of the day, we shared warm, eye-level photographs taken together with the residents and staff, alongside exact quantities, the verified venue, and zero exaggeration. Simple, warm, and honest.',
        ],
      },
      {
        heading: 'Our standards for photography and public records',
        paragraphs: [
          'Every photograph Kismet publishes follows clear editorial discipline. Documentary outreach photos must be taken at eye level, with informed consent, and clearly labeled with location, partner, and context. Where illustrative photography is used to preview upcoming program pillars, we label it honestly as illustrative rather than pretending stock photography is a completed outreach.',
          'That same standard governs numbers. We keep verified recorded outreach completely separate from our Year-One founding targets, and we commit to sharing both what works and what needs improvement through Kismet Lab.',
        ],
      },
      {
        heading: 'Respect is how trust compounds',
        paragraphs: [
          'Supporters in Nigeria, across the diaspora, and around the world are smarter than flashy hype. People want to know that their generosity reaches real communities without waste, exaggeration, or humiliation.',
          'In alignment with UN SDG 1 (No Poverty), SDG 2 (Zero Hunger), and SDG 17 (Partnerships for the Goals), putting dignity before spectacle is not just polite—it is how Kismet Global Foundation earns lasting trust from the communities we serve and the partners who walk beside us. Empowering lives, transforming communities. Fortune, made fair.',
        ],
      },
    ],
    keyTakeaways: [
      'Dignity is an operational rule at Kismet—shaping how we listen, deliver support, speak, and document our work.',
      'Our December 23, 2026 Lekki orphanage outreach prioritized practical pantry staples, listening to staff, and warm eye-level documentation.',
      'Illustrative program photos are labeled honestly and never passed off as completed outreaches.',
      'Separating verified outreach from founding targets respects both communities and supporters.',
    ],
    relatedProgramHref: '/news/inaugural-charity-outreach-lekki-orphanage-dec-23',
    relatedProgramLabel: 'Read Dec 23 Outreach Report',
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
