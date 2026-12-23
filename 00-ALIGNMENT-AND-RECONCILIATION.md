# Kismet Global Foundation — Alignment, Brand Reconciliation & Architecture Baseline

> **Document ID:** `00-ALIGNMENT-AND-RECONCILIATION.md`  
> **Scope:** Prompt & Documentation Reconciliation + Architectural Contract for **Sections 1–9 (Complete Website Blueprint)**  
> **Canonical Domain:** `kismetglobalfoundation.org` · **Headquarters:** Lagos, Nigeria (Pan-African & Global South Mandate)  
> **Data & Language Posture:** Plain, Everyday English Accessible to Every Nigerian Reader · Zero Fabricated Specifics & Zero Visible Placeholders

---

## 1. Executive Reconciliation Summary

This document reconciles the initial **Foundation Website Project Brief** (`Foundation-Brief-Kismet-Global-Foundation.pdf`, 5 December 2026) and the starter landing prototype (`src/pages/index.astro`) against the locked **Official Brand Guidelines v2.0** (`BRAND-GUIDE.md`), **Social Media Bio & Launch Kit** (`SOCIAL-MEDIA-KIT.md`), **Website Setup & Credentials Guide** (`WEBSITE-SETUP.md`), environment template (`.env.example`), and confirmed backend architecture decisions.

### Key Reconciliations Established for Sections 1–3
1. **Visual & Chromatic System (`BRAND-GUIDE.md` v2.0):** Retired the older PDF brief palette and starter prototype button/icon color drift in favor of the locked **60 / 30 / 10 institutional palette** anchored by Warm Stone Parchment (`#F6F2EA`), Crisp Ivory White (`#FFFFFF`), Deep Midnight Indigo (`#18244B`), Sovereign Warm Gold (`#D8A63B`), Burnished Ochre (`#9A6C13`), Terracotta Amber (`#C85A17` — reserved strictly for primary Donate / Partner CTAs), Deep Savanna Teal (`#1F6E66`), and Warm Limestone (`#DDD6C7`), with explicit WCAG 2.1 AA surface-pairing and text-sizing rules.
2. **Logo System (Strict 2-Mark Governance):** Enforces **Concept 08 Primary Wordmark** (`kismet-global-foundation-logo.svg` / `-dark.svg`) and **Clean Icon B1 `KGF` Monogram** (`kismet-kgf-monogram.svg` / `-dark.svg` / `kismet-symbol.svg`), explicitly removing all legacy circular seals and ensuring dark-surface SVG switching on `#18244B`.
3. **Typography System:** Standardizes the four concrete roles specified in `BRAND-GUIDE.md` §4 (`Cormorant Garamond`, `Manrope`, `Source Sans 3`, and `IBM Plex Mono`), reconciling the guideline prose reference to "3 purposeful font roles" with its four-row technical specification table and `src/pages/index.astro` font imports.
4. **Program Architecture (6 Core Program Pillars + 2 Support Arms):** Organizes the foundation's core work into **six connected pillars**—**01 Skills to Work**, **02 Capital Access**, **03 Healthy Communities**, **04 Clean Energy & Resilience**, **05 Food & Nutrition**, and **06 Charity Giveaways (Partnerships)**—supported by two cross-cutting arms (**Kismet Lab** and **Open Window**) operating under a **combined 15% cap on annual program spend**.
5. **Editorial Voice & Corrected Canonical Vision:** Adopts the grammatically corrected Vision (*"A world in which where you were born no longer decides what you can become."*) from `BRAND-GUIDE.md` v2.0, enforces the **anti-savior lexicon** (`partners`, `entrepreneurs`, `learners`, `households`, `citizens`, `program applicants`), highlights **Capital Recycling** and **Majority Global South Governance**, and locks the `Location · Local Partner · Context` documentary photography caption standard.
6. **Deployment Stack & Provider-Agnostic Backend:** Aligns deployment strictly to the user's confirmed stack (**Local folder `KGF WEBSITE PROJECT` → GitHub → Netlify + Netlify Functions → Namecheap DNS**, with **no Astro dependency** for the production build) and services (**Supabase**, **Resend**, **Paystack / Flutterwave**, **Gemini API**, and **WhatsApp Cloud API** `+234 813 753 8723`, excluded from confidential whistleblower payloads), while keeping the **CMS layer (`CMSAdapter`)** and **international card processing (`InternationalCardGateway`)** strictly provider-agnostic.
7. **Honest Pre-Launch Progressive Disclosure (Zero Fabricated Specifics & Zero Placeholders):** Zero legal registration IDs, trustee names, bank account numbers, or live disbursement totals are fabricated—and zero raw bracketed placeholder tags appear in public copy. Unconfirmed institutional specifics are expressed in clean, publication-ready founding-stage prose backed by null-safe conditional CMS fields (`string | null`) that reveal verified records automatically once published in the Admin Console. **Audited Live (`0`)** metrics remain strictly separated from validated **Year 1 Pilot Targets**.

