# Section 6: Knowledge Hub, Ebook Library & Seminars (`/knowledge`, `/ebooks`, `/seminars`)

> **Document Scope:** Section 6 of 9 — Newsroom / Blog / Press Releases with filters, Gated & Ungated Research Reports, **Ebook Library** (including `"Pay-What-You-Want / Unlock via Donation"` flow + free community access), and **Videos, Seminars & Trainings Hub**.  
> **Canonical Routes:** `/knowledge` (`#newsroom`, `#reports`), `/ebooks`, `/seminars`  
> **Design System:** `BRAND-GUIDE.md` v2.0 (`#F6F2EA`, `#FFFFFF`, `#18244B`, `#46516F`, `#D8A63B`, `#9A6C13`, `#C85A17` exclusive Donate/Unlock CTA at `>= 18.67px` `Manrope 700+` with `#FFFFFF` text, `#1F6E66` Teal for open-access & research indicators, `#DDD6C7` rules; 2-Mark Logo System; Zero Placeholders & Zero Savior Language).

---

## Block 6.1 — Newsroom, Field Notes & Press Releases (`/knowledge#newsroom`)

### [UI/LAYOUT NOTE]
- **Hero & Filter Bar (`#18244B` compact editorial header -> `#FFFFFF` sticky filter toolbar):**
  - Hero uses `Cormorant Garamond 700` H1 (`#F6F2EA`), Concept 08 Dark context, and `#D8A63B` eyebrow.
  - Filter Toolbar (`#FFFFFF`, `1px solid #DDD6C7` bottom border): Category pills (`All Posts`, `Field Updates`, `Research & Guides`, `Press Releases`, `Annual Reports`), Pillar filter dropdown (`All Six Programs`, `Skills to Work`, `Capital Access`, `Healthy Communities`, `Clean Energy & Resilience`, `Food & Nutrition`, `Charity Giveaways`, `Kismet Lab`), and lightweight search input (`aria-label="Search Knowledge Hub"`).
- **Editorial Grid (`#F6F2EA` Warm Stone Parchment canvas):**
  - Top Featured Story (12-column horizontal split `#FFFFFF` card with `16:10` unretouched documentary photo + `#18244B` bottom scrim carrying `Location · Local Partner · Context`).
  - 3-column desktop (`2-col` tablet, `1-col` mobile) `#FFFFFF` article cards (`1px solid #DDD6C7`, `padding: 24px`), each displaying: `IBM Plex Mono` category tag (`#9A6C13` on `#FFFFFF` = `4.64:1`), publication date & read time, `Manrope 700` headline (`#18244B`), `Source Sans 3` excerpt (`#46516F`), and direct read link.

### [FINAL COPY]
- **Hero Eyebrow (`#D8A63B` on `#18244B`):** `STORIES, RESEARCH & PRESS`
- **Hero Headline (`H1`):** `Real stories, simple research, and honest updates from the field.`
- **Hero Lead:** `Read plain-English reports from Kismet Lab, updates written with our local partners, yearly audits, and official press releases from Lagos.`
- **Filter Tabs:** `All Posts` · `Field Updates` · `Research & Guides` · `Press Releases` · `Annual Reports`
- **Search Input Placeholder:** `Search stories, programs, or reports...`
- **Founding Launch Dispatches (Clean Pre-Launch Catalogue — Zero Placeholders):**
  1. **Featured — Founding Story:**
     - *Tag:* `FROM LAGOS · GOVERNANCE`
     - *Headline:* `Why We Built Kismet Global Foundation in Lagos—Led by the Global South`
     - *Excerpt:* `Too many decisions about African development are made far from the people living with them. Here is how our Board, funding buckets, and first-project discipline do things differently.`
     - *Photo Caption:* `Lagos, Nigeria · Founding Meeting · Local community leaders and technical specialists reviewing early project plans`
  2. **How We Check Results — Kismet Lab:**
     - *Tag:* `RESEARCH & GUIDES · KISMET LAB`
     - *Headline:* `How We Know If Our Work Truly Helps: Inside the Community Opportunity Score`
     - *Excerpt:* `How Kismet checks jobs, fair loans, clinic care, and steady power together—and why we share projects that did not work alongside our wins.`
  3. **Smart Funding — Kismet Capital:**
     - *Tag:* `HOW MONEY WORKS · CAPITAL ACCESS`
     - *Headline:* `How Loan Guarantees Help One Dollar Support Many Small Businesses`
     - *Excerpt:* `Why backing fair loans through trusted local lenders reaches thousands of women-led small businesses without running out of money after one round.`
