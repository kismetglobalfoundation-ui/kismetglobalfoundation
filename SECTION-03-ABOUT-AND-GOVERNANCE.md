# Section 3 — About Us & Governance Hub (`/about`)

> **Deliverable Scope:** Publication-ready UI/layout specifications, final copy, and provider-agnostic backend/CMS contracts for **Section 3 (About Us & Governance Hub — 5 blocks)** only, aligned to `BRAND-GUIDE.md` v2.0, `WEBSITE-SETUP.md`, and `SPEC.md`.  
> **Canonical Route:** `/about` (`#story`, `#values`, `#board`, `#compliance-vault`, `#whistleblower`)  
> **Data Posture:** Honest Pre-Launch Progressive Disclosure — zero fabricated specifics and zero visible bracketed placeholders; null-safe CMS fields render verified records as soon as published.

---

## 3.0 Hub Architecture, Navigation & Design Token Rules

- **Sticky Sub-Navigation Rail (`/about`):** Horizontal jump-bar below the Section 1 sticky header (`#FFFFFF`, `1px solid #DDD6C7` Warm Limestone rule) linking cleanly to `#story` (`Founding Story & Lagos HQ`), `#values` (`Vision, Mission & Core Values`), `#board` (`Majority Global South Board`), `#compliance-vault` (`Compliance & Audit Vault`), and `#whistleblower` (`Whistleblower Portal`).
- **Pre-Launch Primary Donate CTA Handoff:** Any primary Terracotta Amber (`#C85A17`) **Donate** or **Partner With Us** button on `/about` routes to `/donate?currency={selectedCurrency}` (preserving the Section 1 currency state across `NGN`, `USD`, `GBP`, `EUR`) or opens the `#donate-prelaunch` Pre-Launch Pledge & CAC-Gate Notice until CAC/KYC/bank sign-off activates live Paystack/Flutterwave (`NGN`) and `InternationalCardGateway` (`USD`/`GBP`/`EUR`) checkouts.
- **WCAG 2.1 AA Surface & Contrast Guardrails:**
  - `#FFFFFF` text on `#C85A17` (Terracotta Amber) MUST be `>= 18.67px` at `Manrope 700+` bold (or `>= 24px` regular) with a `2px solid #18244B` (`outline-offset: 2px`) focus ring on light surfaces or `2px solid #F6F2EA` on dark `#18244B` surfaces.
  - `#9A6C13` (Burnished Ochre) small normal text (`< 18.67px` bold) MUST sit strictly on `#FFFFFF` Crisp Ivory White cards/surfaces (`4.64:1` AA normal). On `#F6F2EA` Warm Stone Parchment (`~4.16:1`), `#9A6C13` is restricted strictly to large bold headings (`>= 18.67px` at `700+` weight); use `#18244B`, `#46516F`, or `#1F6E66` for all small body/label text on `#F6F2EA`.
  - `#D8A63B` (Sovereign Warm Gold) is used strictly for hairline rules, geometric accent borders, and the `K` dawn arc—never for text on light surfaces.
- **Two-Mark Logo Rules:**
  - Light `#F6F2EA` / `#FFFFFF` bands use Concept 08 (`public/brand/kismet-global-foundation-logo.svg`, min `160px`, switching to `public/brand/kismet-kgf-monogram.svg` below `160px`).
  - Dark `#18244B` bands (including the `/about` hero intro or dark callout strips) MUST use `-dark.svg` variants (`public/brand/kismet-global-foundation-logo-dark.svg` / `public/brand/kismet-kgf-monogram-dark.svg`). Never use circular seals.
- **Provider-Agnostic CMS Contract:** All CMS-backed blocks in Section 3 resolve through a provider-agnostic `CMSAdapter` interface (`getGovernanceHub()`, `getAuditDocuments()`), never hard-binding field schemas or copy to a specific CMS vendor.

---

## Block 3.1 — Founding Story & Lagos Headquarters Context (`/about#story`)

### [UI/LAYOUT NOTE]

- **Layout & Grid:**
  - **Page Hero Intro Band (`#18244B` Deep Midnight Indigo):** Asymmetric 12-column grid (`max-width: 1280px`, `padding: 96px 24px 72px` desktop; `64px 20px 48px` mobile). Left 7 columns hold the eyebrow pill, `Cormorant Garamond` H1, lead manifesto, and jump-anchor chips; right 5 columns display an unretouched documentary portrait/field frame with a solid `#18244B` caption bar below (never floating text directly over busy photography).
  - **Editorial Story & Institutional Readiness Split (`#F6F2EA` Warm Stone Parchment):** 12-column Swiss editorial grid (`padding: 80px 24px`, `1px solid #DDD6C7` bottom border). Left 7 columns contain long-form editorial prose (`max-width: 65ch` for optimal reading comfort) divided into three titled subsections: *Why "Kismet"*, *Why Lagos*, and *From Founder Initiative to Institution*. Right 5 columns display a sticky `#FFFFFF` Crisp Ivory White **Institutional Anchor & Readiness Card** (`border: 1px solid #DDD6C7`, `border-radius: 8px`, `padding: 32px`) detailing the Lagos headquarters rationale, Founder role boundary (Obinna Ezeala), and the active leadership recruitment milestone (Executive Director / Head of Operations).
- **Color & Typography Tokens:**
  - Dark Hero Band: `#18244B` background; `#D8A63B` 1px top accent rule; `#F6F2EA` `Cormorant Garamond 700` H1 (`clamp(2.5rem, 4.5vw, 3.75rem)`, `line-height: 1.08`); `#FFFFFF` / `rgba(246, 242, 234, 0.88)` `Source Sans 3 400` lead (`1.1875rem`, `line-height: 1.6`); `#D8A63B` `IBM Plex Mono 500` badge text on `#18244B` (valid high-contrast dark-surface pairing); dark logo asset `public/brand/kismet-global-foundation-logo-dark.svg`.
  - Parchment Story Section: `#F6F2EA` canvas; `#18244B` `Cormorant Garamond 600` H2 (`2.25rem`); `#18244B` `Manrope 700` H3 (`1.25rem`); `#46516F` `Source Sans 3 400` body (`1.0625rem`, `line-height: 1.7`).
  - White Anchor Card (`#FFFFFF`): `#9A6C13` `IBM Plex Mono 600` uppercase eyebrow label (`0.75rem`, `4.64:1` AA on `#FFFFFF`), `#18244B` `Manrope 700` metadata headings, `#1F6E66` Deep Savanna Teal status pill (`border: 1px solid #1F6E66`), `#46516F` body text.
- **Photography & Documentary Spec:**
  - `aspect-ratio: 4/3` (desktop) / `16/10` (mobile), `object-fit: cover`, unretouched natural-light documentary photography shot by a local Lagos photographer with documented informed consent. Zero airbrushing, zero staged cheque-handover scenes.
  - Caption bar sits beneath the image frame in `#18244B` or `#FFFFFF` (`IBM Plex Mono 500`, `0.8125rem`) enforcing the exact template: `Location · Local Partner · Context`.
- **Motion & Reduced Motion:** Subtle fade-up (`translateY(12px)` -> `0`, `320ms cubic-bezier(0.22, 1, 0.36, 1)`) triggered once via `IntersectionObserver`. Under `@media (prefers-reduced-motion: reduce)`, disable vertical translation and render immediately at `opacity: 1`.
- **Accessibility / ARIA:** Landmark `<section id="story" aria-labelledby="story-heading">`; descriptive `<figcaption>` linked to `<figure>`; jump-rail links announce active section via `aria-current="true"`.

