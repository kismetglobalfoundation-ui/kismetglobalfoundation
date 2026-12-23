# Section 2: Homepage (`/`) — Publication-Ready Copy, Layout & Backend Specification

> **Document Scope:** Section 2 of 9 (Homepage — All 8 Blocks)  
> **Target Route & Anchors:** `/` (`/#top`, `/#impact`, `/#capital-stack`, `/#programs`, `/#enablers`, `/#get-involved`, `/#research`, `/#launch-event`, `/#newsletter`)  
> **Design System:** `BRAND-GUIDE.md` v2.0 (`60/30/10` Warm Stone Parchment `#F6F2EA`, Crisp Ivory White `#FFFFFF`, Deep Midnight Indigo `#18244B`, Slate Indigo `#46516F`, Sovereign Warm Gold `#D8A63B`, Burnished Ochre `#9A6C13`, Terracotta Amber `#C85A17`, Deep Savanna Teal `#1F6E66`, Warm Limestone `#DDD6C7`)  
> **Data Posture:** Honest Pre-Launch Progressive Disclosure — `0` audited baseline strictly separated from labeled Year 1 pilot targets; zero fabricated specifics and zero visible bracketed placeholders; provider-agnostic `CMSAdapter` and `InternationalCardGateway`.

---

## Global Homepage Contracts & Shared Interfaces

### 1. Canonical Route, Currency & Pre-Launch Donate Handoff
- **Section 1 Currency Integration:** All primary `#C85A17` Donate CTAs on `/` carry the active currency selected in the Section 1 Global Navigation Bar (`NGN`, `USD`, `GBP`, or `EUR`) via `/donate?currency={selected}` (with an inline `#donate-prelaunch` Founding Pledge & CAC-Gate Notice modal/drawer fallback while Phase 4 live payment processing awaits CAC registration, bank KYC, and NDPA sign-off).
  - `NGN` routes to **Paystack** or **Flutterwave** (post-KYC).
  - `USD`, `GBP`, and `EUR` route to the provider-agnostic **`InternationalCardGateway`** interface (or Direct Bank Transfer / Wire).
- **Impact Reporting Currency Boundary:** Monetary KPIs in Block 2 (`Total Capital Pooled`, `Capital Recycled`) report strictly in **`USD`** as the foundation's audited reporting currency and **never** auto-convert dynamically from the Section 1 Donation Currency Selector without a verified institutional FX feed.

### 2. Provider-Agnostic TypeScript Interfaces (Shared Across Homepage Blocks)
```ts
// Provider-agnostic CMS abstraction — no coupling to a specific CMS vendor
export interface CMSAdapter {
  getHomepageContent(locale?: 'en'): Promise<HomepageContent>;
  getPrograms(): Promise<ProgramPillar[]>;
  getSpotlights(limit?: number): Promise<EditorialSpotlight[]>;
}

export interface InternationalCheckoutMetadata {
  donorEmail: string;
  fundAllocation?: 'core_endowment' | 'opportunity_fund' | 'partnership_programs' | 'kismet_capital' | 'unrestricted';
  programSlug?:
    | 'skills-to-work'
    | 'capital-access'
    | 'healthy-communities'
    | 'clean-energy-resilience'
    | 'food-nutrition'
    | 'charity-giveaways'
    | 'general';
  pledgeReference: string;
  ndpaConsentTimestamp: string;
}

// Provider-agnostic international card gateway for USD / GBP / EUR (post-KYC)
export interface InternationalCardGateway {
  readonly providerName: string;
  createCheckoutSession(
    currency: 'USD' | 'GBP' | 'EUR',
    amountMinor: number,
    metadata: InternationalCheckoutMetadata
  ): Promise<{ checkoutUrl: string; sessionReference: string }>;
  verifyWebhookSignature(rawBody: string, headers: Record<string, string | undefined>): Promise<boolean>;
}

export interface DocumentaryPhotoAsset {
  src: string;
  alt: string;
  location: string;
  localPartner: string;
  context: string;
  photographerCredit: string;
  consentDocumented: boolean;
}
```

---

## Block 1: Hero (`/#top`)

### [UI/LAYOUT NOTE]
- **Surface & Palette:** Full-bleed **Deep Midnight Indigo (`#18244B`)** editorial split band.
  - **Left Column (`55%` desktop):** Eyebrow, primary `Cormorant Garamond` `700` display headline (`clamp(3.25rem, 6.4vw, 6.25rem)`, `line-height: 0.96`, `letter-spacing: -0.025em`, `#FFFFFF` with `"made fair."` in `#D8A63B` Sovereign Warm Gold at large display scale `>= 3.0:1`), canonical Vision & Mission summary in `Source Sans 3` (`1.125rem`–`1.25rem`, `#F6F2EA`), and action row.
  - **Right Column (`45%` desktop):** Concept 08 dark brand reveal context + full-bleed unretouched documentary portrait panel framed with a `1px solid rgba(221, 214, 199, 0.25)` border.
  - **Brand Mark Rule:** Render **Concept 08 Dark** (`public/brand/kismet-global-foundation-logo-dark.svg`, min width `160px`) inside a dedicated `#18244B` reveal header strip or solid `#18244B` corner scrim with at least `1× cap-height of K` clear space. Below `160px` container width (or on compact viewports), swap immediately to **Clean Icon B1 Dark** (`public/brand/kismet-kgf-monogram-dark.svg`, min width `32px`). Never use circular seals or place marks over un-scrimmed photography.
  - **Documentary Photography & Scrim:** Apply a directional `#18244B` linear scrim (`linear-gradient(180deg, rgba(24, 36, 75, 0.12) 0%, rgba(24, 36, 75, 0.88) 100%)`) at the lower edge so the `Location · Local Partner · Context` caption (`#F6F2EA`, `IBM Plex Mono` `12px`) achieves `>= 7:1` contrast.
- **CTA & Contrast Rules (WCAG 2.1 AA):**
  - Primary Donate CTA: `#C85A17` Terracotta Amber fill, `#FFFFFF` text, **`Manrope` `700` at `19px` (`1.1875rem`, exceeding the `18.67px` large-bold AA threshold for `~4.26:1`)**, `min-height: 52px`, `padding: 14px 28px`, focus ring `2px solid #F6F2EA` with `2px` offset.
  - Secondary CTA (`Explore our four programs`): `#FFFFFF` text on transparent `#18244B` surface with `1px solid #DDD6C7` border (`Manrope` `600`, `16px`).
- **Bottom Hero Ribbon:** Full-width `#FFFFFF` strip (or `#F6F2EA` band with `#18244B` `Manrope` `700` `13px` uppercase tracked text separated by `#D8A63B` square/circle dots and `1px solid #DDD6C7` bottom border).
- **Responsive Breakpoints:**
  - `>= 1024px`: 2-column grid (`1.12fr 0.88fr`, `gap: 48px`), hero padding `72px clamp(24px, 7vw, 112px) 104px`.
  - `768px–1023px`: 2-column compact split (`1fr 0.8fr`, `gap: 32px`).
  - `< 768px`: Single column stack; headline above documentary photo (`aspect-ratio: 4/3`); primary Donate CTA spans full container width (`min-height: 52px`).
- **Motion & Reduced Motion:** Initial Concept 08 gold `K` dawn-arc reveal draws along SVG path (`0.9s cubic-bezier(0.22, 1, 0.36, 1)`) on first load. Under `prefers-reduced-motion: reduce`, render static final SVG state immediately with zero opacity/transform transition.

### [FINAL COPY]
- **Brand Reveal Caption / Alt Text:** `Kismet Global Foundation — Concept 08 Wordmark`
- **Eyebrow (`Manrope` `700`, `13px`, `#D8A63B` uppercase tracked on `#18244B`):**
  `BASED IN LAGOS · LED BY THE GLOBAL SOUTH`
- **Primary Display Headline (`H1` — `Cormorant Garamond` `700`):**
  `Fortune, made fair.`
- **Vision Statement (Lead Manifesto Line — `Manrope` `600`):**
  `A world in which where you were born no longer decides what you can become.`
- **Mission Lead Paragraph (`Source Sans 3` `400`):**
  `We bring generous people and organizations together to give everyone a fair start in life: practical skills, business loans, good healthcare, and clean solar power. Based in Lagos and led by a majority Global South Board, we work through trusted local partners and reuse repaid loan support so every naira and dollar helps more than one person.`