- **Media & Press Inquiry Strip (`#FFFFFF` card at bottom of Newsroom):**
  - *Headline:* `For Journalists & Media`
  - *Copy:* `Need official logos, early launch briefings, or interviews with our team and local partners? Email obinnaezeala.c@gmail.com or message us on WhatsApp at +234 813 753 8723.`
  - *Action Link:* `Get Official Brand Kit & Logos` *(links to brand press kit)*

### [BACKEND / CMS FIELDS]
```ts
export type KnowledgeCategory =
  | 'field_notes'
  | 'research_methodology'
  | 'press_releases'
  | 'annual_reports';

export interface KnowledgeArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  bodyMarkdown: string;
  category: KnowledgeCategory;
  pillarSlug: ProgramSlug | 'governance';
  authorName: string;
  publishedAt: string;
  readingTimeMinutes: number;
  featured: boolean;
  photo: DocumentaryPhotoAsset | null;
  pdfAttachmentUrl: string | null;
  isGated: boolean; // false for open research/audits; true only for optional briefing packs
}
```
- **Dynamic UI States:** `Empty` (zero filter match -> `"No dispatches matched your filter."` + `#18244B` `Reset Filters` button; zero CMS items -> renders the 3 verified Founding Dispatches); `Loading` (3-card `#EFEAE0` skeleton grid); `Validation` (sanitizes search query `<= 80` chars, enforces valid `KnowledgeCategory` enum & zero savior terms); `Success` (instant client/server filtered grid with match counter); `Error` (falls back to static founding dispatches with subtle offline banner).

---

## Block 6.2 — Ebook Library & `"Pay-What-You-Want / Unlock via Donation"` Flow (`/ebooks`)

### [UI/LAYOUT NOTE]
- **Editorial Shelf Layout (`#F6F2EA` ground, `#FFFFFF` book cards in 3-column desktop / 1-column mobile grid):**
  - Each Ebook card features a **crisp 3:4 editorial book cover** (`#18244B` or `#F6F2EA` matching Brand Guidelines v2.0 covers), `IBM Plex Mono` edition badge (`OPEN ACCESS` or `SUPPORT VIA DONATION`), `Cormorant Garamond 700` book title, concise summary (`Source Sans 3`), page count/format (`PDF · EPUB`), and a clean two-path action footer:
    1. **Primary Action (`#C85A17` + `#FFFFFF`, `>= 18.67px` `Manrope 700`):** `Unlock via Donation` (opens the **Pay-What-You-Want Donation-Unlock Modal**).
    2. **Dignity & Open-Access Link (`#18244B` underlined text link):** `Download Free Community Copy` — guarantees students, local NGOs, and community partners in the Global South are **never paywalled** from Kismet's knowledge!
- **Donation-Unlock Modal (`role="dialog"`, `aria-modal="true"`, `#FFFFFF` card):**
  - Step 1: Choose currency (`NGN`, `USD`, `GBP`, `EUR`) and Pay-What-You-Want amount (`₦5,000` / `₦15,000` / `$10` / `$25` / `Custom`, OR select `"$0 — Free Community & Student Access"`).
  - Step 2: Enter Name + Email + mandatory NDPA 2023 consent checkbox.
  - Step 3: On pre-launch mode (`checkoutMode === 'prelaunch_gated'`), grants immediate free Founding Preview access or logs a Founding Pledge + delivers the signed PDF download link via **Resend**; on live mode (`checkoutMode === 'live'`), completes Paystack/Flutterwave (`NGN`) or `InternationalCardGateway` (`USD`/`GBP`/`EUR`) checkout and triggers an instant expiring download link + Resend email copy!