### [FINAL COPY]

- **Hero Eyebrow (`IBM Plex Mono`, `12px`, `#D8A63B` on `#18244B`):**
  `ABOUT US & OPEN GOVERNANCE · LAGOS HUB`
- **Hero H1 (`Cormorant Garamond 700`):**
  `Built in Lagos to make fortune fair—and built to last beyond any one person.`
- **Hero Lead (`Source Sans 3 400`):**
  `Kismet Global Foundation is based in Lagos, Nigeria, and led by the Global South. We bring global generosity together to back trusted local partners in job skills, fair business loans, healthcare, and clean solar power—and we share every financial record openly.`
- **Anchor Jump-Rail Labels:**
  `01 Our Story & Lagos Hub` · `02 Vision, Mission & Values` · `03 Our Board` · `04 Open Records & Audits` · `05 Report a Concern`
- **Hero Documentary Photo Caption (`Location · Local Partner · Context`):**
  `Yaba, Lagos · Local Photography Partner · Morning light across a busy neighborhood workshop and small-business street`  
  *(Canonical format enforced dynamically on every consented photo: `Location · Local Partner · Context`)*
- **Story Section Heading (`#story-heading`):**
  `Why Kismet. Why Lagos. Why Strong Rules From Day One.`
- **Subsection 1 — What "Kismet" Means:**
  `Kismet means fortune. For too many people, luck at birth decides everything—whether a young person can learn a real trade, whether a market trader can get a fair business loan, whether a clinic has steady power, or whether a family has clean water. Kismet exists to take unfair luck out of the equation and give people a real, fair start.`
- **Subsection 2 — Why We Work From Lagos:**
  `We placed our headquarters in Lagos, Nigeria on purpose. Too many big plans for Africa are written thousands of miles away by people who never live with the results. Being in Lagos keeps our team close to real communities, local NGOs, lenders, young talent, and regulators—so decisions stay grounded in real life.`
- **Subsection 3 — Built as an Institution, Not a One-Person Show:**
  `Kismet Global Foundation was started by Founder Obinna Ezeala to connect global generosity with strong local delivery. From day one, we are setting up Kismet so it never depends on just one person. Alongside our CAC registration and a Majority Global South Board of Trustees, our top priority is hiring an experienced Executive Director / Head of Operations who has run big programs before—so leadership, daily work, and independent checks stay clearly separated.`
- **Story Documentary Photo Caption (`Location · Local Partner · Context`):**
  `Surulere, Lagos · Local Delivery Partner · Local technicians and apprentices checking solar wiring plans during a training class`
- **Sticky Anchor & Readiness Card (`#FFFFFF` surface):**
  - **Card Eyebrow (`#9A6C13` on `#FFFFFF`):** `LAGOS HEADQUARTERS · GETTING READY`
  - **Card Title:** `Where We Are & How We Are Setting Up`
  - **Item 1 Label:** `Main Office` — `Lagos, Nigeria (Serving Nigeria, Africa & the Global South)`
  - **Item 2 Label:** `Official Address` — `Lagos, Nigeria — Full registered street address will be posted in our Open Records once our CAC certificate is issued`
  - **Item 3 Label:** `Founder` — `Obinna Ezeala (Founder — handing daily program operations to a Board-appointed Executive Director)`
  - **Item 4 Label:** `Next Hiring Step` — `Hiring an experienced Executive Director / Head of Operations before we give out our first grant`
  - **Item 5 Label:** `Contact Our Lagos Desk` — `obinnaezeala.c@gmail.com` *(switches to our official `kismetglobalfoundation.org` email once domain setup finishes)* · WhatsApp: `+234 813 753 8723`
  - **Card Action Link (Text CTA, `#18244B` with `#1F6E66` indicator):** `See How Our Board Works →` (`/about#board`)

### [BACKEND / CMS FIELDS]

- **Provider-Agnostic `CMSAdapter` Contract (`GovernanceStoryBlock`):**
  ```ts
  export interface DocumentaryPhotoAsset {
    src: string;
    alt: string;
    location: string;      // Segment 1 of "Location · Local Partner · Context"
    localPartner: string;  // Segment 2
    context: string;       // Segment 3
    photographerCredit: string;
    consentDocumented: boolean;
  }

  export interface GovernanceStoryBlock {
    heroEyebrow: string;
    heroTitle: string;
    heroLead: string;
    heroPhoto: DocumentaryPhotoAsset;
    storyHeading: string;
    originNarrative: string;
    lagosRationaleNarrative: string;
    institutionalReadinessNarrative: string;
    storyPhoto: DocumentaryPhotoAsset;
    hqSummary: {
      cityCountry: string;
      registeredStreetAddress: string | null; // null pre-CAC; renders clean Lagos hub message
      founderName: string;
      founderGovernanceNote: string;
      executiveRecruitmentStatus: 'planned' | 'recruiting' | 'appointed';
      executiveRecruitmentLabel: string;
      contactEmail: string;
      whatsappNumber: '+2348137538723';
    };
    publishedAt: string; // ISO-8601
  }
  ```
- **Admin-Editable CMS Fields:** `heroTitle`, `heroLead`, `originNarrative`, `lagosRationaleNarrative`, `institutionalReadinessNarrative`, `heroPhoto` (structured 3-part caption + consent checkbox), `storyPhoto`, `hqSummary.registeredStreetAddress`, `hqSummary.executiveRecruitmentStatus`, `hqSummary.executiveRecruitmentLabel`, `hqSummary.contactEmail`.
- **Dynamic UI States:**
  1. **Empty:** When CMS returns no custom story override or no consented photo is uploaded yet, render verified founding static copy defaults and a calm `#18244B` architectural Dawn-Arc frame with caption `"Lagos, Nigeria · Founding Hub"` (zero broken images and zero bracketed placeholders).
  2. **Loading:** Render matching-height `#DDD6C7` pulse/shimmer skeleton blocks (`prefers-reduced-motion`: static `#EFEAE0` surface without pulse) for the 7-column prose and 5-column readiness card to prevent layout shift (`CLS = 0`).
  3. **Validation (CMS Payload Guard):** Before hydration, validate `GovernanceStoryBlock` against a runtime schema: reject any image lacking `consentDocumented === true` or any non-empty photo caption missing the 3-segment `Location · Local Partner · Context` structure, and reject any string containing forbidden anti-savior terms (`"beneficiary"`, `"beneficiaries"`). On validation failure, log a server warning and fall back to verified static copy.
  4. **Success:** Hydrated story copy, verified `Location · Local Partner · Context` documentary captions, and current `hqSummary` readiness milestone render cleanly with `Last Updated` timestamp in `IBM Plex Mono`.
  5. **Error:** If `CMSAdapter.getGovernanceHub()` times out or errors at build/request time, degrade silently to the audited pre-launch static bundle and display a subtle `IBM Plex Mono` status note in the Readiness Card footer (`Source: Verified Pre-Launch Static Snapshot`).

---

## Block 3.2 — Vision, Mission & 7 Core Values (`/about#values`)

### [UI/LAYOUT NOTE]