---

## 2. Reconciliation Diff Table

> **Notice:** Legacy hex colors, starter-prototype drift colors, deprecated logo seals, and deprecated recipient terminology listed below appear **exclusively in this table** for audit traceability and are marked `[DEPRECATED — DO NOT USE]`. They MUST NEVER be prescribed or rendered in Sections 1–3 (`SECTION-01`, `SECTION-02`, `SECTION-03`) or any target UI.

| Dimension | Legacy Source (`Foundation Brief PDF` / Starter `index.astro`) | Status | Locked Target Standard (`BRAND-GUIDE.md` v2.0 & Architecture Spec) |
| :--- | :--- | :--- | :--- |
| **Primary / Brand Colors** | PDF Brief: `#0F4C81`, `#F59E0B`, `#F8FAFC`, `#0F172A`<br>Starter `index.astro`: `#e7bd5b` (CTA & hero highlight), `#26766e` (card icons) | `[DEPRECATED — DO NOT USE]` | **60/30/10 v2.0 Tokens:** `#F6F2EA` (`--kgf-parchment`), `#FFFFFF` (`--kgf-white`), `#18244B` (`--kgf-indigo`), `#46516F` (`--kgf-slate`), `#D8A63B` (`--kgf-gold`), `#9A6C13` (`--kgf-ochre`), `#C85A17` (`--kgf-cta`, primary Donate/Partner CTA), `#1F6E66` (`--kgf-teal`), `#DDD6C7` (`--kgf-rule`). |
| **Header CTA Styling** | Starter `index.astro`: `Partner with us` button with `1px solid #d8a63b` outline and no primary Donate CTA or currency switcher | `[DEPRECATED — DO NOT USE]` | Sticky header with navigation links, bounded AI Guide drawer trigger, currency selector (`NGN`, `USD`, `GBP`, `EUR`), and exclusive `#C85A17` Terracotta Amber primary **Donate** CTA (`#FFFFFF` text, `>= 18.67px` `Manrope 700+`). |
| **Logo & Seal Assets** | Circular Icon B2 seals (`kismet-kgf-seal.svg`, `kismet-kgf-seal-dark.svg`); starter `index.astro` uses light wordmark only without `-dark.svg` switching | `[DEPRECATED — DO NOT USE]` | **2-Mark System only:** Concept 08 (`kismet-global-foundation-logo.svg` / `-dark.svg`, min `160px`) + Clean Icon B1 (`kismet-kgf-monogram.svg` / `-dark.svg`, min `32px`; `kismet-symbol.svg` favicon). Zero circular seals. |
| **Vision Statement** | PDF Brief: *"A world where you were born no longer decides what you can become"*<br>Starter `index.astro`: *"Where you are born should not decide what you can become."* | `[DEPRECATED — DO NOT USE]` | **Canonical Vision (`BRAND-GUIDE.md` §1):** *"A world in which where you were born no longer decides what you can become."* |
| **Audience & Impact Lexicon** | PDF Brief savior/recipient framing: *"Onboard [recipient] / Applications"*, `"[recipient] / Applicants"`, charity/rescue framing | `[DEPRECATED — DO NOT USE]` | **Anti-Savior Lexicon:** `partners`, `local delivery partners`, `communities`, `entrepreneurs`, `learners`, `households`, `citizens`, `program applicants`, `program participants`. Emphasizes agency, Capital Recycling, and Majority Global South Governance. |
| **Program Pillars** | Earlier 4-pillar draft without standalone Food & Nutrition or Partner Giveaways | `[UPDATED — 6 PILLARS]` | **6 Core Program Pillars + 2 Support Arms:** `01 Skills to Work`, `02 Capital Access`, `03 Healthy Communities`, `04 Clean Energy & Resilience`, `05 Food & Nutrition`, `06 Charity Giveaways (Partnerships)` + cross-cutting `Kismet Lab` & `Open Window` (`<= 15%` combined annual program spend cap). |
| **CMS & International Card Coupling** | `WEBSITE-SETUP.md` / `.env.example` cite Sanity CMS and Stripe directly in Phase 3 & Phase 4 tables | `[DEPRECATED — DO NOT USE]` *(As hard dependencies)* | Provider-agnostic TypeScript abstractions **`CMSAdapter`** and **`InternationalCardGateway`** (with Direct Bank Transfer / Wire fallback). `WEBSITE-SETUP.md` references to Sanity and Stripe are treated strictly as optional adapter examples. |
| **Data & Metrics Posture** | Starter `index.astro` has no metrics bar; Brief cites `$5M–$25M` 3–6 month goal and "Live counters" without pilot-vs-audited separation | `[DEPRECATED — DO NOT USE]` *(Unlabeled counters)* | **Honest Pre-Launch Split:** `Audited Live` (`0` / `Pre-Launch Baseline`) strictly separated from labeled `Year 1 Pilot Targets` (`$5M–$25M` founding commitment target, `$5M` Capital Access guarantee pool, `133,000+` combined pilot reach, `>= 50%` women prioritized). |