- **Primary CTA Button (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`):**
  `Donate` *(routes to `/donate?currency={selectedCurrency}` or opens `#donate-prelaunch` Founding Pledge notice)*
- **Primary CTA `aria-label`:**
  `Donate or pledge support to Kismet Global Foundation`
- **Secondary CTA Link:**
  `See our six programs` *(routes to `/#programs`)*
- **Pre-Launch Notice Microcopy (below CTA row, `#DDD6C7`, `13px`):**
  `Getting ready for launch: live card and Naira donations will open after our CAC registration and bank checks are complete. Early pledges and partner inquiries are open today.`
- **Documentary Portrait Caption Format (`Location · Local Partner · Context` — dynamically rendered from consented CMS photo metadata):**
  `Lagos, Nigeria · Local Training Partner · Instructors and young apprentices checking solar repair tools in morning light`
- **Documentary Portrait Alt Text Format:**
  `Natural-light photo in Lagos, Nigeria showing young learners and local trainers working on equipment plans together.`
- **Hero Bottom Ribbon (`3` Pillars separated by `#D8A63B` markers):**
  `Local leadership` · `Reused funding` · `Open results`

### [BACKEND / CMS FIELDS]
- **CMS Schema (`CMSAdapter.getHomepageContent().hero`):**
  ```ts
  export interface HeroCMSBlock {
    eyebrow: string; // max 48 chars
    headline: string; // canonical: "Fortune, made fair."
    visionStatement: string; // canonical Vision
    missionSummary: string; // canonical Mission + Capital Recycling summary
    primaryCtaLabel: string; // "Donate"
    secondaryCtaLabel: string; // "Explore our four programs"
    secondaryCtaHref: '/#programs';
    prelaunchNotice: string;
    ribbonItems: [string, string, string]; // ["Local knowledge", "Shared capital", "Open results"]
    portrait: DocumentaryPhotoAsset;
    brandAssetDarkPath: '/brand/kismet-global-foundation-logo-dark.svg';
    compactMonogramDarkPath: '/brand/kismet-kgf-monogram-dark.svg';
  }
  ```
- **Pre-Launch Donate Notice (`#donate-prelaunch`) Integration Hook:**
  - Accepts `currency` query parameter (`NGN` | `USD` | `GBP` | `EUR`), defaulting to `USD` if invalid.
  - Displays pre-launch route status (`NGN`: Paystack / Flutterwave pending CAC/KYC; `USD`/`GBP`/`EUR`: `InternationalCardGateway` or Direct Wire pending CAC/KYC) and links directly to `/#get-involved` (`institutional_donor_inquiries`) or WhatsApp concierge (`+234 813 753 8723`).
- **Dynamic UI States (CMS Hydration & Pre-Launch Donate Notice):**
  1. **Empty:** If `CMSAdapter.getHomepageContent()` returns `null` or no consented documentary portrait is uploaded yet, render the verified static canonical copy alongside a clean `#18244B` architectural Concept 08 Dawn-Arc editorial frame (`"Fortune, made fair. · Lagos & Global South"`, zero broken `<img>` icons and zero raw placeholder text).
  2. **Loading:** Render SSR/static initial HTML immediately with zero layout shift; if live CMS preview mode is active, display a `1px` `#D8A63B` skeleton pulse inside the photo container only (`aria-busy="true"`).
  3. **Validation:** Validate CMS hero payload with strict length and lexicon checks (reject empty `headline`, reject any text containing prohibited passive-recipient terms, verify `portrait.consentDocumented === true`); on validation failure, fall back automatically to verified static constants and log a server warning.
  4. **Success:** Hero copy, Concept 08 dark mark, and documentary portrait with `Location · Local Partner · Context` caption render cleanly; `#C85A17` Donate CTA appends `?currency={activeCurrency}` and activates `#donate-prelaunch` or `/donate`.
  5. **Error:** On CMS fetch timeout/5xx or image load failure, gracefully fall back to verified static copy and SVG Dawn-Arc architectural frame with `aria-live="polite"` non-blocking notice only in CMS preview mode (never expose raw stack traces to public visitors).

---

## Block 2: Live Impact Bar (`/#impact`)

### [UI/LAYOUT NOTE]
- **Surface & Palette:** Crisp Ivory White (`#FFFFFF`) elevated full-width bar resting over `#F6F2EA` Warm Stone Parchment, bordered top and bottom by `1px solid #DDD6C7` Warm Limestone rules.
- **Header & Mode Toggle Bar:**
  - Left: Eyebrow (`#9A6C13` Burnished Ochre on `#FFFFFF` = `4.64:1` AA normal contrast) + Section heading (`#18244B` `Manrope` `700`).
  - Right: Segmented control (`role="tablist"` / `aria-label="Impact data view"`) switching between **`Audited Live (Pre-Launch)`** (default) and **`Year 1 Pilot Targets`**, plus currency boundary badge (`USD Reporting Currency`) and `Last Audited` timestamp in `IBM Plex Mono` (`12px`, `#46516F`).
- **5-KPI Grid:**
  - Desktop (`>= 1200px`): 5 equal columns (`repeat(5, minmax(0, 1fr))`) separated by `1px solid #DDD6C7` vertical hairlines (`padding: 24px 20px`).
  - Tablet (`768px–1199px`): 3 columns top row, 2 columns bottom row.
  - Mobile (`< 768px`): Single column stacked cards with `1px solid #DDD6C7` horizontal dividers.
- **Typography & Metric Styling:**
  - Metric Value: `Manrope` `800`, `clamp(1.75rem, 2.6vw, 2.375rem)`, `font-variant-numeric: tabular-nums`, `#1F6E66` Deep Savanna Teal for audited/pilot numeric figures (`>= 5.8:1` on `#FFFFFF`).
  - Status Pill: `IBM Plex Mono` `600`, `11px`, uppercase:
    - Audited Live mode: `#18244B` text on `#F6F2EA` pill with `1px solid #DDD6C7` (`PRE-LAUNCH · AUDITED BASELINE`).
    - Year 1 Pilot Target mode: `#1F6E66` text on `rgba(31, 110, 102, 0.08)` pill (`YEAR 1 PILOT TARGET`).
  - Methodology Tooltip Trigger: Accessible `<button type="button">` (`24px × 24px` hit target padded to `44px × 44px` click area, `aria-describedby="coi-tooltip"`) beside `Community Opportunity Index`, opening on click/Enter/Space/hover and dismissing on `Escape`.

### [FINAL COPY]
- **Eyebrow (`#9A6C13` on `#FFFFFF`):**
  `OPEN NUMBERS & HONEST RESULTS`
- **Heading (`H2` — `Manrope` `700`):**
  `We show every naira and dollar openly—before and after our first grant.`
- **Data Mode Toggle Buttons:**
  - Tab 1 (Default Active): `Verified Numbers (Pre-Launch)`
  - Tab 2: `Year 1 Pilot Goals`
- **Reporting Currency Boundary Note (`IBM Plex Mono` `12px`):**
  `SHOWN IN USD · All public totals are checked and shown in US Dollars so figures stay clear across countries.`
- **Last Audited Stamp (`IBM Plex Mono` `12px`):**
  `AUDIT STATUS: Starting at Zero — First Independent Audit Coming After Year 1`
- **5 Required KPI Cards:**

| # | KPI Label | Verified Numbers (Pre-Launch Default) | Year 1 Pilot Goals (Toggle View) | Helper / Definition Microcopy |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Total Money Pooled** | `$0` *(Status badge: `BEFORE FIRST GRANT`)* | `$5M–$25M` *(Status badge: `EARLY FUNDING GOAL` · First 3–6 months; cash + pledges)* | `Total funds given or pledged by donors, partners, and diaspora supporters.` |
| **2** | **Money Reused (Recycled)** | `$0` *(Status badge: `BEFORE FIRST GRANT`)* | `$5M Pool` *(Status badge: `YEAR 1 LOAN GUARANTEE GOAL` · Shared with 3–5 local lenders)* | `Loan support paid back by growing businesses and used again to help the next business.` |
| **3** | **People Reached** | `0` *(Status badge: `BEFORE FIRST GRANT`)* | `133,000+` *(Status badge: `YEAR 1 PILOT GOAL` · 3,000 youth, ~10,000 small businesses, ~100,000 clinic/water users, 20,000 solar homes)* | `Youth, small business owners, clinic visitors, and families reached with local partners.` |
| **4** | **Women Included** | `0%` *(Status badge: `BEFORE FIRST GRANT`)* | `At least 50%` *(Status badge: `YEAR 1 MINIMUM` · Across job training & small business loans)* | `Share of our job training and small business support going directly to women.` |
| **5** | **Community Opportunity Score** | `0.00 / 100` *(Status badge: `STARTING SOON`)* | `Set in Year 1` *(Status badge: `FIRST BENCHMARK` · Measured at pilot start)* | `A simple score (0–100) showing how jobs, credit, healthcare, and power improve in a community.` |

- **Community Opportunity Score Tooltip Copy (`#coi-tooltip`):**
  `Community Opportunity Score (0–100): A simple scorecard we track with local partners across four areas—jobs and skills, fair business loans, healthcare and clean water, and steady power. It starts at 0.00 until our first partner project collects real community numbers.`
- **Pre-Launch Transparency Footer Strip (inside Impact Bar):**
  `Why are these numbers zero? We never pretend future plans are already done. Numbers only move here after real money is spent and checked by independent auditors. See how we measure results ->` *(links to `/#research`)*

### [BACKEND / CMS FIELDS]
- **Supabase Table (`impact_metrics`) & API Route (`GET /api/impact-metrics`):**
  ```sql
  -- Read-only public view / API-served table; writes restricted to service_role (Audit Committee sign-off)
  create table public.impact_metrics (
    id uuid primary key default gen_random_uuid(),
    metric_key text not null unique check (metric_key in (
      'total_capital_pooled_usd',
      'capital_recycled_usd',
      'people_reached',
      'women_prioritized_pct',
      'community_opportunity_index'
    )),
    display_label text not null,
    audited_live_value numeric(16,2) not null default 0,
    audited_live_display text not null default '0',
    pilot_target_display text not null,
    reporting_currency text not null default 'USD' check (reporting_currency = 'USD'),
    is_pilot_target boolean not null default true,
    audit_status text not null default 'pre_launch_baseline' check (
      audit_status in ('pre_launch_baseline', 'provisional_unaudited', 'independently_audited')
    ),
    last_audited_at timestamptz,
    methodology_note text not null,
    updated_at timestamptz not null default now()
  );
  ```
- **RLS Policy:** Enable RLS on `impact_metrics`; allow `SELECT` for verified public view/anon read, restrict `INSERT` / `UPDATE` / `DELETE` exclusively to `SUPABASE_SERVICE_ROLE_KEY` behind authenticated admin approval.
- **Dynamic UI States:**
  1. **Empty:** If `impact_metrics` returns `0` rows or missing keys, do not hide the bar; render the static verified Pre-Launch Baseline (`$0` / `0` / `0%` / `0.00 / 100`) with badge `PRE-LAUNCH BASELINE` and pilot brief target (`$5M–$25M` founding commitment range).
  2. **Loading:** Keep static SSR baseline values visible on first paint; if user triggers manual refresh or CMS live sync, display an inline `IBM Plex Mono` `SYNCING AUDITED LEDGER...` status indicator (`aria-live="polite"`) without zeroing out existing labels.
  3. **Validation:** Validate API payload against allowed `metric_key` enum, enforce `reporting_currency === 'USD'`, and reject negative numbers or `women_prioritized_pct > 100` / `community_opportunity_index > 100`. Invalid records fall back to verified pre-launch defaults.
  4. **Success:** Renders all 5 KPIs cleanly in `Manrope` tabular numerals with instant keyboard/click toggling between `Audited Live (Pre-Launch)` and `Year 1 Pilot Targets` and full COI tooltip accessibility.
  5. **Error:** If Supabase API request fails or times out, fall back to build-time pre-launch baseline values and display a subtle `#46516F` note (`Unable to refresh live audit feed right now; displaying verified pre-launch baseline.`).

---

## Block 3: Kismet Capital Stack Interactive Scroll Explainer (`/#capital-stack`)

### [UI/LAYOUT NOTE]
- **Surface & Palette:** Warm Stone Parchment (`#F6F2EA`) canvas containing a 2-column sticky editorial layout (`max-width: 1280px`, `padding: 96px clamp(24px, 7vw, 112px)`).
  - **Left Column (`45%`, sticky `top: 112px` on desktop):** Section intro + interactive 4-tier visual stack diagram (`#FFFFFF` elevated card frame with `1px solid #DDD6C7` border, `2px` `#D8A63B` active tier highlight bar, and `#1F6E66` Teal indicator on Tier 4 **Kismet Capital** for capital recycling).
  - **Right Column (`55%`):** 4 narrative tier chapters stacked vertically for scroll-triggered progression (`Lenis` smooth scroll + `IntersectionObserver` at `threshold: 0.55`).
- **Accessibility & `prefers-reduced-motion` Tabbed Fallback:**
  - Every tier is reachable via a visible keyboard-accessible tab bar (`role="tablist"`, `aria-label="Kismet Capital Stack tiers"`) pinned inside the left visual stack (`01 Core Endowment`, `02 Opportunity Fund`, `03 Partnership Programs`, `04 Kismet Capital`).
  - When `@media (prefers-reduced-motion: reduce)` is active—or on mobile `< 900px`—automatically disable scroll-hijacking / sticky scrub transitions and switch to the deterministic **Tabbed View** (`role="tabpanel"`, `ArrowUp`/`ArrowDown` and `ArrowLeft`/`ArrowRight` navigation, `Home`/`End` support).
  - **WCAG Contrast Guardrail:** Because the outer ground is `#F6F2EA`, any `#9A6C13` text on `#F6F2EA` MUST be `>= 18.67px` `Manrope 700+` (or place `#9A6C13` small labels inside `#FFFFFF` tier cards where contrast is `4.64:1`). Use `#18244B` and `#46516F` for small body/eyebrow text sitting directly on `#F6F2EA`.

### [FINAL COPY]
- **Eyebrow (`#18244B` on `#F6F2EA`, `Manrope` `700`, `13px`):**
  `HOW EVERY DOLLAR WORKS MORE THAN ONCE`
- **Heading (`H2` — `Cormorant Garamond` `700`, `#18244B`):**
  `How Kismet Uses Money (The Kismet Stack)`
- **Section Intro (`Source Sans 3` `400`, `#46516F`):**
  `Ordinary charity spends a donation once and has to ask again next year. Kismet splits money into four smart buckets—saving for the future, funding urgent needs now, teaming up with big partners, and lending money that comes back to help someone else.`
- **4 Interactive Tiers:**

1. **Tier 01 — Core Endowment**
   - **Mono Badge (`IBM Plex Mono` on `#FFFFFF`):** `BUCKET 01 · LONG-TERM RESERVE`
   - **Target Rule Pill:** `About 25% of funds · Spends 4–5% each year`
   - **Headline (`Manrope` `700`):** `Core Endowment`
   - **Description (`Source Sans 3`):** `A permanent savings fund kept invested for the long term. Spending only 4–5% each year pays for steady operations and keeps the foundation standing for decades so local partners are never left halfway.`
   - **Capital Role Note:** `Keeps Kismet independent and steady for generations.`

2. **Tier 02 — Opportunity Fund**
   - **Mono Badge (`IBM Plex Mono` on `#FFFFFF`):** `BUCKET 02 · ACTION FUND`
   - **Target Rule Pill:** `Spent over 5–15 years · Multi-year support`
   - **Headline (`Manrope` `700`):** `Opportunity Fund`
   - **Description (`Source Sans 3`):** `Pooled donations spent steadily over 5 to 15 years to solve urgent problems in jobs, healthcare, and clean power today—instead of keeping money locked away while people wait.`
   - **Capital Role Note:** `Moves meaningful funding into communities right now.`

3. **Tier 03 — Partnership Programs**
   - **Mono Badge (`IBM Plex Mono` on `#FFFFFF`):** `BUCKET 03 · JOINT PROJECTS`
   - **Target Rule Pill:** `Shared budgets · Trusted local partners`
   - **Headline (`Manrope` `700`):** `Partnership Programs`
   - **Description (`Source Sans 3`):** `Joint projects funded together with companies, governments, and trusted local organizations. Every project starts with a named local partner, a clear budget, and an open plan.`
   - **Capital Role Note:** `Brings big funders and local teams to the same table.`

4. **Tier 04 — Kismet Capital**
   - **Mono Badge (`IBM Plex Mono` on `#FFFFFF`, `#1F6E66` accent):** `BUCKET 04 · REUSED MONEY`
   - **Target Rule Pill:** `Loan guarantees · Repaid & reused funds`
   - **Headline (`Manrope` `700`):** `Kismet Capital`
   - **Description (`Source Sans 3`):** `Instead of giving money away once, we back fair loans for small businesses and solar providers. When a business grows and pays back its loan, our backing comes back into the pool to help the next business owner.`
   - **Capital Role Note:** `Reuses funding so every dollar helps more than one family.`

- **Reduced-Motion / Keyboard Helper Caption:**
  `Click any bucket or use your arrow keys to see how each part of the fund works.`

### [BACKEND / CMS FIELDS]
- **Supabase Table (`capital_stack_layers`) & CMS Interface (`CMSAdapter.getHomepageContent().capitalStack`):**
  ```ts
  export interface CapitalStackTier {
    tierOrder: 1 | 2 | 3 | 4;
    slug: 'core-endowment' | 'opportunity-fund' | 'partnership-programs' | 'kismet-capital';
    monoBadge: string;
    allocationRule: string;
    title: string;
    description: string;
    capitalRoleNote: string;
    accentToken: 'indigo' | 'ochre' | 'slate' | 'teal';
    targetAllocationPctDisplay: string | null; // "~25%" for Tier 1; null when allocation is demand-led
  }
  ```
- **Dynamic UI States:**
  1. **Empty:** If `capital_stack_layers` returns empty from Supabase/CMS, fall back seamlessly to the 4 canonical static tier records above (`Core Endowment`, `Opportunity Fund`, `Partnership Programs`, `Kismet Capital`) so the Capital Stack never renders blank.
  2. **Loading:** Render static SSR 4-tier DOM immediately; during async CMS sync, show subtle `1px` `#D8A63B` top progress indicator without shifting scroll anchors.
  3. **Validation:** Validate that all 4 required slugs exist, `tierOrder` is `1..4` without gaps, and Tier 1 retains `~25%` / `4–5%` and Tier 2 retains `5–15 year`. Reject partial/corrupt CMS overrides and retain static defaults.
  4. **Success:** `Lenis` + `IntersectionObserver` highlights the active tier card smoothly on scroll, synced bidirectionally with keyboard `tablist` state (`aria-selected="true"`), or activates static tabbed switching under `prefers-reduced-motion: reduce`.
  5. **Error:** If `Lenis` script fails to load or CMS network call errors, degrade automatically to native CSS `scroll-behavior` + accessible click/keyboard tabs with zero console crash or blocked content.

---

## Block 4: Six Core Program Cards (`/#programs`) & Support Arms (`/#enablers`)

### [UI/LAYOUT NOTE]
- **Part A — Six Core Programs (`/#programs`):**
  - **Surface:** Crisp Ivory White (`#FFFFFF`) full-width band with `1px solid #DDD6C7` top/bottom dividers.
  - **Grid (Balanced 3×2 Editorial Grid):**
    - `>= 1024px`: 3 columns × 2 rows (`repeat(3, minmax(0, 1fr))`), separated cleanly by `1px solid #DDD6C7` hairlines.
    - `640px–1023px`: 2 columns × 3 rows.
    - `< 640px`: 1-column stack with horizontal `#DDD6C7` rules.
  - **Card Anatomy:**
    1. Top row: `IBM Plex Mono` `600` index (`01`–`06`) in `#9A6C13` (on `#FFFFFF` = `4.64:1` AA normal) + right-aligned SDG pills (`IBM Plex Mono` `500`, `11px`, `#18244B` text on `#F6F2EA` surface with `1px solid #DDD6C7` border).
    2. Documentary photo slot (`16:10` aspect ratio, unretouched field photo, bottom `#18244B` scrim with `Location · Local Partner · Context` caption in `#F6F2EA`).
    3. Program title (`Manrope` `700`, `20px`, `#18244B`), concise plain-English description (`Source Sans 3` `400`, `15px`, `#46516F`), capital/partnership tag (`#1F6E66`), and pilot note (`IBM Plex Mono`, `12px`).
- **Part B — Cross-Cutting Enablers (`/#enablers`):**
  - Positioned directly beneath the 6 cards on `#F6F2EA` Warm Stone Parchment inside a crisp 2-column `#FFFFFF` split container (`1px solid #DDD6C7` border, `padding: 36px`), crowned by an explicit `#18244B` governance cap banner: **`Combined Annual Spend Cap: <= 15% of Annual Program Spend`**.
  - Left Card: **Kismet Lab** (Research & Open Data).
  - Right Card: **Open Window** (Flexible Community Grants).
  - Do **not** fabricate unconfirmed sub-allocations; omit exact sub-percentages in UI cards until formally ratified by the Program & Impact Committee (`subAllocationDisplay: string | null`).

### [FINAL COPY]

#### Part A: Six Core Programs (`/#programs`)
- **Eyebrow (`#9A6C13` on `#FFFFFF`):**
  `OUR SIX CORE PROGRAMS`
- **Heading (`H2` — `Cormorant Garamond` `700`, `#18244B`):**
  `A fair start takes more than one thing.`
- **Section Aside (`Source Sans 3` `400`, `#46516F`):**
  `Our six programs support each other—connecting job skills, fair business loans, healthcare, clean power, everyday food and nutrition, and partner-led community giveaways.`

1. **Card `01` — Skills to Work**
   - **Index:** `01`
   - **SDG Badges:** `SDG 04` · `SDG 05` · `SDG 08`
   - **Documentary Photo Caption (`Location · Local Partner · Context`):** `Lagos, Nigeria · Local Training Partner · Young learners practicing electrical and digital skills in an open workshop`
   - **Headline:** `Skills to Work`
   - **Copy:** `Hands-on job training, scholarships, and apprenticeships for young people aged 16–30—with at least half of all spots going to women—so graduates actually get hired or start earning.`
   - **Capital & Pilot Note:** `Year 1 Goal: 3,000 youth in 2 cities · $200–$500 per learner · Trainers paid when graduates earn`

2. **Card `02` — Capital Access**
   - **Index:** `02`
   - **SDG Badges:** `SDG 01` · `SDG 05` · `SDG 08` · `SDG 09`
   - **Documentary Photo Caption (`Location · Local Partner · Context`):** `Lagos, Nigeria · Local Lending Partner · Small business owner checking her stock and fair loan plan`
   - **Headline:** `Capital Access`
   - **Copy:** `We back fair loans through trusted local lenders so women-led and small businesses can grow without harsh collateral walls—and repaid support gets reused for the next business.`
   - **Capital & Pilot Note:** `Year 1 Goal: $5M guarantee pool with 3–5 local lenders · ~10,000 small businesses · $40–$120 backing cost each`

3. **Card `03` — Healthy Communities**
   - **Index:** `03`
   - **SDG Badges:** `SDG 03` · `SDG 06`
   - **Documentary Photo Caption (`Location · Local Partner · Context`):** `West Africa · State & Community Health Partner · Local nurses and technicians checking a neighborhood clinic and clean water point`
   - **Headline:** `Healthy Communities`
   - **Copy:** `Everyday clinic care, preventive health checks, clean drinking water, and safe sanitation—so sickness or bad water never wipes out a family's hard work.`
   - **Capital & Pilot Note:** `Year 1 Goal: 50 communities (~100,000 people) with state health teams · $10–$40 per person/year`

4. **Card `04` — Clean Energy & Resilience**
   - **Index:** `04`
   - **SDG Badges:** `SDG 07` · `SDG 13`
   - **Documentary Photo Caption (`Location · Local Partner · Context`):** `Rural West Africa · Local Solar Partner · Technicians installing rooftop solar panels and solar cold storage for local farmers`
   - **Headline:** `Clean Energy & Resilience`
   - **Copy:** `Affordable pay-as-you-go solar power for homes, shops, and smallholder farms—cutting generator and fuel costs while protecting harvests and the environment.`
   - **Capital & Pilot Note:** `Year 1 Goal: 20,000 off-grid homes with pay-as-you-go solar partners · $50–$150 per household`

5. **Card `05` — Food & Nutrition**
   - **Index:** `05`
   - **SDG Badges:** `SDG 02` · `SDG 03`
   - **Documentary Photo Caption (`Location · Local Partner · Context`):** `Lagos & Ogun, Nigeria · Local Food Bank & Farm Cooperative · Fresh local produce packed for mothers, school children, and neighborhood families`
   - **Headline:** `Food & Nutrition`
   - **Copy:** `No child can learn and no adult can build a future on an empty stomach. We buy directly from local farmers to support school meals, mother-and-child nutrition, and neighborhood food banks.`
   - **Capital & Pilot Note:** `Local-Farm Sourced · Partner Food Banks, School Meals & Maternal Nutrition`

6. **Card `06` — Charity Giveaways (Partnerships)**
   - **Index:** `06`
   - **SDG Badges:** `SDG 01` · `SDG 10` · `SDG 17`
   - **Documentary Photo Caption (`Location · Local Partner · Context`):** `Lagos, Nigeria · Brand & Community Outreach Partner · Volunteers organizing school kits and family food boxes for calm, dignified neighborhood distribution`
   - **Headline:** `Charity Giveaways (Partnerships)`
   - **Copy:** `Direct, respectful community giveaways run together with generous companies, diaspora groups, and local partners—putting essential household goods, school supplies, and seasonal food boxes straight into families' hands with full dignity and open records.`
   - **Capital & Pilot Note:** `Co-Sponsored Outreaches · Brand, Corporate & Diaspora Partnerships · Zero Exploitative Photo-Ops`

- **Pilot Discipline Note (below 6-card grid):**
  `Start Right Before Going Big: In our first 3–6 months, we will sign and fund one strong anchor project with a named local partner—alongside partner-sponsored outreaches—before scaling across all six programs.`

#### Part B: Cross-Cutting Enablers (`/#enablers`)
- **Governance Spend Cap Banner (`#18244B` pill / `#FFFFFF` text):**
  `SPENDING RULE · MAX 15% OF ANNUAL PROGRAM BUDGET COMBINED`
- **Enabler Heading (`Manrope` `700`, `#18244B`):**
  `Two Support Arms — Capped at 15% Combined`
- **Enabler Subheading (`Source Sans 3`, `#46516F`):**
  `Kismet Lab and Open Window keep our work honest and flexible—together they never take more than 15% of yearly program spending, so most money stays in our four core programs.`

1. **Enabler A — Kismet Lab**
   - **Badge (`IBM Plex Mono`):** `SUPPORT ARM 01 · RESEARCH & OPEN DATA · SDGS 9, 16, 17`
   - **Headline:** `Kismet Lab`
   - **Copy:** `Our research and open-data team. Kismet Lab checks real results with independent evaluators, tracks our Community Opportunity Score, and shares honest lessons—including what did not work.`

2. **Enabler B — Open Window**
   - **Badge (`IBM Plex Mono`):** `SUPPORT ARM 02 · FLEXIBLE GRANTS · WITHIN 15% CAP`
   - **Headline:** `Open Window`
   - **Copy:** `A competitive grant pool for urgent, community-led ideas outside our four main programs—helping local teams test smart solutions without losing our core focus.`

### [BACKEND / CMS FIELDS]
- **CMS Schema (`CMSAdapter.getPrograms()`):**
  ```ts
  export interface ProgramPillar {
    index: '01' | '02' | '03' | '04' | '05' | '06';
    slug:
      | 'skills-to-work'
      | 'capital-access'
      | 'healthy-communities'
      | 'clean-energy-resilience'
      | 'food-nutrition'
      | 'charity-giveaways';
    title: string;
    sdgBadges: string[]; // e.g. ['SDG 04', 'SDG 05', 'SDG 08']
    summary: string;
    capitalMechanism: string;
    pilotStatus: 'pilot_candidate' | 'pilot_signed' | 'planned_rollout';
    namedDeliveryPartner: string | null; // null during partner vetting; card displays "Delivery Partner Selection Underway"
    photo: DocumentaryPhotoAsset | null;
  }

  export interface CrossCuttingEnablerConfig {
    combinedSpendCapPercent: 15; // hard ceiling <= 15
    labSubAllocationDisplay: string | null; // null until Board budget ratification
    openWindowSubAllocationDisplay: string | null;
  }
  ```
- **Dynamic UI States:**
  1. **Empty:** If CMS returns zero programs or missing enabler metadata, render the 4 locked canonical pillars (`01`–`04`) and 2 enablers (`<= 15%` combined cap) from typed static defaults, using solid `#F6F2EA` architectural placeholders for missing photos.
  2. **Loading:** Display SSR/static card text immediately with `16:10` `#F6F2EA` shimmer placeholders (`prefers-reduced-motion`: static tone) while documentary images hydrate.
  3. **Validation:** Enforce `programs.length === 6`, valid SDG codes (`SDG 01`–`SDG 17`), `combinedSpendCapPercent <= 15`, non-empty `Location · Local Partner · Context` metadata, and zero prohibited passive-recipient terms.
  4. **Success:** All 4 program cards + 2 enablers render cleanly with high-contrast `#9A6C13` indices on `#FFFFFF`, `#1F6E66` capital badges, and responsive dividers.
  5. **Error:** Image load failure falls back cleanly to a `#18244B` / `#F6F2EA` architectural card header displaying the `Location · Local Partner · Context` metadata without broken-image icons.

---

## Block 5: Audience Segmentation Grid (`/#get-involved`)

### [UI/LAYOUT NOTE]
- **Surface & Palette:** Warm Stone Parchment (`#F6F2EA`) band containing 4 equal Crisp Ivory White (`#FFFFFF`) pathway cards (`2×2` grid on desktop `>= 960px`, `gap: 24px`, `1px solid #DDD6C7` border, `padding: 32px`).
- **CTA Hierarchy & Terracotta Amber Rule:**
  - Card 1 (`Institutional & Sovereign Donors`) houses the **exclusive `#C85A17` Terracotta Amber + `#FFFFFF` (`19px` `Manrope 700+`)** `Partner With Us` / `Request Founding Brief` primary CTA alongside a link to `/donate?currency={selected}`.
  - Cards 2, 3, and 4 use Deep Midnight Indigo (`#18244B`) outlined or solid buttons (`#FFFFFF` text on `#18244B` = `14.5:1` contrast) so `#C85A17` remains strictly reserved for Donor / Partner With Us actions.
- **Interactive Intake Drawer / Modal:** Clicking any pathway button opens a lightweight, accessible intake modal (`aria-modal="true"`, `ESC` close, focus trap) or expands the corresponding pathway form directly inline, submitting via HTTPS `POST /api/intake/{pathway}` to Supabase + Resend admin alert + optional WhatsApp concierge handoff (`+234 813 753 8723`).
- **Card 4 Pathway Switch:** Includes a two-pill selector (`Skilled Volunteering` -> `volunteer_inquiries` vs. `In-Kind & Material Contributions` -> `inkind_contributions`) so both supporter streams map to their distinct Supabase tables cleanly.

### [FINAL COPY]
- **Eyebrow (`#18244B` on `#F6F2EA`, `Manrope` `700`, `13px`):**
  `JOIN THE WORK`
- **Heading (`H2` — `Cormorant Garamond` `700`, `#18244B`):**
  `Four ways to work with us.`
- **Subheading (`Source Sans 3`, `#46516F`):**
  `Whether you want to donate, partner with us on the ground, apply for a program, or share your skills, there is a clear place for you here.`

1. **Pathway 01 — Major Donors, Companies & Sponsors**
   - **Tag (`IBM Plex Mono`, `#9A6C13` on `#FFFFFF`):** `FUNDING & SPONSORSHIP`
   - **Headline (`Manrope` `700`):** `Major Donors, Companies & Sponsors`
   - **Copy:** `Support the Kismet Fund—from long-term savings and 5–15 year action grants to small-business loan guarantees. Early funding goal: $5M–$25M.`
   - **Primary CTA (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`):** `Partner With Us`
   - **Secondary Link:** `Or donate directly` *(routes to `/donate?currency={selected}`)*
   - **Form Fields (Modal/Drawer):** Full Name (`required`), Organization or Group (`required`), Work Email (`required`), Where You Want to Help (`Core Endowment` | `Opportunity Fund` | `Joint Partnership` | `Small Business Guarantees`), Estimated Support Range (`USD` / `NGN` / `GBP` / `EUR`), NDPA Privacy Consent Checkbox (`required`).

2. **Pathway 02 — Local Partners, NGOs & Lenders**
   - **Tag (`IBM Plex Mono`, `#9A6C13` on `#FFFFFF`):** `LOCAL DELIVERY & LENDING`
   - **Headline (`Manrope` `700`):** `Local Partners, NGOs & Lenders`
   - **Copy:** `Do you run a trusted NGO, trade school, microfinance bank, clinic, or solar company with strong community roots? Register your interest to run a Year 1 pilot with us.`
   - **Action Button (`#18244B` + `#FFFFFF`):** `Register as a Partner`
   - **Form Fields:** Contact Name (`required`), Organization Name (`required`), Registration Number (`optional for now`), Main Focus Area (`Skills to Work` | `Capital Access` | `Healthy Communities` | `Clean Energy & Resilience` | `Food & Nutrition` | `Charity Giveaways — Partnerships`), City / State Where You Work (`required`), Short Summary of Your Track Record (`max 600 chars`), NDPA Privacy Consent Checkbox (`required`).

3. **Pathway 03 — Program Applicants (Youth, Business Owners & Communities)**
   - **Tag (`IBM Plex Mono`, `#9A6C13` on `#FFFFFF`):** `LEARNERS, BUSINESS OWNERS & COMMUNITIES`
   - **Headline (`Manrope` `700`):** `Program Applicants`
   - **Copy:** `Want to join Skills to Work job training, get fair small-business credit through Capital Access, or hear about community health and solar projects? Sign up here so we can notify you as soon as applications open.`
   - **Action Button (`#18244B` + `#FFFFFF`):** `Get Notified When Applications Open`
   - **Pre-Launch Honesty Note (`Source Sans 3`, `13px`, `#46516F`):** `Important: All training spots and loans go through named local partners once projects open. Kismet NEVER charges any application fee.`
   - **Form Fields:** Full Name (`required`), Email or WhatsApp Number (`required`), Country / State (`required`), Program You Want (`Skills to Work` | `Capital Access` | `Healthy Communities` | `Clean Energy & Resilience` | `Food & Nutrition` | `Charity Giveaways — Community Outreach`), Who You Are (`Youth / Learner` | `Woman-Led or Small Business Owner` | `Community Representative`), NDPA Privacy Consent Checkbox (`required`).

4. **Pathway 04 — Volunteers & Equipment / Service Donors**
   - **Tag (`IBM Plex Mono`, `#9A6C13` on `#FFFFFF`):** `SKILLS, TIME & USEFUL EQUIPMENT`
   - **Headline (`Manrope` `700`):** `Volunteers & Equipment Donors`
   - **Copy:** `Share your skills—law, accounting, research, engineering, teaching, or photography—or donate useful tools, medical supplies, or solar equipment that our local partners truly need.`
   - **Mode Toggle inside Modal:** `Volunteer Your Skills` | `Donate Equipment or Services`
   - **Action Button (`#18244B` + `#FFFFFF`):** `Volunteer or Give Equipment`
   - **Form Fields (Skills):** Full Name, Email, Your Skill Area, Time You Can Give (`Hours/Month`), City / Remote, NDPA Consent Checkbox.
   - **Form Fields (In-Kind):** Contact Name / Company, Email, Type of Item (`Medical & Health` | `Solar & Clean Energy` | `Training & IT Tools` | `Other`), Condition & Location, NDPA Consent Checkbox.

### [BACKEND / CMS FIELDS]
- **Supabase Table Mapping (5 Dedicated Intake Tables — Server-Mediated `POST /api/intake/*` via `SUPABASE_SERVICE_ROLE_KEY`, RLS Blocking All Public `SELECT`):**
  1. `institutional_donor_inquiries` (`id`, `full_name`, `organization`, `email`, `instrument_tier`, `commitment_range`, `preferred_currency`, `ndpa_consent_at`, `created_at`)
  2. `partner_inquiries` (`id`, `contact_name`, `organization_name`, `registration_ref`, `pillar_slug`, `operating_region`, `track_record_summary`, `email`, `ndpa_consent_at`, `created_at`)
  3. `applicant_interest` (`id`, `full_name`, `contact_channel`, `contact_value`, `country_state`, `pillar_slug`, `applicant_role`, `ndpa_consent_at`, `created_at`)
  4. `volunteer_inquiries` (`id`, `full_name`, `email`, `discipline`, `hours_per_month`, `location`, `ndpa_consent_at`, `created_at`)
  5. `inkind_contributions` (`id`, `contact_name`, `organization`, `email`, `asset_category`, `asset_description`, `location`, `ndpa_consent_at`, `created_at`)
- **Resend & WhatsApp Integration Hooks:**
  - Every committed Supabase row triggers a **Resend** transactional acknowledgement to the submitter and a sanitized admin notification to the configured operations inbox (`obinnaezeala.c@gmail.com` pre-launch, switching automatically via environment config once official domain email is live).
  - **DB-First Partial-Failure Isolation:** If Supabase insert succeeds and Resend fails, return HTTP `201` (`Success`) to the visitor and queue a server-side Resend retry without duplicating the inquiry row.
  - Optional secondary link to WhatsApp Click-to-Chat (`https://wa.me/2348137538723`) for general inquiries.
- **Dynamic UI States (All 4 Pathway Intakes):**
  1. **Empty:** Pathway cards display static descriptions and clear `0`-prefill intake forms (`Submit` button ready; inline helper shows pre-launch pilot timeline).
  2. **Loading:** Disable submit button (`aria-busy="true"`), swap label to `Submitting inquiry...`, lock modal close backdrop during active request.
  3. **Validation:** Client + server schema validation (valid email or E.164 phone for applicants, mandatory NDPA 2023 consent checkbox checked, honeypot anti-spam field empty, field-level `aria-invalid="true"` + `aria-describedby` error messages in `#18244B` with `2px solid #18244B` border accent).
  4. **Success:** Display reference ID (`KGF-INQ-{shortId}`), confirm which pathway queue received the submission, remind applicants that Kismet never charges fees, and reset form state cleanly on close.
  5. **Error:** Preserve all user-entered values on 4xx/5xx or network timeout (`role="alert"`) and provide direct fallback email (`obinnaezeala.c@gmail.com`) and WhatsApp (`+234 813 753 8723`).

---

## Block 6: Editorial / Research Spotlight (`/#research`)

### [UI/LAYOUT NOTE]
- **Surface & Palette:** Crisp Ivory White (`#FFFFFF`) band with `1px solid #DDD6C7` borders (`padding: 88px clamp(24px, 7vw, 112px)`).
- **Asymmetric 2-Card Layout (`1.25fr 0.75fr` on desktop `>= 960px`, single column `< 960px`):**
  - **Primary Card (Left):** Featured **Theory of Change & Measurement Framework** preview on `#F6F2EA` Warm Stone Parchment card with `#18244B` headline, `IBM Plex Mono` metadata tags (`METHODOLOGY · PRE-LAUNCH EDITION`), key framework milestones, and an accessible document/section action link.
  - **Secondary Card (Right):** **Open Learning / Field Note** card on `#FFFFFF` with `1px solid #DDD6C7` stroke, unretouched `16:10` documentary field photo + dark `#18244B` scrim + `Location · Local Partner · Context` caption template.
- **WCAG Guardrail:** Keep small `IBM Plex Mono` `#9A6C13` labels strictly inside `#FFFFFF` cards/surfaces (`4.64:1`). On the `#F6F2EA` Theory of Change card, use `#18244B` or `#1F6E66` for small mono pills and reserve `#9A6C13` only for `>= 18.67px` bold display accents.

### [FINAL COPY]
- **Eyebrow (`#9A6C13` on `#FFFFFF`):**
  `HONEST RESEARCH & LEARNING`
- **Heading (`H2` — `Cormorant Garamond` `700`, `#18244B`):**
  `We share what works—and what does not.`
- **Left Featured Card — Theory of Change & How We Measure Results:**
  - **Mono Badge (`IBM Plex Mono`, `#1F6E66` on `#F6F2EA`):** `HOW WE MEASURE · FOUNDING EDITION`
  - **Card Headline (`Manrope` `700`, `24px`):** `Our Plan for Real Results (Theory of Change)`
  - **Body Copy (`Source Sans 3`):** `Before we spend a single naira or dollar, donors and communities deserve to see how we check our work. This guide explains how we measure starting points, track our Community Opportunity Score, count reused loan money, and openly report projects that fall short.`
  - **3 Framework Pillars (Bulleted Summary):**
    - `1. Clear Numbers Before Spending:` Every project starts with an open budget and a starting-point check done with our local partner.
    - `2. Honest Reports:` Regular partner reviews and yearly independent audits—showing both wins and setbacks.
    - `3. Tracking Reused Money:` Counting how many times our loan guarantees come back to help the next business owner.
  - **Metadata Footer (`IBM Plex Mono`):** `PREPARED BY: KISMET LAB · FULL PDF RELEASED ONCE APPROVED BY THE BOARD`
  - **Action Link:** `Check our open records` *(routes to `/about#compliance-vault`)* · `Get the Full Guide When Published` *(routes to `/#newsletter` while `documentUrl === null`)*

- **Right Card — Open Learning / Field Note:**
  - **Documentary Photo Caption (`Location · Local Partner · Context`):**
    `Lagos, Nigeria · Community Partner · Listening session with tradespeople, small business owners, and clinic staff sharing real local priorities`
  - **Mono Badge (`IBM Plex Mono`, `#9A6C13` on `#FFFFFF`):** `FIELD NOTE 01 · FROM LAGOS`
  - **Card Headline (`Manrope` `700`, `20px`):** `Why We Start With One Strong Project Before Scaling`
  - **Excerpt (`Source Sans 3`):** `Starting with one well-funded, carefully checked project—instead of spreading thin money everywhere—lets us test real costs, support our local partner properly, and fix problems early.`
  - **Action Link:** `Sign up for open field updates` *(routes to `/#newsletter`)*

### [BACKEND / CMS FIELDS]
- **CMS Schema (`CMSAdapter.getSpotlights(limit)`):**
  ```ts
  export interface EditorialSpotlight {
    id: string;
    slug: string;
    category: 'theory_of_change' | 'field_note' | 'annual_audit' | 'pilot_retrospective';
    title: string;
    excerpt: string;
    publishedAtDisplay: string | null; // null -> UI displays "Founding Edition"
    authorDisplay: string; // e.g., "Kismet Lab"
    documentUrl: string | null; // null -> CTA routes to /#newsletter briefing signup
    status: 'founding_preview' | 'board_ratified' | 'published';
    photo: DocumentaryPhotoAsset | null;
  }
  ```
- **Dynamic UI States:**
  1. **Empty:** If `CMSAdapter.getSpotlights()` returns zero `published` items pre-launch, automatically display the two founding preview spotlight cards (`Theory of Change` preview + `Why Single-Pilot Rigor Precedes Multi-Country Scale`) badged `FOUNDING EDITION` rather than an empty section.
  2. **Loading:** Render SSR static preview layout immediately; show subtle `#DDD6C7` skeleton lines on the metadata/download chip only if live CMS client hydration is active.
  3. **Validation:** Validate `category` enum, reject any `documentUrl` that is not `https://` or relative `/`, verify documentary photo `consentDocumented === true`, and ensure `status !== 'published'` hides the direct PDF button in favor of `Request Founding Framework Briefing`.
  4. **Success:** Renders Theory of Change preview and Field Note card with `Location · Local Partner · Context` caption and working `/about#compliance-vault` & `/#newsletter` navigation.
  5. **Error:** On CMS read error, gracefully fall back to the verified static pre-launch spotlight copy with zero user-facing crash.

---

## Block 7: Launch Event Banner (`/#launch-event`)

### [UI/LAYOUT NOTE]
- **Surface & Palette:** Deep Midnight Indigo (`#18244B`) editorial announcement band (`padding: 72px clamp(24px, 7vw, 112px)`), framed internally with a `1px solid rgba(216, 166, 59, 0.45)` Sovereign Warm Gold hairline rule.
- **Layout:** Asymmetric horizontal banner (`1.3fr 0.7fr` on desktop `>= 900px`, single-column stack `< 900px`):
  - Left: `IBM Plex Mono` `12px` event badge (`#D8A63B` text on `#18244B` at `>= 5.9:1`), `Cormorant Garamond` `700` headline (`#FFFFFF`), event description (`#F6F2EA`), and verified channel links (WhatsApp `+234 813 753 8723`, active founding desk `obinnaezeala.c@gmail.com`, and official handle `@kismetglobalfdn`).
  - Right: RSVP action card (`#FFFFFF` elevated card on `#18244B` band, `padding: 28px`) featuring inline RSVP trigger / form, livestream option toggle (`In-Person Lagos` vs. `Global Livestream`), and immediate confirmation feedback.
- **CTA Color Discipline:** Do **not** use `#C85A17` on the RSVP Submit button (Terracotta Amber is reserved strictly for Donate / Partner With Us). Use **Deep Midnight Indigo (`#18244B`)** button with `#FFFFFF` text (`14.5:1` contrast) inside the `#FFFFFF` RSVP card, or Crisp Ivory White (`#FFFFFF`) button with `#18244B` text on the `#18244B` band.

### [FINAL COPY]
- **Eyebrow Badge (`IBM Plex Mono`, `#D8A63B` on `#18244B`):**
  `PUBLIC LAUNCH EVENT`
- **Headline (`H2` — `Cormorant Garamond` `700`, `#FFFFFF`):**
  `Join our Public Launch in Lagos & Online.`
- **Event Schedule Line (`Manrope` `700`, `#F6F2EA`):**
  `Lagos & Online Livestream · Sign Up Below for Your Invite & Confirmed Date`
- **Planning Context & Body Copy (`Source Sans 3`, `#DDD6C7`):**
  `At our public launch, we will introduce our Board of Trustees, share how we measure results, and announce our first local partner project. Sign up below to reserve a seat in Lagos or get the live video link.`
- **Direct Concierge & Social Channels (inside Left Column):**
  - **WhatsApp Desk:** `Chat with us on WhatsApp: +234 813 753 8723` *(links to `https://wa.me/2348137538723`)*
  - **Press & Partnerships Desk:** `obinnaezeala.c@gmail.com` *(Active team inbox; switches to our official `kismetglobalfoundation.org` email once live)*
  - **Official Social Handle:** `@kismetglobalfdn` on LinkedIn, X, Instagram, YouTube, TikTok, and Facebook
- **RSVP Card / Modal Copy (`#FFFFFF` Card):**
  - **Card Title (`Manrope` `700`, `#18244B`):** `Save Your Spot`
  - **Fields:**
    - `Full Name` (Placeholder: `e.g., Amaka Okafor`)
    - `Email Address` (Placeholder: `you@example.com`)
    - `How Will You Join?` (`In Person in Lagos (Limited Seats)` | `Watch Online Worldwide`)
    - `Who Are You Joining As?` (`Donor or Sponsor` | `Local Partner or NGO` | `Press / Media` | `Community & General Public`)
    - `NDPA Consent Checkbox` (`required`): `I agree that Kismet Global Foundation can save my details under Nigeria's Data Protection Act (NDPA 2023) only to send my launch invite and event link.`
  - **Submit Button (`#18244B` + `#FFFFFF`):** `Reserve My Invite`

### [BACKEND / CMS FIELDS]
- **Supabase Table (`launch_rsvps`) & API Route (`POST /api/launch-rsvp`):**
  ```sql
  create table public.launch_rsvps (
    id uuid primary key default gen_random_uuid(),
    full_name text not null,
    email text not null,
    attendance_format text not null check (attendance_format in ('lagos_in_person', 'global_livestream')),
    affiliation text not null check (affiliation in ('donor_sponsor', 'delivery_partner', 'press_media', 'community_public')),
    event_window_ref text not null default 'Q4_2026_Q1_2027_LAUNCH',
    ndpa_consent boolean not null check (ndpa_consent = true),
    ndpa_consent_at timestamptz not null default now(),
    resend_status text not null default 'pending' check (resend_status in ('pending', 'sent', 'failed_retry_queued')),
    created_at timestamptz not null default now(),
    unique (email, event_window_ref)
  );
  ```
- **Resend Confirmation & DB-First Partial-Failure Isolation:**
  - Server route writes to `launch_rsvps` via `SUPABASE_SERVICE_ROLE_KEY` first (`upsert` / conflict check on `(email, event_window_ref)`).
  - Once Supabase persistence succeeds, call **Resend** (`RESEND_API_KEY`) to send an event RSVP confirmation email from the configured `RESEND_FROM_EMAIL` (`obinnaezeala.c@gmail.com` during pre-launch, switching automatically to verified domain email post-cutover).
  - **Partial-Failure Rule:** If Supabase commit succeeds and Resend fails, update `resend_status = 'failed_retry_queued'`, log/enqueue a background retry, and **still return `Success` (`201`)** to the visitor so they receive their RSVP confirmation code without duplicate submissions.
- **Dynamic UI States:**
  1. **Empty:** Form shows clean inputs, default selection `Global Livestream`, unchecked NDPA consent box, and clean `"Register Below for Priority Invitations & Confirmed Schedule"` event banner (switching automatically to date/venue details once `launchEventSchedule` is populated in Admin).
  2. **Loading:** Submit button disables (`aria-busy="true"`), displays `Reserving invitation...`, and disables duplicate clicks.
  3. **Validation:** Reject invalid email syntax, missing name, invalid `attendance_format`, or unchecked `ndpa_consent` with inline `aria-describedby` guidance (`Please confirm NDPA consent to receive your launch link.`). Duplicate `(email, event_window_ref)` returns a helpful notice (`You are already registered for launch updates with this email.`).
  4. **Success:** Replaces form inside `#FFFFFF` card with confirmation summary, unique RSVP ID (`KGF-RSVP-{shortId}`), calendar save note (`Date & venue confirmation will follow via email`), and secondary WhatsApp `+234 813 753 8723` concierge option.
  5. **Error:** Preserves form input if Supabase write fails or rate limit triggers; displays `role="alert"` message directing the visitor to `obinnaezeala.c@gmail.com` or WhatsApp `+234 813 753 8723`.

---

## Block 8: Newsletter Capture (`/#newsletter`)

### [UI/LAYOUT NOTE]
- **Surface & Palette:** Crisp Ivory White (`#FFFFFF`) editorial band seated directly above the global footer, bounded top by `1px solid #DDD6C7` (`padding: 72px clamp(24px, 7vw, 112px)`).
- **Layout:** Horizontal 2-column editorial layout (`1fr 1.1fr` on desktop `>= 900px`, stacked `< 900px`):
  - Left: Eyebrow (`#9A6C13` on `#FFFFFF` = `4.64:1`), `Cormorant Garamond` `700` headline, and concise frequency pledge (`Quarterly open results, governance notes, and pilot updates—no spam`).
  - Right: Inline accessible form with email input, optional role/interest dropdown, mandatory **NDPA 2023 consent checkbox**, and Deep Midnight Indigo (`#18244B`) `Subscribe` button (`#FFFFFF` text, `min-height: 48px`, `2px solid #9A6C13` focus ring).
- **Input Styling:** `1px solid #DDD6C7` border (`#FFFFFF` background, `#18244B` input text, `#46516F` placeholder text, `min-height: 48px`, `border-radius: 2px`).

### [FINAL COPY]
- **Eyebrow (`#9A6C13` on `#FFFFFF`, `Manrope` `700`, `12px`):**
  `STAY UPDATED`
- **Heading (`H2` — `Cormorant Garamond` `700`, `#18244B`):**
  `Follow every project, audit, and honest update.`
- **Subheading (`Source Sans 3`, `#46516F`):**
  `Get clear quarterly updates from Lagos—new local partners, open application dates, audited numbers, and real lessons from the field. No spam.`
- **Form Field Labels & Microcopy:**
  - **Email Field Label:** `Your email address` (`required`) · Placeholder: `you@example.com`
  - **Optional Role / Segment Select Label:** `What interests you most? (Optional)`
    - Options: `General Updates` | `Donating or Sponsoring` | `Partnering as an NGO or Lender` | `Applying for Training or Loans` | `Press & Research`
  - **NDPA Consent Checkbox Label (`required`):**
    `I agree to get email updates from Kismet Global Foundation under Nigeria's Data Protection Act (NDPA 2023). I can unsubscribe anytime with one click.` *(links `"Nigeria's Data Protection Act (NDPA 2023)"` to `/about#compliance-vault`)*
  - **Submit Button (`#18244B` + `#FFFFFF`, `Manrope` `700`):** `Sign Up for Updates`
  - **Pre-Launch Sender Disclosure (`Source Sans 3`, `12px`, `#46516F`):**
    `Early emails come from our Lagos desk (obinnaezeala.c@gmail.com) until our official kismetglobalfoundation.org inbox is live.`

### [BACKEND / CMS FIELDS]
- **Supabase Table (`newsletter_subscribers`) & API Route (`POST /api/newsletter`):**
  ```sql
  create table public.newsletter_subscribers (
    id uuid primary key default gen_random_uuid(),
    email text not null unique,
    interest_segment text not null default 'general_public' check (
      interest_segment in (
        'general_public',
        'donor_institutional',
        'delivery_partner',
        'prospective_applicant',
        'press_research'
      )
    ),
    ndpa_consent boolean not null check (ndpa_consent = true),
    ndpa_consent_version text not null default 'NDPA_2023_PRELAUNCH_V1',
    ndpa_consent_at timestamptz not null default now(),
    consent_source text not null default 'homepage_newsletter_block',
    resend_sync_status text not null default 'pending' check (
      resend_sync_status in ('pending', 'synced', 'failed_retry_queued')
    ),
    unsubscribed_at timestamptz,
    created_at timestamptz not null default now()
  );
  ```
- **Resend Audience Sync & DB-First Partial-Failure Isolation:**
  - `POST /api/newsletter` validates payload server-side, writes consent proof into Supabase `newsletter_subscribers` first (`SUPABASE_SERVICE_ROLE_KEY`; RLS blocks public `SELECT`/`UPDATE`), then syncs contact to **Resend** (`RESEND_API_KEY`, `NEWSLETTER_AUDIENCE_ID`) and triggers a welcome email via `RESEND_FROM_EMAIL`.
  - **Partial-Failure Rule:** If Supabase consent logging succeeds and Resend Audience sync or welcome email fails, set `resend_sync_status = 'failed_retry_queued'`, log for server-side replay, and return HTTP `201` (`Success`) to the subscriber so valid consent is preserved without duplicate retry errors.
- **Dynamic UI States:**
  1. **Empty:** Empty email field, default segment `General Public & Supporter`, unchecked NDPA consent checkbox, active submit button.
  2. **Loading:** Button switches to `Subscribing...` (`disabled`, `aria-busy="true"`); inputs remain read-only until response settles.
  3. **Validation:** Reject malformed email (`RFC 5322` check), unchecked `ndpa_consent`, or tripped honeypot field with inline accessible errors (`aria-invalid="true"`, `aria-describedby="newsletter-error"`). Already-subscribed emails receive a friendly idempotent confirmation (`This email is already subscribed to Kismet Open Updates.`).
  4. **Success:** Renders crisp `#1F6E66` Deep Savanna Teal confirmation panel (`role="status"`): `You're subscribed. Your NDPA consent has been logged, and our next Lagos dispatch will arrive in your inbox.` + link to `/#research`.
  5. **Error:** Preserves typed email and segment selection on Supabase/network 5xx failure (`role="alert"`): `We could not save your subscription right now. Please try again in a moment or write to obinnaezeala.c@gmail.com.`

---

## Section 2 Verification Summary (Internal Gate Checklist)
- **8 Homepage Blocks Covered:** Hero (`#top`), Live Impact Bar (`#impact`), Kismet Capital Stack (`#capital-stack`), 4 Flagship Programs (`#programs`) + Cross-Cutting Enablers (`#enablers`), Audience Segmentation Grid (`#get-involved`), Editorial / Research Spotlight (`#research`), Launch Event Banner (`#launch-event`), Newsletter Capture (`#newsletter`).
- **Mandatory 3-Part Structure & 5 States:** Every block contains `[UI/LAYOUT NOTE]`, `[FINAL COPY]`, and `[BACKEND / CMS FIELDS]` with **Empty**, **Loading**, **Validation**, **Success**, and **Error** states.
- **Token & Accessibility Compliance:** Zero deprecated hex codes; zero circular B2 seals; Concept 08 dark wordmark (`kismet-global-foundation-logo-dark.svg`) + Clean Icon B1 fallback on `#18244B`; `#C85A17` + `#FFFFFF` reserved strictly for `Donate` and `Partner With Us` at `19px` `Manrope 700`; `#9A6C13` small text placed exclusively on `#FFFFFF` (`4.64:1`).
- **Editorial & Backend Integrity:** Zero forbidden passive-recipient terms (`"beneficiary"` / `"beneficiaries"`); canonical Vision, Mission, `"Fortune, made fair."`, Capital Recycling, and Majority Global South Governance included; `USD` Impact Bar reporting boundary enforced; Supabase tables, Resend DB-first partial-failure isolation, WhatsApp `+234 813 753 8723`, and provider-agnostic `CMSAdapter` & `InternationalCardGateway` documented cleanly.