- **Layout & Grid:**
  - **Vision, Mission & Tagline Manifesto Band (`#FFFFFF` Crisp Ivory White):** Centered editorial statement block (`max-width: 1120px`, `padding: 80px 24px`, `border-bottom: 1px solid #DDD6C7`). Two equal-height 6-column cards separated by a `1px solid #DDD6C7` vertical divider on desktop (stacked on mobile) present the **Canonical Vision** and **Canonical Mission**, anchored beneath a horizontal 3-pill tagline bar (`"Fortune, made fair."` · `"Every chance, made real."` · `"Where chance becomes opportunity."`).
  - **7 Core Values Operational Grid (`#F6F2EA` Warm Stone Parchment):** `padding: 80px 24px`. Header intro (left 4 columns, sticky on desktop) paired with a structured 2-column grid of 7 `#FFFFFF` Crisp Ivory White Value Cards (right 8 columns, `gap: 20px`; the 7th card spans full 2 columns of the right rail as the capstone commitment **Courage**, creating visual balance with zero orphan card).
- **Color & Typography Tokens:**
  - Vision / Mission Cards (`#FFFFFF`): `#9A6C13` Burnished Ochre `IBM Plex Mono 600` (`12px`, `4.64:1` AA on `#FFFFFF`) for `OUR VISION` and `OUR MISSION` labels; `#18244B` `Cormorant Garamond 700` (`clamp(1.625rem, 2.4vw, 2.125rem)`, `line-height: 1.25`) for the canonical statements; `#46516F` `Source Sans 3 400` for supporting context.
  - Tagline Strip (`#FFFFFF` with `1px solid #DDD6C7`): Primary tagline `"Fortune, made fair."` in `#18244B` `Manrope 700`; secondary taglines in `#46516F` `Manrope 600`, separated by `#D8A63B` vertical hairline ticks.
  - 7 Core Value Cards (`#FFFFFF` on `#F6F2EA` ground, `1px solid #DDD6C7`, `padding: 28px`, `border-top: 3px solid #18244B` or `#1F6E66` on **Evidence**/**Transparency**):
    - Index (`01`–`07`) in `#9A6C13` `IBM Plex Mono 600` (`13px`, AA compliant on `#FFFFFF`).
    - Value Title in `#18244B` `Manrope 700` (`1.25rem`).
    - Principle Statement in `#18244B` `Source Sans 3 600` (`1rem`).
    - Operational Commitment Block (`WHAT THIS REQUIRES OF US` label in `#1F6E66` `IBM Plex Mono 600`, `12px`, `>= 5.8:1` on `#FFFFFF`) in `#46516F` `Source Sans 3 400` (`0.9375rem`, `line-height: 1.6`).
- **Motion & Reduced Motion:** Staggered `40ms` card border reveal on scroll; instant render under `prefers-reduced-motion: reduce`.
- **Accessibility / ARIA:** `<section id="values" aria-labelledby="values-heading">`; ordered semantic list `<ol>` for the 7 values so screen readers announce `1 of 7` through `7 of 7`.

### [FINAL COPY]

- **Section Eyebrow (on `#FFFFFF` card header):** `IDENTITY & OPERATING CODE`
- **Canonical Vision Label:** `VISION`
- **Canonical Vision Statement (`Cormorant Garamond 700`):**
  `"A world in which where you were born no longer decides what you can become."`
- **Canonical Mission Label:** `MISSION`
- **Canonical Mission Statement (`Cormorant Garamond 700`):**
  `"Pool the world's generosity to give every person a fair start in life: skills, capital, health, and energy."`
- **Tagline Strip:**
  - Primary Tagline: `"Fortune, made fair."`
  - Supporting Taglines: `"Every chance, made real."` · `"Where chance becomes opportunity."`
- **Core Values Section Heading (`#values-heading`):**
  `Our Seven Values—And What They Mean in Practice`
- **Core Values Intro Copy:**
  `Nice words on a website are not enough. Each of our seven values comes with a clear promise on how we pick local partners, handle money, share results, and run the foundation.`
- **The 7 Core Values (`01`–`07`):**
  1. **`01` · Fairness**
     - *Principle:* Your future should depend on your effort and potential—not where you were born or who you know.
     - *What This Means in Practice:* Make sure women, youth, and overlooked communities come first in job training and small business loans; publish simple, clear rules for every application; and never charge anyone a fee to apply.
  2. **`02` · Local First**
     - *Principle:* The people living closest to a problem know best how to solve it.
     - *What This Means in Practice:* Run our work from Lagos and partner regions; fund trusted local NGOs, schools, cooperatives, and lenders instead of flying in outside teams; and let communities shape the projects that serve them.
  3. **`03` · Evidence**
     - *Principle:* Good intentions are not enough—we must check if people's lives actually improved.
     - *What This Means in Practice:* Every project starts with a named local partner, a clear budget, and starting numbers; we check real results over time through Kismet Lab and independent university reviewers.
  4. **`04` · Transparency**
     - *Principle:* People trust you when you show both what worked and what failed.
     - *What This Means in Practice:* Keep real, audited numbers completely separate from future targets; publish yearly financial audits, Board disclosures, and grant lists openly on this website.
  5. **`05` · Stewardship**
     - *Principle:* Every naira and dollar given to Kismet is a trust we must handle carefully.
     - *What This Means in Practice:* Reuse money through loan guarantees so one dollar helps several small businesses; keep a steady 25% long-term reserve (spending 4–5% yearly); and keep research and flexible grants together at 15% or less.
  6. **`06` · Partnership**
     - *Principle:* No single foundation can solve jobs, loans, healthcare, and clean power alone.
     - *What This Means in Practice:* Pool money with governments, companies, diaspora groups, and other donors; share our research freely; and treat local partners as equals, never juniors.
  7. **`07` · Courage**
     - *Principle:* Making fortune fair means backing overlooked people and speaking honestly when things go wrong.
     - *What This Means in Practice:* Keep an Open Window for bold local ideas; protect anyone who reports wrongdoing through our private Report a Concern page; and say no to any donation that goes against our values.`

### [BACKEND / CMS FIELDS]

- **Provider-Agnostic `CMSAdapter` Contract (`VisionMissionValuesBlock`):**
  ```ts
  export interface CoreValueItem {
    index: '01' | '02' | '03' | '04' | '05' | '06' | '07';
    slug: 'fairness' | 'local-first' | 'evidence' | 'transparency' | 'stewardship' | 'partnership' | 'courage';
    title: string;
    principle: string;
    operationalCommitment: string;
    linkedAnchor: string; // e.g., '/#capital-stack', '/about#compliance-vault', '/about#whistleblower'
  }

  export interface VisionMissionValuesBlock {
    visionStatement: string;   // Canonical locked string
    missionStatement: string;  // Canonical locked string
    primaryTagline: string;    // "Fortune, made fair."
    secondaryTaglines: [string, string];
    valuesHeading: string;
    valuesIntro: string;
    coreValues: CoreValueItem[]; // Exact length 7
  }
  ```
- **Admin-Editable CMS Fields:** `valuesHeading`, `valuesIntro`, and each `coreValues[i].operationalCommitment` + `linkedAnchor`. *(Note: `visionStatement`, `missionStatement`, `primaryTagline`, and the 7 value titles are flagged `governanceLocked: true` in CMS so edits require Board Chair sign-off.)*
- **Dynamic UI States:**
  1. **Empty:** If `coreValues` array is empty from CMS, render the canonical 7 Core Values static baseline immediately so governance commitments are never blank.
  2. **Loading:** Render 2 Vision/Mission skeleton rectangles (`180px` height) and 7 equal-grid card skeletons (`220px` height) in `#EFEAE0`.
  3. **Validation (CMS Payload Guard):** Enforce exact length `coreValues.length === 7`, verify canonical Vision and Mission strings match approved board text, and assert zero forbidden anti-savior terms (`"beneficiary"`, `"beneficiaries"`). Reject malformed CMS payloads and serve static verified defaults.
  4. **Success:** All canonical statements, 3 taglines, and all 7 operational value cards render with crisp `#DDD6C7` framing and working deep-links to `/#capital-stack`, `/about#compliance-vault`, and `/about#whistleblower`.
  5. **Error:** On CMS fetch failure, render the locked static Vision, Mission, Taglines, and 7 Core Values without disruption, appending an internal diagnostic log only (no intrusive error banner to public readers).

---

## Block 3.3 — Majority Global South Board Structure (`/about#board`)

### [UI/LAYOUT NOTE]

- **Layout & Grid:**
  - **Governance Architecture Band (`#FFFFFF` Crisp Ivory White, `padding: 80px 24px`, `border-bottom: 1px solid #DDD6C7`):**
    - Top 12-column split: Left 5 columns feature the **Majority Global South Board Mandate** (`>= 60%` voting composition visual bar rendered in `#1F6E66` Deep Savanna Teal and `#18244B` Deep Midnight Indigo—pure semantic HTML/SVG progress bar, zero decorative charts). Right 7 columns feature the **2 Standing Board Committees** (**Audit & Risk Committee** and **Program & Impact Committee**) plus **Board Chair Sign-Off** and **Conflict-of-Interest Policy** summary cards on `#F6F2EA` Warm Stone Parchment (`1px solid #DDD6C7`).
  - **Board Roster Grid (`#F6F2EA` Warm Stone Parchment, `padding: 64px 24px 80px`):**
    - 3-column desktop (`2-column` tablet, `1-column` mobile) grid of `#FFFFFF` Trustee Slot Cards (`gap: 24px`, `padding: 28px`, `border: 1px solid #DDD6C7`, `border-radius: 8px`).
    - Pre-launch state uses clean typographic monogram/placeholder portrait frames (`#18244B` border, `Clean Icon B1` `public/brand/kismet-kgf-monogram.svg` subtle `24px` corner mark or neutral initials badge) with zero fabricated headshots or invented names.
- **Color & Typography Tokens:**
  - Composition Mandate Bar: `#1F6E66` (`>= 60%` Global South Voting Majority) paired with `#18244B` `Manrope 700` tabular ratio readout (`>= 60% Minimum · Strict Voting Majority`).
  - Committee & Conflict Cards (`#F6F2EA` surface): `#18244B` `Manrope 700` headings, `#46516F` `Source Sans 3 400` descriptions, `#1F6E66` `IBM Plex Mono 600` tags (`4.5+` AA compliant on `#F6F2EA`).
  - Trustee Cards (`#FFFFFF` surface): `#9A6C13` `IBM Plex Mono 600` role/status pill (`PENDING BOARD RATIFICATION`, `4.64:1` AA on `#FFFFFF`), `#18244B` `Manrope 700` slot title, `#46516F` `Source Sans 3 400` jurisdiction/committee metadata.
- **Motion & Reduced Motion:** Interactive filter tabs (`All Seats`, `Board Chair & Officers`, `Audit & Risk Committee`, `Program & Impact Committee`) use `150ms` border-color and opacity transitions; instant state switch under `prefers-reduced-motion: reduce`.
- **Accessibility / ARIA:** `<section id="board" aria-labelledby="board-heading">`; committee filter buttons use `role="tablist"` / `aria-selected`; the `>= 60%` Global South majority composition indicator includes `role="img"` and `aria-label="Governance rule: at least 60 percent strict voting majority of trustees from Africa and the Global South"`.

### [FINAL COPY]

- **Section Eyebrow (`#9A6C13` on `#FFFFFF`):** `HOW WE ARE LED`
- **Section Heading (`#board-heading`):**
  `A Board Led by the Global South—Accountable to the People We Serve`
- **Section Intro Copy:**
  `Money raised for Africa and the Global South should not be controlled only from abroad. Our rules guarantee that most of our Board members come from Africa and the Global South, led by an independent Board Chair, with strict rules against personal bias before any money is approved.`
- **Majority Composition Mandate Callout:**
  - **Metric Readout (`Manrope 800`, `tabular-nums`, `#1F6E66`):** `At least 60%`
  - **Mandate Title:** `Voting Majority from Africa and the Global South`
  - **Mandate Rule Copy:** `At least 60%—and always a clear voting majority—of our Trustees must come from or live long-term in Nigeria, wider Africa, and the Global South, bringing real local knowledge alongside finance, law, and program experience.`
- **Governance Safeguard Cards:**
  1. **Independent Board Chair**
     - *Copy:* `Every major step—our yearly budget, hiring our Executive Director, and approving public financial reports—requires formal sign-off from our independent Board Chair and Board.`
     - *Pre-Launch Status Badge:* `Inaugural Board Chair Seat in Formation`
  2. **Audit & Risk Committee**
     - *Mandate:* `Hires independent external auditors, checks bank accounts and financial controls, screens major donations, and directly oversees our private Report a Concern portal.`
  3. **Program & Impact Committee**
     - *Mandate:* `Checks local partner selection, reviews real program results every six months, watches loan guarantee safety, and enforces the 15% cap on research and flexible grants.`
  4. **Strict Conflict-of-Interest Rules**
     - *Mandate:* `Every Trustee and senior leader declares outside ties every year. If a Board member has a personal or business link to a partner, lender, or donor, they must step out of the discussion and cannot vote.`
- **Filter Tabs:** `All Charter Seats` · `Board Officers` · `Audit & Risk Committee` · `Program & Impact Committee`
- **Inaugural Charter Seat Mandates (Zero Fabricated Names & Zero Placeholders):**
  - *Roster Notice Banner (`#18244B` border-left on `#FFFFFF`):* `Inaugural Board Formation: Formal trustee appointments are completing legal vetting and Incorporated Trustees filing. Individual biographies and annual conflict-of-interest disclosures are published here as each Trustee signs consent and assumes office.`
  - **Seat 01 — Independent Board Chair**
    - *Status Badge:* `IN FORMATION · GLOBAL SOUTH VOTING MAJORITY`
    - *Committee Assignment:* `Board Chair · Ex-Officio All Committees`
    - *Mandate:* `Independent non-executive leader from Africa or the Global South chairing governance resolutions, annual budgets, and executive oversight.`
  - **Seat 02 — Audit & Risk Committee Chair**
    - *Status Badge:* `IN FORMATION · GLOBAL SOUTH VOTING MAJORITY`
    - *Committee Assignment:* `Audit & Risk Committee (Chartered Accountant / Fiduciary Specialist)`
    - *Mandate:* `Leads external statutory audit selection, financial controls, bank KYC verification, and Independent Whistleblower Portal oversight.`
  - **Seat 03 — Program & Impact Committee Chair**
    - *Status Badge:* `IN FORMATION · GLOBAL SOUTH VOTING MAJORITY`
    - *Committee Assignment:* `Program & Impact Committee (Development & Blended Finance Specialist)`
    - *Mandate:* `Oversees Theory of Change rigor, pilot partner baselines, Kismet Capital recycling metrics, and the 15% enabler spend cap.`
  - **Seat 04 — Legal, Regulatory & Safeguarding Trustee**
    - *Status Badge:* `IN FORMATION · GLOBAL SOUTH VOTING MAJORITY`
    - *Committee Assignment:* `Audit & Risk Committee (Nigeria & Cross-Border Nonprofit Law)`
    - *Mandate:* `Guards CAC compliance, NDPA 2023 data protection, safeguarding protocols, and Donor Acceptance due diligence.`
  - **Seat 05 — Diaspora & Regional Philanthropy Trustee**
    - *Status Badge:* `IN FORMATION · GLOBAL SOUTH VOTING MAJORITY`
    - *Committee Assignment:* `Program & Impact Committee`
    - *Mandate:* `Bridges Pan-African diaspora capital, community voices, and locally led co-design across priority regions.`
  - **Seat 06 — International Institutional & Co-Funding Liaison**
    - *Status Badge:* `IN FORMATION · GLOBAL PARTNER SEAT`
    - *Committee Assignment:* `Program & Impact Committee`
    - *Mandate:* `Connects global foundations, DFIs, and sovereign co-funders while respecting the >= 60% Global South voting majority.`
  - **Executive Management Separation (Non-Voting Ex-Officio Seat):**
    `Executive Director / Head of Operations — Active Recruitment in Lagos` *(Non-voting management leadership appointed by the Board prior to first disbursement; Initiating Founder Obinna Ezeala remains bound by Board charter and conflict-of-interest recusal rules.)*

### [BACKEND / CMS FIELDS]

- **Provider-Agnostic `CMSAdapter` Contract (`BoardStructureBlock` & `TrusteeRecord`):**
  ```ts
  export type BoardCommittee = 'officers' | 'audit_risk' | 'program_impact';

  export interface TrusteeRecord {
    seatId: string;
    seatTitle: string;          // e.g., 'Independent Board Chair'
    seatMandate: string;        // Always shown cleanly during seat formation
    displayName: string | null; // null until formally ratified; UI renders Mandate View when null
    isRatified: boolean;        // true only after signed COI + Board resolution
    regionCategory: 'global_south_majority' | 'global_partner';
    jurisdictionLabel: string;
    committeeRole: string;
    committees: BoardCommittee[];
    votingMember: boolean;
    coiDisclosureStatus: 'in_formation' | 'filed_current';
    bioSummary?: string;
  }

  export interface BoardStructureBlock {
    minimumGlobalSouthRatio: number; // >= 0.60 enforced
    chairSignOffRequired: boolean;
    committees: Array<{
      id: BoardCommittee;
      name: string;
      mandate: string;
    }>;
    conflictOfInterestSummary: string;
    trustees: TrusteeRecord[];
    lastVerifiedAt: string;
  }
  ```
- **Supabase Supporting Table (`board_governance_disclosures`):** Public `SELECT` allowed only for rows where `publication_approved = true` via RLS; writes restricted to `SUPABASE_SERVICE_ROLE_KEY`.
- **Dynamic UI States:**
  1. **Empty:** When no individual trustees are yet ratified (`isRatified === false`), render the clean Charter Seat Mandate Cards above showing seat title, committee assignment, regional mandate, and `IN FORMATION` status badge—never an empty grid or raw bracketed placeholder.
  2. **Loading:** Render 6 card skeletons matching the 3×2 desktop grid plus a static bar placeholder for the `>= 60%` composition ratio.
  3. **Validation (Governance Invariant Guard):** Validate `BoardStructureBlock` before rendering:
     - When `ratifiedTrustees.length > 0`, verify `globalSouthVotingCount / totalVotingCount >= 0.60`; if violated, surface an internal compliance alert and display a governance-review banner.
     - Enforce `displayName === null` whenever `isRatified === false` so unratified names never leak into public UI.
  4. **Success:** Displays verified majority Global South composition rule, standing committee charters, conflict-of-interest mandate, and interactive committee filtering across all seats.
  5. **Error:** If CMS/Supabase fails to load dynamic roster metadata, display the verified static Charter Seat Mandate cards and committee charters with a subtle `IBM Plex Mono` note (`Showing verified charter structure`).

---

## Block 3.4 — Compliance & Audit Vault (`/about#compliance-vault`)

### [UI/LAYOUT NOTE]

- **Layout & Grid:**
  - **Editorial Vault Container (`#FFFFFF` Crisp Ivory White, `padding: 80px 24px`, `border-bottom: 1px solid #DDD6C7`):** `max-width: 1280px`, centered.
  - **Header & Filter Toolbar:** 12-column row—left 6 columns hold eyebrow, H2, and pre-launch transparency pledge; right 6 columns hold category filter pills (`All Documents`, `Entity & Banking`, `Privacy & NDPA`, `Governance Policies`, `Audits & Theory of Change`) plus a lightweight client-side search input (`placeholder="Filter by document title or reference..."`).
  - **Structured Document Table / Card Matrix:**
    - Desktop (`>= 1024px`): Crisp editorial data table (`width: 100%`, `border-collapse: collapse`, `1px solid #DDD6C7` horizontal row rules) with 5 columns: `Reference ID` (`IBM Plex Mono`), `Document & Summary` (`Manrope 700` + `Source Sans 3 400`), `Category` (`IBM Plex Mono` pill), `Status` (semantic status badge), and `Action / Link`.
    - Mobile (`< 1024px`): Stacks cleanly into `#F6F2EA` Warm Stone Parchment cards (`1px solid #DDD6C7`, `padding: 20px`) with full-width tap targets (`>= 44px` height).
- **Color & Typography Tokens:**
  - Surface: `#FFFFFF` base with `#F6F2EA` subtle table header row (`border-bottom: 2px solid #18244B`).
  - Reference IDs & Dates: `IBM Plex Mono 500` (`0.8125rem`), `#46516F`.
  - Document Titles: `Manrope 700` (`1.0625rem`), `#18244B`.
  - Status Badges (all on `#FFFFFF` or bordered pills):
    - `ACTIVE DRAFT / PUBLISHED` -> `#1F6E66` text + `1px solid #1F6E66` on `#FFFFFF`.
    - `YEAR 0 PRE-LAUNCH · PENDING` -> `#9A6C13` text + `1px solid #9A6C13` on `#FFFFFF` (`4.64:1` AA normal text compliant).
    - `GATED POST-KYC` -> `#46516F` text + `1px solid #DDD6C7` on `#FFFFFF`.
  - Action Links: `#18244B` `Manrope 600` underlined link or disabled pre-launch state (`aria-disabled="true"` with clear helper note—never fake clickable dead downloads).
- **Motion & Reduced Motion:** Filter transitions use instant CSS state updates (`<= 120ms` fade); no jarring row reordering animations under `prefers-reduced-motion: reduce`.
- **Accessibility / ARIA:** `<section id="compliance-vault" aria-labelledby="vault-heading">`; `<table aria-describedby="vault-status-note">` with `<th scope="col">`; filter buttons include `aria-pressed`; search input has explicit `<label for="vault-search">` (visually clean or inline).

### [FINAL COPY]

- **Section Eyebrow (`#9A6C13` on `#FFFFFF`):** `OPEN RECORDS & AUDITS`
- **Section Heading (`#vault-heading`):**
  `Every Registration, Policy, and Audit—Open for Anyone to Check`
- **Section Intro Copy:**
  `Trust is built with real proof, not promises. Here you can check our registration status, bank account rules, data privacy notice, donation rules, and yearly independent audits—all in one place.`
- **Pre-Launch Integrity Notice (`#vault-status-note`):**
  `Early Giving Note: Online donations open once all banking and governance checks are completed and published below. Early pledges and partnership inquiries are open now.`
- **Filter Labels:**
  `All Documents (6)` · `Entity & Banking` · `Privacy & NDPA` · `Governance Policies` · `Audits & Theory of Change`
- **Search Input Label & Placeholder:**
  - Label: `Filter Compliance Documents`
  - Placeholder: `Search registration, NDPA, donor policy, or audit...`
- **Vault Document Rows (All 5+ Mandatory Pre-Launch Records):**
  1. **`KGF-REG-001` | Corporate Registration & Public Filings**
     - *Summary:* `Official foundation registration records for Nigeria and partner jurisdictions, together with brand clearance records.`
     - *Current Disclosure:* `Official registration certificates and registry numbers are published directly in this vault as filings are completed.`
     - *Category:* `Entity & Banking`
     - *Status:* `FOUNDING RECORD`
     - *Action Copy:* `Published in Vault`
  2. **`KGF-BNK-002` | Verified Bank & Escrow Disclosures**
     - *Summary:* `Dedicated Foundation settlement accounts (NGN and multi-currency USD/GBP/EUR) verified via dual-signatory Board mandate prior to activating Paystack, Flutterwave, or Direct Bank Wire.`
     - *Current Disclosure:* `Dual-signatory settlement accounts opening post-incorporation; institutional wire coordinates issued directly upon donor onboarding.`
     - *Category:* `Entity & Banking`
     - *Status:* `GATED POST-KYC`
     - *Action Copy:* `Request Institutional Briefing` (`/#get-involved`)
  3. **`KGF-NDPA-003` | NDPA (Nigeria Data Protection Act 2023) Privacy Notice & Cookie Consent**
     - *Summary:* `Plain-language lawful-basis disclosure covering supporter inquiries, newsletter opt-ins, applicant records, consent-gated analytics, data subject rights, and zero-telemetry guarantees for anonymous whistleblower submissions.`
     - *Current Disclosure:* `Active pre-launch NDPA 2023 framework governing all site forms and consent records.`
     - *Category:* `Privacy & NDPA`
     - *Status:* `ACTIVE FRAMEWORK`
     - *Action Copy:* `Review NDPA Notice` (`/legal/ndpa-privacy`)
  4. **`KGF-POL-004` | Donor Acceptance & Gift Due Diligence Policy**
     - *Summary:* `Governs source-of-funds screening, anti-money laundering (AML/CFT) checks, reputational and values alignment, single-donor concentration caps (~20%), and the Board's authority to decline or return conflicted contributions.`
     - *Current Disclosure:* `Charter policy finalized for inaugural Board ratification.`
     - *Category:* `Governance Policies`
     - *Status:* `AWAITING BOARD RATIFICATION`
     - *Action Copy:* `Published Post-Ratification`
  5. **`KGF-AUD-005` | Annual Statutory Financial Audits**
     - *Summary:* `Independent external audit of pooled capital, Core Endowment (4–5% annual spend), Opportunity Fund disbursements, Kismet Capital recoverable facilities, and the 15% combined Kismet Lab / Open Window cap.`
     - *Current Disclosure:* `Year 0 Pre-Launch Baseline — Zero Disbursements to Date; First Annual Statutory Audit Scheduled Post-Year 1 Close.`
     - *Category:* `Audits & Theory of Change`
     - *Status:* `YEAR 0 BASELINE`
     - *Action Copy:* `First Audit Post-Year 1`
  6. **`KGF-TOC-006` | Theory of Change & Measurement Framework**
     - *Summary:* `Public baseline methodology defining how Skills to Work, Capital Access, Healthy Communities, and Clean Energy & Resilience contribute to the Community Opportunity Index—published alongside what works and what does not.`
     - *Current Disclosure:* `Founding Edition summary live on our Research Spotlight; full PDF released upon Board ratification.`
     - *Category:* `Audits & Theory of Change`
     - *Status:* `FOUNDING EDITION`
     - *Action Copy:* `View Research Spotlight` (`/#research`)

### [BACKEND / CMS FIELDS]

- **Provider-Agnostic `CMSAdapter` & Supabase Contract (`AuditDocumentRecord`):**
  ```ts
  export type VaultCategory =
    | 'entity_banking'
    | 'privacy_ndpa'
    | 'governance_policies'
    | 'audits_toc';

  export type VaultDocStatus =
    | 'published'
    | 'pre_launch_pending'
    | 'gated_post_kyc'
    | 'year_0_baseline';

  export interface AuditDocumentRecord {
    docCode: string;           // e.g. 'KGF-REG-001'
    title: string;
    summary: string;
    category: VaultCategory;
    status: VaultDocStatus;
    statusBadgeLabel: string;
    disclosureNote: string;         // Human-readable public note shown when registryNumber is null
    registryNumber: string | null;  // Populated upon issuance (e.g., CAC number)
    targetUrl: string | null;       // null when gated/pending; valid route/PDF URL when published
    sha256Checksum?: string;        // Optional integrity hash for published PDFs
    effectiveDate: string | null;
    boardApproved: boolean;
  }
  ```
- **Supabase Table (`audit_vault_documents`):**
  - Public `SELECT` RLS policy permits reading active index rows; `INSERT`/`UPDATE`/`DELETE` restricted exclusively to `SUPABASE_SERVICE_ROLE_KEY`.
  - PDF/policy binaries stored in a public read-only bucket with immutable versioned keys and SHA-256 checksums displayed in `IBM Plex Mono`.
- **Dynamic UI States:**
  1. **Empty:** If a user's search query or category filter matches `0` documents, render a clean `#F6F2EA` empty state inside the table body: `"No compliance documents matched '{query}'."` with a single `#18244B` `"Reset filters"` button. If the remote vault index is empty pre-launch, render the 6 canonical Year 0 Pre-Launch baseline records.
  2. **Loading:** Display 6 table-row skeletons (`height: 68px`, `#EFEAE0`) matching column widths while hydrating live document checksums/dates.
  3. **Validation:** Validate search input length (`<= 80` chars, stripped of control characters) client-side; validate CMS/Supabase document records server-side so any row marked `status === 'published'` MUST contain a non-placeholder `targetUrl` and `boardApproved === true` (preventing broken or unratified `"published"` links).
  4. **Success:** Filtered document rows update instantaneously with live match count (`Showing 6 of 6 disclosures`), accurate status badges, and verified links or honest pre-launch status notes.
  5. **Error:** If live Supabase/CMS vault retrieval fails, fall back cleanly to the verified static pre-launch vault index and display a non-blocking alert strip (`#9A6C13` border on `#FFFFFF`): `"Live vault metadata could not be refreshed. Showing verified Year 0 pre-launch disclosures. For urgent due-diligence requests, email obinnaezeala.c@gmail.com."`

---

## Block 3.5 — Independent Whistleblower Portal (`/about#whistleblower`)

### [UI/LAYOUT NOTE]

- **Layout & Grid:**
  - **Protected Intake Band (`#F6F2EA` Warm Stone Parchment, `padding: 88px 24px`):** 12-column grid (`max-width: 1200px`, `gap: 40px`).
  - **Left 5 Columns — Independent Safeguard & One-Way Security Brief:** `#18244B` Deep Midnight Indigo card (`padding: 36px`, `border-radius: 8px`, `border-top: 4px solid #D8A63B`) detailing reportable categories, non-retaliation guarantee, **Zero-PII Anonymous Mode**, strict one-way intake boundary (explaining clearly why no unauthenticated web status-lookup exists), and explicit channel isolation (**WhatsApp is never used for whistleblower intake**).
  - **Right 7 Columns — Confidential Intake Form (`#FFFFFF` Crisp Ivory White, `padding: 40px`, `border: 1px solid #DDD6C7`, `border-radius: 8px`):**
    - Clean single-column vertical form flow with generous spacing (`gap: 20px`), unmistakable required markers, live character counter (`IBM Plex Mono`), and a prominent toggle for **Anonymous Submission (Recommended if concerned about identity)** vs. **Named Submission**.
    - Hidden honeypot field (`aria-hidden="true"`, `tabindex="-1"`, CSS off-screen—not `display: none` only) to trap automated bots without breaking accessibility.
- **Color & Typography Tokens:**
  - Left Security Card (`#18244B`): `#D8A63B` `IBM Plex Mono 600` eyebrow (`INDEPENDENT AUDIT & RISK OVERSIGHT`), `#F6F2EA` `Cormorant Garamond 700` heading, `rgba(246, 242, 234, 0.90)` `Source Sans 3 400` body, `#D8A63B` hairline dividers.
  - Right Form Card (`#FFFFFF`): `#18244B` `Manrope 700` field labels (`0.9375rem`), `#46516F` `Source Sans 3 400` helper text (`0.875rem`), `#DDD6C7` `1px` input borders (`2px solid #18244B` on focus), `#9A6C13` `IBM Plex Mono 600` notice badges (`4.64:1` AA on `#FFFFFF`).
  - Submit Button: High-authority `#18244B` Deep Midnight Indigo primary button (`#FFFFFF` text, `>= 18.67px` `Manrope 700`, `min-height: 52px`)—**deliberately NOT `#C85A17` Terracotta Amber**, because `#C85A17` is strictly reserved for `Donate / Partner With Us` CTAs per `BRAND-GUIDE.md` §3.
  - Validation / Error State: `#B42318` accessible crimson border + inline icon + text (`>= 5.8:1` on `#FFFFFF`) paired with `role="alert"` summary.
  - Success State (One-Time Reference Receipt): `#FFFFFF` card with `3px solid #1F6E66` Deep Savanna Teal accent border, `#1F6E66` `IBM Plex Mono 700` one-time Case Reference ID display box (`KGF-WB-XXXX-XXXX`), copy-to-clipboard button, and explicit warning that the ID is displayed **once only**.
- **Motion & Reduced Motion:** Mode switch (`Anonymous` <-> `Named`) hides/shows optional contact fields cleanly without distracting bounce; `prefers-reduced-motion: reduce` disables transitions.
- **Accessibility / ARIA:** `<section id="whistleblower" aria-labelledby="wb-heading">`; `<fieldset>` grouping for `Reporting Mode (Anonymous / Named)` and `Concern Category`; `aria-invalid="true"` + `aria-describedby` wired to inline error text; `aria-live="assertive"` on submission error/success container so screen readers immediately announce the one-time Case Reference ID.

### [FINAL COPY]

- **Left Card Eyebrow (`#D8A63B` on `#18244B`):** `PRIVATE & SAFE REPORTING`
- **Left Card Heading (`#wb-heading`):**
  `See Something Wrong? Speak Up Safely.`
- **Left Card Body Copy:**
  `Kismet has zero tolerance for fraud, bribery, misuse of funds, harassment, unfair treatment, or privacy breaches. Reports sent here go straight to our independent Audit & Risk Committee—never to the person or team you are reporting.`
- **Left Card Security & Privacy Guarantees (Bulleted):**
  - **100% Anonymous Option:** `If you choose to stay anonymous, our server saves zero IP address, zero browser details, zero cookies, and zero tracking data.`
  - **One-Way Private Box:** `To keep you safe, there is no public page where anyone can look up your report. Please write down your one-time Case Reference ID as soon as it appears.`
  - **Never Use WhatsApp for Private Reports:** `Reports here are encrypted end-to-end into our private oversight vault. Please NEVER send private misconduct or safety reports through WhatsApp (+234 813 753 8723).`
  - **Zero Punishment Guarantee:** `No staff member, local partner, business owner, learner, volunteer, or community member will ever be punished for reporting a concern in good faith.`
- **Form Card Header:** `Send a Private Report`
- **Form Helper Subhead:** `Items marked * are required. If you pick Anonymous Report, do not type your name or phone number below.`
- **Form Fields, Labels, Placeholders & Helper Text:**
  1. **How Do You Want to Report?\* (`radio` group):**
     - Option A (Default): `Stay Anonymous (Recommended for Privacy)` — *Helper:* `We do not save your name, email, phone, IP address, or device info.`
     - Option B: `Include My Contact (If You Want a Private Reply)` — *Helper:* `Only our independent oversight officer can see your contact details.`
  2. **Conditional Named Fields (shown only when `Include My Contact` is selected):**
     - `Your Name (Optional)` — Placeholder: `Your full name`
     - `Private Email or Phone Number (Optional)` — Placeholder: `you@example.com or +234...` — *Helper:* `Used only by our independent oversight officer to follow up privately.`
  3. **What Is This Report About?\* (`select`):**
     - Placeholder option: `Choose one...`
     - Options:
       - `Fraud, Bribery, or Missing Funds`
       - `Harassment, Abuse, or Safety Concern`
       - `Unfair Selection or Conflict of Interest`
       - `Data Privacy or NDPA Breach`
       - `False Program Numbers or Fake Results`
       - `Other Governance or Ethics Issue`
  4. **Program, Partner, or Place Involved\* (`text` input):**
     - Label: `Which Program, Partner, or Location Is Involved? *`
     - Placeholder: `e.g., Skills to Work training, Lagos office, or partner name`
     - Helper: `Share what you safely know (up to 160 characters).`
  5. **When Did This Happen? (`date` or `text` input):**
     - Label: `Approximate Date (Optional)`
     - Placeholder: `e.g., November 2026`
  6. **Tell Us What Happened\* (`textarea`):**
     - Label: `What Happened? *`
     - Placeholder: `Share the facts clearly: what happened, who was involved, approximate dates or amounts, and any proof you have. Do not type your own name if you chose Anonymous.`
     - Helper / Counter: `At least 30 characters (up to 5,000 characters).`
  7. **Honest Report Check\* (`checkbox`):**
     - Label: `I confirm I am sharing this concern honestly, and I understand my Case Reference ID will be shown only once after I submit.`
- **Submit Button Label (`#18244B`, `#FFFFFF` text):**
  `Send Private Report`
- **One-Time Success Screen Copy (Displayed Once Only):**
  - **Headline (`#1F6E66` badge + `#18244B` heading):** `Your Private Report Has Been Received`
  - **One-Time Case Reference Box:** `YOUR CASE REFERENCE ID (SHOWN ONCE): {CASE_REF_ID}` · Button: `Copy ID` (`Copied!`)
  - **Critical One-Way Warning:** `Please write down or save this ID right now. For your safety, we cannot show it again once you leave this page. If you chose Anonymous Mode, no IP, browser, or cookie data was saved.`
  - **Action Link:** `Back to Open Records & Audits` (`/about#compliance-vault`)

### [BACKEND / CMS FIELDS]

- **Mandatory Security, NDPA & One-Way Intake Architecture:**
  1. **Server-Mediated Write Only (`POST /api/whistleblower`):**
     - Browser NEVER connects directly to Supabase (`anon` key writes disabled). All submissions pass over HTTPS to an Astro server endpoint (`POST /api/whistleblower`) running with `SUPABASE_SERVICE_ROLE_KEY`.
     - Server enforces IP-independent sliding-window or privacy-preserving rate limiting (e.g., token bucket / ephemeral hashed rate-limit key with short TTL, never persisted alongside report rows), honeypot rejection (`company_website` / `_hp_field` non-empty -> silent `204` or `400` discard), and strict payload/length validation.
  2. **Zero-PII Anonymous Mode & Strict One-Way Boundary:**
     - When `reportingMode === 'anonymous'`:
       - Strip `x-forwarded-for`, `cf-connecting-ip`, `user-agent`, `referer`, and cookie headers before request processing; write `NULL` to `reporter_name`, `reporter_contact`, and store **zero** IP, User-Agent, cookie, or analytics telemetry anywhere in `whistleblower_reports` or server logs.
       - Reject payloads that populate `reporterName` or `reporterContact` while `reportingMode === 'anonymous'` (or require explicit mode selection).
     - **No Public `GET` Lookup:** Do **NOT** create or expose any unauthenticated `GET /api/whistleblower?case_id=...` endpoint (eliminates case-ID enumeration and metadata leaks). Submitters retain the generated one-time reference ID (`KGF-WB-YYYY-XXXXXXXX`) solely for off-platform correspondence with the Independent Ombudsman.
  3. **Supabase Schema & Strict RLS (`whistleblower_reports`):**
     ```sql
     create table if not exists public.whistleblower_reports (
       id uuid primary key default gen_random_uuid(),
       case_reference_id text not null unique,
       reporting_mode text not null check (reporting_mode in ('anonymous', 'named')),
       category text not null check (category in (
         'financial_misconduct',
         'safeguarding',
         'conflict_of_interest',
         'ndpa_privacy_breach',
         'results_misrepresentation',
         'other_governance'
       )),
       program_or_partner_ref text not null check (char_length(program_or_partner_ref) between 2 and 160),
       incident_timeframe text check (incident_timeframe is null or char_length(incident_timeframe) <= 80),
       narrative text not null check (char_length(narrative) between 30 and 5000),
       reporter_name text,
       reporter_contact text,
       good_faith_confirmed boolean not null default false check (good_faith_confirmed = true),
       alert_notification_status text not null default 'pending' check (alert_notification_status in ('pending', 'sent', 'retry_queued')),
       created_at timestamptz not null default now()
     );

     alter table public.whistleblower_reports enable row level security;

     -- Zero public/anon/authenticated direct reads or writes;
     -- Server API route writes exclusively via SUPABASE_SERVICE_ROLE_KEY.
     create policy "block_all_public_access"
       on public.whistleblower_reports
       as restrictive
       for all
       to anon, authenticated
       using (false)
       with check (false);
     ```
  4. **Metadata-Only Resend Alert & WhatsApp Exclusion:**
     - After Supabase inserts the row, the server calls **Resend** (`RESEND_API_KEY`) to notify the Audit & Risk Committee / Independent Ombudsman inbox configured in server-only `OMBUDSMAN_ALERT_EMAIL`.
     - **Sanitized Alert Rule:** The Resend email body MUST contain **metadata only**: `case_reference_id`, `category`, `reporting_mode`, and `created_at` UTC timestamp. **NEVER** include `narrative`, `program_or_partner_ref`, `reporter_name`, or `reporter_contact` in email payloads.
     - **WhatsApp Prohibition:** **WhatsApp Cloud API (`+234 813 753 8723`) MUST NOT be invoked, triggered, or linked** for confidential whistleblower submissions or alerts.
  5. **DB-First Partial-Failure Isolation:**
     - Once the Supabase `INSERT` commits, the submission is durable. If the subsequent **Resend** metadata alert fails or times out:
       - Update `alert_notification_status = 'retry_queued'` (or write to an internal retry queue/log with metadata only—no PII/narrative).
       - Still return HTTP `201 Created` (`Success` state) to the user with their one-time `case_reference_id` so the reporter is never misled into re-submitting and duplicating sensitive records.

- **TypeScript Intake Payload & Response Contract:**
  ```ts
  export interface WhistleblowerSubmissionRequest {
    reportingMode: 'anonymous' | 'named';
    reporterName?: string;       // Allowed ONLY when reportingMode === 'named'; max 120 chars
    reporterContact?: string;    // Allowed ONLY when reportingMode === 'named'; max 160 chars
    category:
      | 'financial_misconduct'
      | 'safeguarding'
      | 'conflict_of_interest'
      | 'ndpa_privacy_breach'
      | 'results_misrepresentation'
      | 'other_governance';
    programOrPartnerRef: string; // Required, 2–160 chars
    incidentTimeframe?: string;  // Optional, max 80 chars
    narrative: string;           // Required, 30–5000 chars
    goodFaithConfirmed: true;
    _hp_field?: string;          // Must be empty string / undefined
  }

  export interface WhistleblowerSubmissionResponse {
    status: 'accepted';
    caseReferenceId: string;     // Displayed ONCE to submitter; never queryable via GET
    telemetryLogged: false;
  }
  ```

- **Dynamic UI States (All 5 Required):**
  1. **Empty:** Form opens cleanly in `Anonymous Report` default mode; all inputs empty, character counter at `0 / 5000`, submit button active (`Submitting is confidential`), and zero pre-filled personal cookies or local-storage drafts (so shared-device reporters leave no browser trace).
  2. **Loading:** Clicking `Submit Confidential Report` disables the submit button (`aria-busy="true"`), swaps button text to `Encrypting & Filing Confidentially...`, locks fields against double-submit, and displays no third-party tracking spinner.
  3. **Validation:**
     - Client + server enforce: required `category`, `programOrPartnerRef` (`2–160` chars), `narrative` (`30–5000` chars), and `goodFaithConfirmed === true`.
     - If `reportingMode === 'anonymous'` and contact fields somehow contain data, clear/reject cleanly with: `"Anonymous mode cannot store contact details. Switch to Named Report or clear optional contact fields."`
     - Inline `role="alert"` messages focus the first invalid field with clear remediation text (e.g., `"Please provide at least 30 characters describing the concern so the Audit Committee can review it."`).
  4. **Success:**
     - Replaces the form DOM in-memory with the **One-Time Case Reference Receipt** (`KGF-WB-YYYY-XXXXXXXX`) and a `"Copy Reference ID"` action.
     - Clears all form input values from React/Astro client state immediately (`zero residual PII in DOM`).
     - Triggers identically whether both Supabase + Resend succeeded OR Supabase succeeded while Resend queued a server-side retry (**DB-first partial-failure isolation**).
  5. **Error:**
     - Triggered ONLY when Supabase persistence fails, rate limiting (`429`) triggers, or a network interruption occurs before server confirmation.
     - Preserves the user's unsent form text in-memory only (never in `localStorage`) so they can retry without retyping, displays a clear non-technical `#B42318` alert banner (`role="alert"`), and provides the offline/fallback escalation channel:
       `"We could not securely save your report right now. Please try submitting again in a moment, or check our Compliance & Audit Vault for the published independent oversight contact. Do not send confidential whistleblower reports via WhatsApp."`

---

## Section 3 Completion Summary

Sections **1 (`SECTION-01-GLOBAL-NAVIGATION.md`)**, **2 (`SECTION-02-HOMEPAGE.md`)**, and **3 (`SECTION-03-ABOUT-AND-GOVERNANCE.md`)**—along with `00-ALIGNMENT-AND-RECONCILIATION.md`—have been updated to remove all bracketed placeholders in favor of publication-ready progressive disclosure and null-safe backend states. Continue to **Sections 4–6** (`SECTION-04-PROGRAM-DETAIL-PAGES.md`, `SECTION-05-GIVE-AND-PARTNER-HUB.md`, `SECTION-06-KNOWLEDGE-HUB-EBOOKS-SEMINARS.md`).