---

## 3. Locked Brand Guidelines v2.0 Specification

### 3.1 60 / 30 / 10 Color Palette & CSS Custom Properties
```css
:root {
  --kgf-parchment: #F6F2EA; /* 60% Ground — Warm Stone Parchment; primary canvas */
  --kgf-white: #FFFFFF;     /* Pure Surface — Crisp Ivory White; cards, sticky header, tables */
  --kgf-indigo: #18244B;    /* 30% Primary Ink — Deep Midnight Indigo; headlines, dark hero bands, logo ink */
  --kgf-slate: #46516F;     /* Supporting Ink — Slate Indigo; body paragraphs, captions, metadata */
  --kgf-gold: #D8A63B;      /* 10% Brand Accent — Sovereign Warm Gold; K dawn arc, rules (never small text on light) */
  --kgf-ochre: #9A6C13;     /* Accessible Gold Ink — Burnished Ochre; eyebrow/heading accent */
  --kgf-cta: #C85A17;       /* Exclusive Donate CTA — Terracotta Amber (#FFFFFF text) */
  --kgf-teal: #1F6E66;      /* Impact Data Accent — Deep Savanna Teal; verified impact & recycling charts */
  --kgf-rule: #DDD6C7;      /* Hairline Border — Warm Limestone; editorial dividers, table gridlines */
}
```

### 3.2 WCAG 2.1 AA Contrast & Typography Sizing Rules
1. **Terracotta Amber CTA (`#FFFFFF` on `#C85A17`, contrast `~4.26:1`):**
   - Strictly reserved for primary `Donate` and `Partner With Us` CTAs.
   - MUST satisfy **WCAG 2.1 SC 1.4.3 large-text contrast** by rendering button labels at **`>= 18.67px` (`14pt` bold) in `Manrope 700+`**, or `>= 24px` regular weight. Never render small (`< 18.67px`) white text on `#C85A17`.
   - Every `#C85A17` CTA must include a high-contrast keyboard focus ring (`2px solid #18244B` with `2px` `#FFFFFF`/`#F6F2EA` offset on light surfaces; `2px solid #F6F2EA` with `2px` `#18244B` offset on dark surfaces).