### [FINAL COPY]
- **Section Eyebrow (`#9A6C13` on `#FFFFFF` banner):** `EBOOK LIBRARY · FREE TO LEARN, EASY TO SUPPORT`
- **Heading (`H2` — `Cormorant Garamond 700`):** `Practical Guides You Can Read Free—or Support With a Donation`
- **Intro Copy:** `Every handbook and playbook in our Ebook Library can be downloaded with a Pay-What-You-Want donation that directly funds our four programs—and free downloads are always open for students, teachers, and local partners.`
- **Inaugural Ebook Shelf (Founding Releases & Upcoming Guides):**
  1. **Guide 01 — *How Pooled Giving Works: Reusing Money for Fair Opportunity***
     - *Status Pill:* `FOUNDING EDITION · COMING SOON`
     - *Summary:* `A plain-English handbook for diaspora groups, families, and African donors on how loan guarantees, endowments, and open audits make giving go further.`
     - *Suggested Support:* `₦20,000 / $15` *(or pay any amount — free for students & local partners)*
     - *CTA:* `Reserve & Support via Donation` *(switches automatically to `Unlock via Donation` once published)*
  2. **Guide 02 — *Job Training That Actually Leads to Real Income***
     - *Status Pill:* `PILOT HANDBOOK · KISMET LAB`
     - *Summary:* `Step-by-step guide for local trade schools and NGOs on partnering with employers, welcoming women learners, and checking 6-month job outcomes.`
     - *Suggested Support:* `₦15,000 / $10` *(or free community copy)*
     - *CTA:* `Reserve & Support via Donation`
  3. **Guide 03 — *Running an Honest, Open Foundation: Templates & Checklists***
     - *Status Pill:* `GOVERNANCE GUIDE · FREE OPEN ACCESS`
     - *Summary:* `Ready-to-use templates for conflict-of-interest forms, direct supplier payments, open financial reports, and safe private reporting.`
     - *Suggested Support:* `Pay What You Want (Free Download Always Open)`
     - *CTA:* `Get Free or Supported Copy`
- **Donation-Unlock Modal Microcopy:**
  - *Modal Headline:* `Get "{ebook.title}"`
  - *Pay-What-You-Want Label:* `Pick any amount you want to give ({currency}) — 100% goes to Kismet programs`
  - *Free Access Assurance Line (`#1F6E66` `Source Sans 3 600`):* `Student, teacher, or local community partner? Click Free Community Copy below—useful knowledge at Kismet is never locked behind money.`
  - *Pre-Launch Notice (when live payment is gated):* `While online payments finish CAC and bank checks, enter your email to reserve your copy free or with an early pledge—we will send it straight to your inbox on release day.`
  - *Success State Copy:* `Your book is ready! We also sent a backup download link to {email}. Thank you for supporting fair opportunity.`

### [BACKEND / CMS FIELDS]
```sql
create table public.ebook_downloads (
  id uuid primary key default gen_random_uuid(),
  ebook_slug text not null,
  access_type text not null check (access_type in ('donation_unlock', 'free_community_access', 'prelaunch_waitlist')),
  currency text check (currency in ('NGN', 'USD', 'GBP', 'EUR')),
  amount_minor bigint not null default 0 check (amount_minor >= 0),
  payment_reference text,
  reader_name text not null,
  reader_email text not null,
  ndpa_consent boolean not null check (ndpa_consent = true),
  ndpa_consent_at timestamptz not null default now(),
  resend_delivery_status text not null default 'pending' check (
    resend_delivery_status in ('pending', 'sent', 'failed_retry_queued')
  ),
  created_at timestamptz not null default now()
);
```
- **API Routes:** `POST /api/ebooks/unlock` (validates free access, pre-launch reservation, or initializes Paystack/Flutterwave / `InternationalCardGateway` checkout) + signed time-limited Supabase Storage download URL (`expiresIn: 900s`) delivered in-browser and via **Resend** (DB-first partial-failure isolation).
- **Dynamic UI States:** `Empty` (renders inaugural 3-volume founding shelf cleanly when CMS has no live PDFs yet); `Loading` (disables modal button, displays `Preparing your copy...`); `Validation` (rejects invalid email, unchecked NDPA consent, or negative custom amount); `Success` (shows direct download button + Resend email notice, or pre-launch release-day confirmation); `Error` (preserves user inputs, shows `#B42318` alert with fallback contact `obinnaezeala.c@gmail.com`).

---

## Block 6.3 — Videos, Seminars & Trainings Hub (`/seminars`)

### [UI/LAYOUT NOTE]
- **Surface & Grid:** Crisp Ivory White (`#FFFFFF`) header band transitioning into a `#F6F2EA` Warm Stone Parchment library featuring:
  - **Featured Talk Theater (`#18244B` Deep Midnight Indigo frame):** 16:9 accessible video player (self-hosted MP4/HLS or privacy-enhanced YouTube/Vimeo embed loaded only after user click to protect page speed & NDPA privacy), paired with a collapsible **Full Transcript & Key Takeaways Drawer** (`aria-expanded`).
  - **Filterable Seminar Grid (`3-col` desktop, `1-col` mobile, `#FFFFFF` cards):** Filter by `All Sessions`, `Founding Briefings`, `Partner Trainings`, `Impact & Evidence`, and `Field Stories`. Each card shows duration pill (`IBM Plex Mono`), pillar badge, speaker role, and `Captions & Transcript Included` accessibility indicator.