2. **Burnished Ochre (`#9A6C13`) on Light Surfaces:**
   - **On Crisp Ivory White (`#FFFFFF`):** Contrast is **`4.64:1`**, passing WCAG 2.1 AA for normal body/eyebrow text (`< 18.67px`).
   - **On Warm Stone Parchment (`#F6F2EA`):** Contrast is **`~4.16:1`**, which passes AA only for large/bold text (`>= 18.67px` at `700+` weight or `>= 24px` regular). Therefore, on `#F6F2EA`, restrict `#9A6C13` strictly to large/bold headings (`>= 18.67px` bold) and use `#18244B` (`~13.8:1`), `#46516F` (`~7.1:1`), or `#1F6E66` (`~5.3:1`) for small normal text, eyebrows, and captions.
   - **Never** use Sovereign Warm Gold (`#D8A63B`) for text on `#FFFFFF` or `#F6F2EA` light surfaces; reserve `#D8A63B` for dark `#18244B` surfaces (e.g., eyebrow labels or accent highlights where contrast exceeds `7:1`), graphic rules, and the bespoke `K` dawn arc.
3. **Indigo & Slate Inks:** Use `#18244B` for primary display/UI headings and `#46516F` for body copy on `#FFFFFF` and `#F6F2EA`. On `#18244B` dark sections, use `#FFFFFF` or `#F6F2EA` for primary text and `#D8A63B` / `#F6F2EA` (at `>= 85%` opacity) for secondary accents.

### 3.3 Four-Role Typography System
Reconciling `BRAND-GUIDE.md` §4's prose heading ("3 purposeful font roles") with its four-row specification table and `src/pages/index.astro`:

| Role | Typeface | Weights | Approved UI & Editorial Usage | Fallback Stack |
| :--- | :--- | :--- | :--- | :--- |
| **1. Editorial Display** | `Cormorant Garamond` | `600`, `700` | Hero headlines, canonical Vision/Mission manifestos, pull quotes, report covers | `Georgia, 'Times New Roman', serif` |
| **2. UI, Navigation & Headings** | `Manrope` | `500`, `600`, `700`, `800` | Global navigation, section headings, primary CTA labels (`>= 18.67px` `700+` on `#C85A17`), tabular KPIs (`font-variant-numeric: tabular-nums`) | `'Avenir Next', 'Segoe UI', sans-serif` |
| **3. Long-Form Body Copy** | `Source Sans 3` | `400`, `500`, `600` | Body paragraphs, governance policies, NDPA notices, form helper text, field stories | `'Segoe UI', Arial, sans-serif` |
| **4. Data, Indices & Badges** | `IBM Plex Mono` | `500`, `600` | Pillar indices (`01`–`04`), SDG badges (`SDG 04`), status pills (`AUDITED LIVE`, `PILOT TARGET`), timestamps, case IDs | `Consolas, monospace` |

### 3.4 Two-Mark SVG Identity System & `-dark.svg` Rules
| Mark | Variant | File Path (`public/brand/`) | Surface Rule & Sizing |
| :--- | :--- | :--- | :--- |
| **Concept 08 Wordmark** | Light | `public/brand/kismet-global-foundation-logo.svg` | Use on `#F6F2EA` or `#FFFFFF`. Min width: **`160px`** (`42mm`). Below `160px`, switch to **Clean Icon B1**. |
| **Concept 08 Wordmark** | Dark | `public/brand/kismet-global-foundation-logo-dark.svg` | **Mandatory** on `#18244B` dark backgrounds (Hero, dark mobile drawer, dark footer bands). Min width: **`160px`**. |
| **Clean Icon B1 (`KGF`)** | Light | `public/brand/kismet-kgf-monogram.svg` | Compact header (`< 160px` slot), light avatars. Min width: **`32px`** (`12mm`). Never append `"FOUNDATION"` below. |
| **Clean Icon B1 (`KGF`)** | Dark | `public/brand/kismet-kgf-monogram-dark.svg` | **Mandatory** on `#18244B` dark compact containers & social avatars (`@kismetglobalfdn`). Min width: **`32px`**. |
| **Favicon Symbol** | Icon | `public/brand/kismet-symbol.svg` | Browser tab favicon & micro-icon down to **`16px`**. |

- **Clear Space:** Minimum unobstructed margin around all marks equals **`>= 1×` the cap-height of the letter `K`**.
- **Prohibitions:** Zero circular seals, globes, hands, hearts, or gradients. Never place the indigo wordmark over photography without a solid `#F6F2EA` parchment panel or `#18244B` midnight indigo scrim.

### 3.5 Documentary Photography & Anti-Savior Editorial Standards
- **Photography Direction:** Unretouched, candid, eye-level portraits and working/learning environments shot by **local photographers** across Lagos, West Africa, and partner regions with documented informed consent and natural lighting. Zero AI airbrushing, zero staged cheque-handovers, zero pity framing.
- **Mandatory Photo Caption Format:** Every published documentary photograph MUST render the structured 3-part template: **`Location · Local Partner · Context`** (hydrated from `photo.location`, `photo.localPartner`, and `photo.context`; if no consented field photo is published yet, the UI renders an editorial Brand Dawn-Arc graphic frame rather than an unfinished caption).
- **Plain-English Accessibility Standard (Nigerian & Global Readability):** Every public headline, paragraph, form label, tooltip, error message, and legal summary MUST use short, clear, everyday English that any secondary-school graduate, market business owner, young job seeker, or global donor can read effortlessly on the first try. Avoid heavy NGO or banking jargon (*disbursement, fiduciary, statutory, recusal, intervention, tranche*). Where a technical term is legally or financially required (e.g., *credit guarantee*, *endowment*, *audit*), explain it immediately in plain everyday words.
- **Anti-Savior Lexicon:** Always refer to `partners`, `local partners`, `communities`, `small business owners`, `learners`, `families`, and `applicants`. Never use `"the needy"`, `"we rescue"`, `"we save"`, or passive charity-recipient labels in any public-facing copy.
- **Strategic Anchors:** Explicitly foreground **Capital Recycling** (blending grants with recoverable capital, credit guarantees, and outcome payments) and **Majority Global South Governance**.

### 3.6 Canonical Statements
- **Official Name:** Kismet Global Foundation *(short reference after first mention: **Kismet** or **KGF**)*
- **Canonical Vision:** *"A world in which where you were born no longer decides what you can become."*
- **Canonical Mission:** *"Pool the world's generosity to give every person a fair start in life: skills, capital, health, and energy."*
- **Primary Tagline:** *"Fortune, made fair."*
- **Secondary Taglines:** *"Every chance, made real."* · *"Where chance becomes opportunity."*

---

## 4. Canonical Route & Fragment Anchor Map

All Sections 1–3 deliverables share this exact route and fragment anchor contract:

| Destination | Canonical Route / Fragment Anchor | Scope & Status |
| :--- | :--- | :--- |
| **Homepage Root & Sections** | `/` / `/#top`, `/#impact`, `/#capital-stack`, `/#programs`, `/#enablers`, `/#get-involved`, `/#research`, `/#launch-event`, `/#newsletter` | **Active in Sections 1–3** (`SECTION-02-HOMEPAGE.md`) |
| **About & Governance Hub** | `/about`, `/about#story`, `/about#values`, `/about#board`, `/about#compliance-vault`, `/about#whistleblower` | **Active in Sections 1–3** (`SECTION-03-ABOUT-AND-GOVERNANCE.md`) |
| **Pre-Launch Donate CTA** | `/donate?currency={NGN\|USD\|GBP\|EUR}` *(with `#donate-prelaunch` state / modal fallback)* | **Active CTA Handoff** (`SECTION-01` & `SECTION-02`) |
| **Full Pages (Sections 4–9)** | `/programs`, `/donate`, `/partner`, `/knowledge`, `/ebooks`, `/seminars`, `/apply`, `/faq`, `/legal/*` | **Complete Across Sections 4–9** (`SECTION-04` through `SECTION-09`) |

### Cross-Section Routing & Currency Rules
- **Pre-Launch Donate CTA Behavior:** While Phase 4 live checkouts are gated on CAC registration, banking KYC, and Board sign-off, every `#C85A17` `Donate` CTA routes to `/donate?currency={selectedCurrency}` (preserving the Section 1 Currency Selector state) or opens the `#donate-prelaunch` Pre-Launch Pledge & CAC-Gate Notice, directing donors to Founding Pledge / Institutional Inquiry (`/#get-involved`) or Founding Launch RSVP (`/#launch-event`).
- **Currency Reporting Boundary:** The Section 1 Currency Selector (`NGN`, `USD`, `GBP`, `EUR`) governs **donation/pledge routing** (`NGN` → Paystack/Flutterwave; `USD`/`GBP`/`EUR` → `InternationalCardGateway` or Direct Wire). Conversely, Section 2 Live Impact Bar monetary totals (`Total Capital Pooled`, `Capital Recycled`) strictly report in **`USD`** as the canonical institutional reporting currency and never silently auto-convert audited figures without a verified FX rate source.