- **Reduced Motion & Speed Rule:** Never auto-play videos; ship lightweight WebP poster thumbnails (`loading="lazy"`).

### [FINAL COPY]
- **Eyebrow (`#9A6C13` on `#FFFFFF`):** `VIDEOS, TALKS & FREE WORKSHOPS`
- **Heading (`H2` — `Cormorant Garamond 700`):** `Talks, Partner Workshops & Real Field Stories`
- **Intro Copy:** `Watch donor Q&As, practical workshops for local NGOs and lenders, and conversations recorded directly with community partners—every video comes with clear captions and a full written transcript.`
- **Filter Chips:** `All Videos` · `Launch Briefings` · `Partner Workshops` · `Results & Research` · `Field Stories`
- **Founding Launch Programming (Clean Pre-Launch Schedule — Zero Placeholders):**
  1. **Featured Film — *Kismet Global Foundation: Fortune, Made Fair (Welcome Film)***
     - *Format:* `Official Intro · Captions & Transcript Included`
     - *Summary:* `Featuring our official animated logo and a simple 2-minute overview of how Kismet backs job skills, fair small-business loans, healthcare, and clean solar power.`
  2. **Upcoming Live Session 01 — *Public Launch & Donor Q&A (Lagos + Online)***
     - *Tag:* `LIVE EVENT · GET THE RECORDING`
     - *Summary:* `A straight-talking walkthrough of how Kismet handles money, protects donor trust, and launches our very first Year 1 local partner project.`
     - *Action:* `Save Your Seat` *(routes to `/#launch-event`)*
  3. **Upcoming Workshop 02 — *Partner Workshop: How to Plan a Clear Pilot Budget & Application***
     - *Tag:* `FREE WORKSHOP · KISMET LAB`
     - *Summary:* `Practical step-by-step tips for local NGOs, trade schools, and community lenders getting ready to partner with Kismet.`
     - *Action:* `Get Workshop Alerts` *(routes to `/#get-involved`)*
- **Transcript & Accessibility Toggle Copy:** `Read Written Transcript` / `Hide Transcript` · `Captions: English (Included)`

### [BACKEND / CMS FIELDS]
```ts
export interface SeminarVideoRecord {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: 'founding_briefings' | 'partner_trainings' | 'impact_evidence' | 'field_stories';
  pillarSlug: ProgramSlug | 'governance';
  videoStatus: 'published' | 'upcoming_livestream';
  mediaUrl: string | null;       // MP4/HLS or privacy-enhanced embed URL; null when upcoming
  posterImage: DocumentaryPhotoAsset | null;
  durationDisplay: string | null; // e.g., "18:40"
  captionsVttUrl: string | null;
  transcriptMarkdown: string | null;
  recordedAt: string | null;
}
```
- **Admin Upload Capabilities (Per Brief):** Foundation team members publish new talks/trainings through the provider-agnostic `CMSAdapter` / Admin portal with required accessibility fields (`posterImage`, `captionsVttUrl` or `transcriptMarkdown`).
- **Dynamic UI States:**
  1. **Empty:** When no recorded videos beyond the founding intro are live yet, displays the Featured Brand/Mission Film alongside the clean Upcoming Seminar cards with RSVP links—never an empty video grid.
  2. **Loading:** Poster thumbnails render cleanly with `aspect-ratio: 16/9` `#18244B` frame (`CLS = 0`); clicking Play hydrates the player cleanly.
  3. **Validation:** Blocks publishing any `videoStatus === 'published'` seminar lacking a valid `https://` `mediaUrl` or missing `alt` text; warns editors if `transcriptMarkdown` is empty.
  4. **Success:** Video plays on demand with native keyboard controls, captions toggle, and instant collapsible transcript panel.
  5. **Error:** If video stream fails to load, displays a crisp `#18244B` fallback card: `"This video could not be loaded right now. You can still read the full session transcript below or retry playback."`

---

## Section 6 Completion Summary

Sections 1–6 have been updated into clear, plain, everyday Nigerian-accessible English with zero placeholders and zero savior language. Continue to **Sections 7–9** (`SECTION-07-APPLICATION-PORTALS-AND-FAQ.md`, `SECTION-08-AI-ASSISTANT-AND-WHATSAPP-AGENT.md`, `SECTION-09-GLOBAL-FOOTER-AND-LEGAL.md`).