---

## 5. Provider-Agnostic Backend & Integration Architecture

> *Note on `WEBSITE-SETUP.md`:* `WEBSITE-SETUP.md` (and `.env.example`) cites Sanity CMS (Phase 3) and Stripe (Phase 4) strictly as optional adapter examples. All Sections 1–3 schemas and integration contracts enforce provider-agnostic abstractions for the CMS and international card gateway while targeting the user's confirmed services below.

### 5.1 Provider-Agnostic Interfaces (`CMSAdapter` & `InternationalCardGateway`)
```typescript
export type SupportedCurrency = 'NGN' | 'USD' | 'GBP' | 'EUR';
export type InternationalCurrency = 'USD' | 'GBP' | 'EUR';

export interface CMSAdapter {
  getNavigation(locale?: 'en'): Promise<NavigationConfig>;
  getHomepageContent(locale?: 'en'): Promise<HomepageContent>;
  getPrograms(): Promise<ProgramPillar[]>;
  getGovernanceHub(locale?: 'en'): Promise<GovernanceHubContent>;
  getAuditDocuments(): Promise<AuditDocumentRecord[]>;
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

export interface InternationalCardGateway {
  readonly providerName: string; // e.g., configured payment processor adapter
  createCheckoutSession(
    currency: InternationalCurrency,
    amountMinor: number,
    metadata: InternationalCheckoutMetadata
  ): Promise<{ checkoutUrl: string; sessionReference: string }>;
  verifyWebhookSignature(rawBody: string, headers: Record<string, string | undefined>): Promise<boolean>;
}

export interface DocumentaryPhotoAsset {
  src: string;
  alt: string;
  location: string;      // Segment 1 of "Location · Local Partner · Context"
  localPartner: string;  // Segment 2
  context: string;       // Segment 3
  photographerCredit: string;
  consentDocumented: boolean;
}
```
- **Direct Bank Transfer / Wire Fallback:** Whenever international card checkout is unavailable (pre-launch CAC/KYC gate or offline institutional settlement), `InternationalCardGateway` flows gracefully degrade to Direct Bank Transfer / Wire onboarding—issuing verified settlement instructions directly from our Institutional Giving Desk after donor due diligence, with bank/SWIFT details populated via nullable Admin settings (`settlementBankDetails: BankWireConfig | null`) once KYC closes.

### 5.2 Confirmed Service Stack & Security Contracts
1. **Supabase (`PUBLIC_SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`):**
   - **Tables:** `newsletter_subscribers`, `launch_rsvps`, `institutional_donor_inquiries`, `partner_inquiries`, `applicant_interest`, `volunteer_inquiries`, `inkind_contributions`, `whistleblower_reports`, `impact_metrics`, `capital_stack_layers`, `audit_vault_documents`, `board_governance_disclosures`.
   - **Server-Mediated RLS & API Contract:** All form, inquiry, and whistleblower writes execute **exclusively via server-side HTTPS API routes** (`/api/*`) using `SUPABASE_SERVICE_ROLE_KEY` with rate limiting, honeypot anti-spam fields, and strict schema/length validation. Public `anon` keys MUST NOT hold direct `INSERT`, `UPDATE`, or `SELECT` permissions on PII or whistleblower tables.
2. **Resend (`RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `NEWSLETTER_AUDIENCE_ID`):**
   - Handles newsletter welcome/double opt-in, Launch Event RSVP confirmations, donor pledge receipts, and sanitized internal alert notifications.
   - **Pre-Launch Contact Transition:** Uses `obinnaezeala.c@gmail.com` during pre-launch build per `.env.example`, seamlessly switching via `RESEND_FROM_EMAIL` to verified `@kismetglobalfoundation.org` institutional addresses once domain MX/SPF/DKIM records are live.
   - **DB-First Partial-Failure Isolation:** Across `whistleblower_reports`, `launch_rsvps`, `newsletter_subscribers`, and inquiry routes, **Supabase DB commit defines user-facing `Success`**. If Resend fails after DB persistence, the API returns `Success` to the user (preventing duplicate submissions) and logs/queues a server-side Resend retry job.
3. **Paystack / Flutterwave (NGN & Pan-African Rails):**
   - Environment keys: `PUBLIC_PAYSTACK_PUBLIC_KEY`, `PAYSTACK_SECRET_KEY`, `PUBLIC_FLUTTERWAVE_PUBLIC_KEY`, `FLUTTERWAVE_SECRET_KEY`, `FLUTTERWAVE_WEBHOOK_HASH`.
   - Activated **only after** CAC/anchor entity registration, bank KYC, and Board approval; webhook handlers must enforce server-side HMAC/hash signature verification.
4. **Gemini API (`GEMINI_API_KEY` — Phase 5 Bounded Hook):**
   - Server-side AEO/GEO Q&A assistant grounded strictly in approved `CMSAdapter` records and published governance documents. In Sections 1–3, scoped solely to the Section 1 header **AI Guide** drawer trigger (no full FAQ page copy authored yet).
5. **WhatsApp Cloud API (`PUBLIC_WHATSAPP_NUMBER=+2348137538723`, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_VERIFY_TOKEN`):**
   - Phase 1 Click-to-Chat (`https://wa.me/2348137538723`) for partnership, donor concierge, and launch event inquiries; Phase 5 automated supporter concierge.
   - **Hard Security Boundary:** WhatsApp Cloud API (`+234 813 753 8723`) is **explicitly excluded** from all confidential whistleblower intake, routing, or alert payloads.
6. **Whistleblower One-Way Security & NDPA Contract (`POST /api/whistleblower`):**
   - Strict RLS (zero public reads; access restricted to Independent Audit Committee / Ombudsman).
   - **Zero-PII Anonymous Mode:** Logs zero IP address, `User-Agent`, cookies, or analytics telemetry when anonymous mode is selected.
   - **One-Time Case ID & No Unauthenticated Lookup:** Generates and displays a one-time cryptographic case reference ID upon submission; exposes **no unauthenticated `GET ?case_id=` endpoint** (eliminating case-ID enumeration risk).
   - **Metadata-Only Alerts:** Resend notifies the Independent Ombudsman via the server-configured oversight address (`OMBUDSMAN_ALERT_EMAIL`) with timestamp + category metadata only (never report narrative or reporter PII). Offline fallback instructs the reporter to retry or check the Compliance & Audit Vault for the published oversight contact.

---

## 6. Honest Pre-Launch Data & Progressive Disclosure Policy (Zero Placeholders)

### 6.1 Core Integrity Rules
- **Zero Fabrication & Zero Visible Placeholders:** Never invent CAC/Incorporated Trustees registration numbers, charity/tax-exempt IDs, bank/escrow account numbers, Board Trustee names, executive hire names, signed delivery partner names, or live disbursed totals—and **never ship bracketed placeholder tags in public UI copy**.
- **Null-Safe Conditional UI Rendering:** Every unconfirmed operational record uses a nullable backend field (`string | null` or `status: 'in_formation' | 'pending_issuance' | 'published'`). When `null`, the UI renders dignified, publication-ready founding-stage prose explaining the current institutional milestone without leaving blanks or brackets.
- **Strict Live Audited vs. Year 1 Pilot Target Split:**
  - **Audited Live Baseline:** All 5 Impact Bar KPIs (`Total Capital Pooled`, `Capital Recycled`, `People Reached`, `% Women Prioritized`, `Community Opportunity Index`) report `0` / `Pre-Launch Baseline` until the first statutory audit closes.
  - **Year 1 Pilot Targets:** Explicitly labeled as planning targets anchored to the Launch Blueprint & Brief (`$5M–$25M` founding commitments, `$5M` Capital Access guarantee pool, `133,000+` combined pilot reach across 4 programs, `>= 50%` women prioritized, and Year 1 COI baseline).

### 6.2 Progressive Disclosure Mapping (Pre-Launch -> Post-Ratification)
| Institutional Field | Nullable CMS / Config Field | Clean Pre-Launch Public Display | Post-Ratification Display |
| :--- | :--- | :--- | :--- |
| **General & Partner Email** | `officialDomainEmail: string \| null` | Active founding desk (`obinnaezeala.c@gmail.com`) | Verified `@kismetglobalfoundation.org` aliases |
| **Social Handles** | `socialProfiles: SocialLink[]` | Target handle `@kismetglobalfdn` (hides inactive links cleanly) | Verified clickable social icons |
| **CAC Registration Number** | `cacRegistrationNo: string \| null` | *"Incorporation filing in progress with the Corporate Affairs Commission (CAC), Nigeria; official certificate published upon issuance."* | Official CAC Incorporated Trustees number + PDF link |
| **Bank / Wire Coordinates** | `wireSettlementConfig: BankWireConfig \| null` | *"Verified wire details issued directly following donor due diligence and pledge onboarding."* | Verified multi-currency NGN/USD/GBP/EUR settlement instructions |
| **Board of Trustees Roster** | `trustees: TrusteeRecord[]` (`isRatified`) | Founding Seat Mandate Cards (*"Inaugural Board Formation in Progress — Majority Global South Charter"*) | Full trustee profiles, jurisdictions & annual COI disclosures |
| **Executive Leadership** | `executiveDirectorName: string \| null` | *"Active recruitment underway for an experienced Executive Director / Head of Operations."* | Appointed executive bio & office contact |
| **Lagos Office Street Address** | `registeredStreetAddress: string \| null` | *"Headquartered in Lagos, Nigeria (Pan-African & Global South Hub)."* | Verified physical Lagos headquarters street address |
| **Launch Event Schedule** | `launchEventSchedule: EventSchedule \| null` | *"Lagos & Global Livestream — Register below for priority seat allocation and confirmed event schedule."* | Confirmed date, Lagos venue & livestream link |
| **Named Delivery Partners** | `namedPartner: string \| null` | *"Pilot partner due diligence in progress — named delivery partners published upon contract sign-off."* | Named local partner profiles, budgets & baseline PDFs |

---

## 7. Complete Deliverables Index (Sections 1–9)

1. **`00-ALIGNMENT-AND-RECONCILIATION.md`** *(this document)* — Brand v2.0 reconciliation, Plain-English Readability Standard, WCAG rules, route map, provider-agnostic backend contracts, and zero-placeholder progressive disclosure policy.
2. **`SECTION-01-GLOBAL-NAVIGATION.md`** — Global Navigation Bar & Sticky Header.
3. **`SECTION-02-HOMEPAGE.md`** — Complete 8-block Homepage.
4. **`SECTION-03-ABOUT-AND-GOVERNANCE.md`** — About Us, Values, Board, Compliance Vault & Whistleblower Portal.
5. **`SECTION-04-PROGRAM-DETAIL-PAGES.md`** — Reusable Template + 4 Flagship Programs + Kismet Lab & Open Window.
6. **`SECTION-05-GIVE-AND-PARTNER-HUB.md`** — Multi-Currency Giving, Impact Calculator, Crowdfunding States, Wire Transfers, Resend Receipts & In-Kind/Volunteer Intake.
7. **`SECTION-06-KNOWLEDGE-HUB-EBOOKS-SEMINARS.md`** — Newsroom/Blog, Reports, Ebook Library (Pay-What-You-Want / Free Community Access), and Seminars/Video Hub.
8. **`SECTION-07-APPLICATION-PORTALS-AND-FAQ.md`** — 4 Multi-Audience Onboarding Portals & AEO-Ready FAQ / Help Centre.
9. **`SECTION-08-AI-ASSISTANT-AND-WHATSAPP-AGENT.md`** — Gemini AI Guide & WhatsApp Agent (`+234 813 753 8723`) System Prompt, Flows & 10 Core Plain-English Q&As.
10. **`SECTION-09-GLOBAL-FOOTER-AND-LEGAL.md`** — 4-Column Global Footer, Lagos Hub Details, Plain-English NDPA Privacy Policy, Cookie Consent Banner & Donor Acceptance Summary.
