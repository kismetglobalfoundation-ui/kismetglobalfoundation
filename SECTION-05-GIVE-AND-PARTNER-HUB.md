# Section 5: Give & Partner Hub (`/donate` & `/partner`)

> **Document Scope:** Section 5 of 9 — Multi-Currency Donation & Crowdfunding Checkout (`NGN` via Paystack / Flutterwave, `USD` / `GBP` / `EUR` via provider-agnostic `InternationalCardGateway`, and Direct Bank Transfer / Wire onboarding), Dynamic Impact Calculator, 4 Crowdfunding Progress States, Automated Resend Receipts, and In-Kind / Skilled Volunteer Contribution Flows.  
> **Canonical Routes:** `/donate` (`#checkout`, `#crowdfunding`, `#wire-institutional`, `#in-kind-volunteer`) · `/partner`  
> **Design System:** `BRAND-GUIDE.md` v2.0 (`#F6F2EA`, `#FFFFFF`, `#18244B`, `#46516F`, `#D8A63B`, `#9A6C13`, `#C85A17` exclusive Donate CTA at `>= 18.67px` `Manrope 700+` with `#FFFFFF` text, `#1F6E66` Teal for impact/recycling metrics, `#DDD6C7` rules; 2-Mark Logo System; Zero Placeholders & Zero Savior Language).

---

## Block 5.1 — Split-Screen Multi-Currency Giving & Dynamic Impact Calculator (`/donate#checkout`)

### [UI/LAYOUT NOTE]
- **Split-Screen Editorial Architecture (`max-width: 1280px`, `padding: 64px 24px 88px`):**
  - **Left Column (`48%` desktop) — Emotional & Governance Assurance Panel (`#18244B` Deep Midnight Indigo card, `border-radius: 8px`, `padding: 40px`):**
    - Concept 08 Dark Wordmark (`kismet-global-foundation-logo-dark.svg`, min `160px`), `Cormorant Garamond 700` headline (`#F6F2EA`), unretouched documentary portrait with `#18244B` scrim + `Location · Local Partner · Context` caption, **Dynamic Impact Calculator Live Readout Card** (`rgba(255, 255, 255, 0.06)` surface with `1px solid rgba(216, 166, 59, 0.35)` border), and three institutional trust seals (`100% Open Grants Ledger`, `Majority Global South Governance`, `Capital Recycling`).
  - **Right Column (`52%` desktop) — Stateful Giving Engine (`#FFFFFF` Crisp Ivory White elevated card, `border: 1px solid #DDD6C7`, `padding: 40px`):**
    - **Step 1 — Frequency & Currency Bar:** Two-tab frequency switch (`Monthly` default selected / `One-Time`) paired with 4-currency selector (`NGN`, `USD`, `GBP`, `EUR`, synced bidirectionally with Section 1 Header `?currency=`).
    - **Step 2 — Preset Amount Grid + Custom Input:** 4 preset amount buttons (`>= 44px × 44px` tap targets, `Manrope 700` `tabular-nums`, active border `2px solid #18244B` on `#F6F2EA`) + custom numeric input (`aria-label="Enter custom donation amount"`).
    - **Step 3 — Fund / Program Designation Selector:** Clean dropdown choosing `Where Needed Most (Opportunity Fund)`, `Core Endowment (Permanent Base)`, `Skills to Work`, `Capital Access (Reused Guarantees)`, `Healthy Communities`, `Clean Energy & Resilience`, `Food & Nutrition`, or `Charity Giveaways (Partnerships)`.
    - **Step 4 — Payment Rail & Pre-Launch Mode Banner:**
      - When `checkoutMode === 'prelaunch_gated'` (before CAC + settlement bank KYC completes): transparently displays an editorial **Founding Pledge Registration** button (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`: `Register Founding Pledge`)—recording the non-binding pledge cleanly in Supabase with zero card charge and issuing an immediate Resend confirmation!
      - When `checkoutMode === 'live'`: routes `NGN` to **Paystack** or **Flutterwave** inline/redirect modal, and `USD`/`GBP`/`EUR` to the configured **`InternationalCardGateway`** (with **Direct Bank Transfer / Wire** always available as a sibling tab!).
- **WCAG 2.1 AA Guardrails:**
  - `#C85A17` CTA button text (`#FFFFFF`) MUST stay `>= 18.67px` (`19px` `Manrope 700`).
  - Dynamic Impact Calculator updates announce smoothly via `aria-live="polite"` without jarring visual jumps under `prefers-reduced-motion: reduce`.

### [FINAL COPY]

#### Left Assurance Panel (`#18244B`)
- **Eyebrow (`#D8A63B` on `#18244B`):** `GIVE WITH TRUST · SEE REAL RESULTS`
- **Headline (`H1` — `Cormorant Garamond 700`):** `Put your giving where every naira and dollar works more than once.`
- **Lead Copy:** `Your support backs trusted local partners in job skills, fair small-business loans, healthcare, and clean solar power—governed by a Majority Global South Board and reported openly, good or bad.`
- **Documentary Caption (`Location · Local Partner · Context`):** `Lagos, Nigeria · Local Partner · Small business owners and trainers reviewing workshop growth plans together`
- **Trust Pillars Strip:** `Audited Every Year` · `Reused Loan Support` · `Zero Fees for Applicants`

#### Right Stateful Giving Card (`#FFFFFF`)
- **Frequency Toggle:** `Monthly` *(Sub-label: `Helps local partners plan ahead`)* · `One-Time`
- **Currency Selector Labels:** `NGN (₦)` · `USD ($)` · `GBP (£)` · `EUR (€)`
- **Preset Amount Matrix (Auto-Scaled by Active Currency):**
  - **`NGN`:** `₦15,000` · `₦50,000` · `₦150,000` · `₦350,000` · `Other Amount`
  - **`USD`:** `$40` · `$100` · `$200` · `$500` · `Other Amount`
  - **`GBP`:** `£35` · `£80` · `£160` · `£400` · `Other Amount`
  - **`EUR`:** `€40` · `€90` · `€185` · `€450` · `Other Amount`
- **Dynamic Impact Calculator Live Microcopy (Updates Instantly As You Type):**
  - *Skills to Work (`$200` estimate):*
    - Input `$200` (or `₦320,000` / `£160` / `€185`): **`Helps train 1 young person in Skills to Work and track them into a real job.`**
    - Input `$1,000`: **`Helps train 5 young people (at least half women) in practical job skills.`**
  - *Capital Access (`$100` guarantee estimate):*
    - Input `$100`: **`Helps back a fair business loan for 1 woman-led or small business—and when repaid, that backing helps the next business.`**
  - *Healthy Communities (`$40` yearly estimate):*
    - Input `$40`: **`Helps provide basic clinic care, nutrition, and clean water for 1 person for a full year.`**
  - *Clean Energy & Resilience (`$100` home estimate):*
    - Input `$100`: **`Helps connect 1 off-grid home or small farm to affordable pay-as-you-go solar power.`**
  - *Food & Nutrition (`$30` family food pack estimate):*
    - Input `$30` (or `₦45,000` / `£25` / `€28`): **`Helps source fresh locally grown food packs and child nutrition support for 1 family through a neighborhood food hub.`**
  - *Charity Giveaways — Partnerships (`$50` outreach kit estimate):*
    - Input `$50` (or `₦75,000` / `£40` / `€46`): **`Helps co-sponsor practical back-to-school kits, household essentials, or festive family boxes with our outreach partners.`**
  - *Where Needed Most (Opportunity Fund):*
    - Input `$200`: **`Could help train 1 youth in job skills, back fair loans for 2 small businesses, support health & clean water for 5 people, or stock fresh local food packs for 6 families.`**
  - *Calculator Honesty Footnote (`Source Sans 3`, `12px`, `#46516F`):*
    `These are honest Year 1 planning estimates. Real audited cost-per-person numbers are published openly with every local partner.`
- **Payment Rail Badges & Selector:**
  - *When `NGN` active:* `Pay easily with Paystack or Flutterwave (Bank Card, Transfer, or USSD)`
  - *When `USD` / `GBP` / `EUR` active:* `International Card Payment · Direct Bank Transfer / Wire`
- **Pre-Launch Honest Mode Banner (Shown while `checkoutMode === 'prelaunch_gated'`):**
  > **Badge (`IBM Plex Mono`, `#9A6C13` on `#FFFFFF`):** `EARLY PLEDGE MODE`  
  > **Copy:** `Live card and Naira checkouts will switch on right after our CAC registration and bank checks finish. Leave your early pledge below—no card is charged today, and our Lagos team will email you as soon as live giving opens.`
- **NDPA Consent Checkbox (`required`):**
  `I agree that Kismet Global Foundation can save my pledge details under Nigeria's Data Protection Act (NDPA 2023) to send receipts and impact updates.`
- **Primary CTA Button (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`):**
  - *Pre-launch mode:* `Save Early Pledge ({formattedAmount})`
  - *Live mode:* `Give {formattedAmount} ({frequency})`

### [BACKEND / CMS FIELDS]
```sql
create table public.donation_pledges (
  id uuid primary key default gen_random_uuid(),
  pledge_reference text not null unique, -- e.g., KGF-PLG-2026-8F4A
  mode text not null check (mode in ('prelaunch_pledge', 'live_checkout', 'direct_wire_request')),
  frequency text not null check (frequency in ('monthly', 'one_time')),
  currency text not null check (currency in ('NGN', 'USD', 'GBP', 'EUR')),
  amount_minor bigint not null check (amount_minor > 0),
  designation text not null check (designation in (
    'opportunity_fund', 'core_endowment', 'skills-to-work',
    'capital-access', 'healthy-communities', 'clean-energy-resilience',
    'food-nutrition', 'charity-giveaways'
  )),
  crowdfunding_campaign_slug text,
  payment_rail text not null check (payment_rail in (
    'prelaunch_unbilled', 'paystack', 'flutterwave', 'international_card_gateway', 'direct_wire'
  )),
  payment_status text not null default 'pledged' check (
    payment_status in ('pledged', 'pending_payment', 'settled', 'failed', 'refunded')
  ),
  donor_name text not null,
  donor_email text not null,
  organization_name text,
  ndpa_consent boolean not null check (ndpa_consent = true),
  ndpa_consent_at timestamptz not null default now(),
  resend_receipt_status text not null default 'pending' check (
    resend_receipt_status in ('pending', 'sent', 'failed_retry_queued')
  ),
  created_at timestamptz not null default now()
);
```
- **API Routes:** `POST /api/donate/pledge` (Pre-launch Founding Pledge & Direct Wire request), `POST /api/donate/checkout` (Live Paystack/Flutterwave or `InternationalCardGateway` session initializer), `POST /api/webhooks/paystack`, `POST /api/webhooks/flutterwave`, `POST /api/webhooks/international-card` (strict HMAC signature verification; DB-first commit before Resend receipt).
- **Dynamic UI States (All 5 Required):**
  1. **Empty:** Defaults cleanly to `Monthly` + active header currency (`USD` or `NGN`) + second preset amount highlighted; Impact Calculator renders immediate equivalent without requiring typing.
  2. **Loading:** Disables CTA (`aria-busy="true"`), swaps label to `Securing pledge...` (pre-launch) or `Connecting to verified payment rail...` (live), locks currency/amount edits mid-request.
  3. **Validation:** Rejects amount `<= 0` or below minimum (`₦1,000` / `$5` / `£5` / `€5`), invalid email, missing donor name, or unchecked NDPA consent with clear inline `aria-describedby` guidance.
  4. **Success:** Displays crisp `#1F6E66` confirmation panel with Reference ID (`KGF-PLG-...` or `KGF-RCPT-...`), summary of chosen pillar and illustrative impact, confirmation that a Resend email receipt is on the way, and link to download/print the pledge summary.
  5. **Error:** Preserves donor entries on gateway timeout or 5xx error (`role="alert"`): `"Your payment or pledge could not be completed—no funds were debited. Please try again or reach our giving desk at obinnaezeala.c@gmail.com."`

---

## Block 5.2 — Project Crowdfunding Cards & 4 Progress States (`/donate#crowdfunding`)

### [UI/LAYOUT NOTE]
- **Surface:** Warm Stone Parchment (`#F6F2EA`) band containing a 2-column grid of Crisp Ivory White (`#FFFFFF`) campaign cards (`1px solid #DDD6C7`, `padding: 28px`, `border-radius: 8px`).
- **Progress Bar Architecture (Semantic Accessible `<div role="progressbar">`):**
  - Track: `#EFEAE0` (`height: 8px`, `border-radius: 999px`).
  - Fill: `#1F6E66` Deep Savanna Teal for active funding, transitioning to `#18244B` Deep Midnight Indigo once `Pilot Fully Funded (Capital Deployed)` and `Post-Pilot Audit Published`.
  - Above bar: `Manrope 800` `tabular-nums` amount raised vs. target (`USD` canonical reporting) + right-aligned `IBM Plex Mono` status pill.

### [FINAL COPY] — All 4 Required Crowdfunding Progress Bar States

| State Key | Status Pill (`IBM Plex Mono`) | Progress Bar Copy & CTA Behavior |
| :--- | :--- | :--- |
| **`active`** | `OPEN FOR SUPPORT` (`#1F6E66` on `#FFFFFF`) | **`{raisedDisplay} raised out of {targetDisplay} goal ({pct}%)`** · Helper: `Money is sent to our local partner only against real cash received and signed milestones.` · CTA (`#C85A17` `19px` `Manrope 700`): `Support This Project` |
| **`80_percent_funded`** | `80%+ FUNDED · ALMOST THERE` (`#9A6C13` on `#FFFFFF`) | **`{raisedDisplay} raised — only {remainingDisplay} left to launch fully ({pct}%)`** · Helper: `Reaching 100% unlocks full project start and public baseline reporting.` · CTA (`#C85A17` `19px` `Manrope 700`): `Help Finish This Goal` |
| **`fully_funded_deployed`** | `100% FUNDED · WORK UNDERWAY` (`#18244B` on `#F6F2EA`) | **`100% Funded ({targetDisplay}) — Funds sent to our local partner`** · Helper: `Funding is complete. Follow field updates here while results are measured.` · CTA (`#18244B` outlined): `Follow Project Updates` *(Donation button closed)* |
| **`post_pilot_audit_published`** | `COMPLETED & AUDITED` (`#1F6E66` solid pill, `#FFFFFF` text) | **`Project Completed & Checked — Full results and lessons are open to read`** · Helper: `Shows cost per person, women included, reused funds, and honest lessons learned.` · CTA (`#18244B` solid): `Read Full Audit Report` |

- **Inaugural Pre-Launch Campaign Card Copy (Shown Cleanly Before Cash Raises Open):**
  1. **Anchor Pilot 01 — Skills to Work (Two-City Youth Cohort):** Target: `3,000 youth (50%+ women) · $200–$500/learner` · Status Pill: `FOUNDING PLEDGE OPEN` · Action: `Pledge Toward Skills Pilot`
  2. **Anchor Pilot 02 — Capital Access (Women-Led SME Guarantee Pool):** Target: `$5M rotating guarantee pool · ~10,000 small businesses` · Status Pill: `FOUNDING PLEDGE OPEN` · Action: `Co-Fund Guarantee Pool`

### [BACKEND / CMS FIELDS]
```ts
export type CrowdfundingState =
  | 'founding_pledge_open'
  | 'active'
  | '80_percent_funded'
  | 'fully_funded_deployed'
  | 'post_pilot_audit_published';

export interface CrowdfundingCampaign {
  slug: string;
  pillarSlug: ProgramSlug;
  title: string;
  targetAmountUsd: number;
  raisedAmountUsd: number;     // Strictly audited/settled cash + verified commitments
  state: CrowdfundingState;
  namedPartner: string | null; // null -> "Local Delivery Partner Vetting Underway"
  auditReportUrl: string | null;
  photo: DocumentaryPhotoAsset | null;
}
```
- **Dynamic UI States:** `Empty` renders the two founding anchor pilot cards cleanly; `Loading` keeps static card frames visible with `#DDD6C7` progress bar shimmer; `Validation` enforces `raisedAmountUsd >= 0` and requires `auditReportUrl !== null` before allowing `post_pilot_audit_published`; `Success` pre-selects `designation` when clicking `Back This Pilot`; `Error` degrades cleanly to pre-launch pledge status without showing stale numbers.

---

## Block 5.3 — Institutional Pledges, Direct Bank Transfer / Wire & Resend Receipts (`/donate#wire-institutional`)

### [UI/LAYOUT NOTE]
- **Surface:** Crisp Ivory White (`#FFFFFF`) structured 2-column institutional band (`border-top: 1px solid #DDD6C7`). Left column covers **Major Gifts, Sovereign & Corporate Co-Funding, and Direct Wire Protocol**; right column holds the **Direct Wire & Institutional Pledge Request Card** (`#F6F2EA` surface with `1px solid #DDD6C7`).

### [FINAL COPY]
- **Eyebrow (`#9A6C13` on `#FFFFFF`):** `MAJOR GIFTS & BANK TRANSFERS`
- **Heading (`H2` — `Cormorant Garamond 700`):** `Corporate Sponsorships, Major Pledges & Bank Transfers`
- **Body Copy:** `Companies, family offices, diaspora groups, governments, and major donors can give through multi-year grants, joint projects, or direct bank transfers in Naira, USD, GBP, or EUR. To keep Kismet independent, no single donor can hold more than 20% of governance control, and we only spend real cash received—never pledges alone.`
- **Direct Bank Transfer / Wire Protocol (Zero Fabricated Account Numbers & Zero Brackets):**
  > **How Direct Bank Transfers Work:** `To keep every donor safe from transfer fraud and follow banking checks properly, our Lagos team sends verified bank and wire details directly once you submit a quick transfer request below. We reply within 2 working days.`
- **Wire / Institutional Desk Contact:** `Email: obinnaezeala.c@gmail.com` · `WhatsApp: +234 813 753 8723`
- **Button (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`):** `Request Bank Transfer Details`

#### Automated Resend Email Receipt & Pledge Confirmation Templates
1. **Template A — Early Pledge Confirmation Email (Pre-Launch Mode):**
   - **Subject:** `We received your early pledge to Kismet Global Foundation ({pledge_reference})`
   - **Body:**
     > `Hello {donor_name},`  
     > `Thank you for pledging {formatted_amount} ({frequency}) toward {designation_label} with Kismet Global Foundation.`  
     > `Your Reference ID: {pledge_reference}`  
     > `Status: Early Pledge Saved (No money has been taken from your card or bank account today.)`  
     > `We are finishing our CAC registration and bank account checks. As soon as verified online giving opens, our Lagos team will email you our open records and clear payment steps. Every grant, partner, and audited result will be shared openly.`  
     > `Fortune, made fair.`  
     > `Kismet Global Foundation · Lagos, Nigeria · WhatsApp: +234 813 753 8723`
2. **Template B — Official Donation Receipt Email (Post-KYC Live Checkout):**
   - **Subject:** `Official Receipt — Thank you for giving to Kismet Global Foundation ({receipt_reference})`
   - **Body:**
     > `Hello {donor_name},`  
     > `Thank you! We have received your {frequency} gift of {formatted_amount} via {payment_rail_label}.`  
     > `Receipt Number: {receipt_reference} · Date (UTC): {settled_at_iso} · Program: {designation_label}`  
     > `Your generosity backs local partners working on job skills, fair small-business loans, healthcare, and clean solar power—tracked openly in our yearly independent audit.`  
     > `Fortune, made fair.`  
     > `Kismet Global Foundation · Lagos, Nigeria`

### [BACKEND / CMS FIELDS]
- **Wire Config Contract:** `wireSettlementConfig: BankWireConfig | null` — while `null` (pre-KYC), UI displays the verified concierge request form (`POST /api/donate/pledge` with `mode = 'direct_wire_request'`); once populated and Board-approved post-KYC, UI unlocks read-only multi-currency transfer details alongside a wire-confirmation upload/notification form.
- **Resend Partial-Failure Rule:** Supabase commit defines user `Success`; if Resend receipt delivery fails, mark `resend_receipt_status = 'failed_retry_queued'` and trigger background replay without double-charging or duplicating rows.

---

## Block 5.4 — In-Kind Material Donations & Skilled Volunteering (`/donate#in-kind-volunteer` & `/partner`)

### [UI/LAYOUT NOTE]
- **Surface:** Warm Stone Parchment (`#F6F2EA`) 2-column split card layout (`#FFFFFF` cards, `1px solid #DDD6C7`) with clean tab switching between **In-Kind & Material Contributions** and **Skilled Pro-Bono Volunteering** (`#18244B` Deep Midnight Indigo primary submit buttons—keeping `#C85A17` exclusive to financial giving/donor partnership CTAs).

### [FINAL COPY]
- **Eyebrow (`#18244B` on `#F6F2EA`):** `GIVE SKILLS OR USEFUL EQUIPMENT`
- **Heading (`H2` — `Cormorant Garamond 700`):** `Share Useful Tools, Tech, or Your Professional Skills`
- **Intro:** `You do not need to give cash to make a real difference. Companies and experienced professionals can support our local partners with needed equipment, tech credits, or volunteer expertise.`
- **Tab 1 — Equipment & Material Donations:**
  - *Simple Rule:* `So nothing goes to waste, we only accept working, genuinely needed items matched with a local partner—such as laptops, trade tools, clinic equipment, solar kits, or cloud software.`
  - *Fields:* Your Name (`required`), Company or Group (`required`), Email (`required`), Type of Support (`Food & Nutrition Supplies` | `Charity Giveaway Items — School Kits / Household Goods` | `Tech & Internet` | `Trade & Training Tools` | `Clinic & Clean Water Items` | `Solar Equipment` | `Other`), Quantity & Condition (`required`, max `600` chars), City / Country (`required`), NDPA Consent Checkbox (`required`).
  - *Submit Button (`#18244B` + `#FFFFFF`):* `Offer Equipment or Services`
- **Tab 2 — Volunteer Your Skills:**
  - *Simple Rule:* `We match skilled volunteers—accountants, lawyers, researchers, engineers, trainers, and local photographers—with short, clear tasks alongside our Lagos team and local partners.`
  - *Fields:* Full Name (`required`), Email (`required`), Your Skill Area (`Research & Data` | `Accounting, Audit & Law` | `Job Training & Teaching` | `Health & Clean Water` | `Solar & Clean Power` | `Media & Local Photography`), Time You Can Give (`2–4 hrs/month` | `5–10 hrs/month` | `Short Project`), City / Country (`required`), LinkedIn or Portfolio Link (`optional`), NDPA Consent Checkbox (`required`).
  - *Submit Button (`#18244B` + `#FFFFFF`):* `Sign Up to Volunteer`

### [BACKEND / CMS FIELDS]
- Writes via server-mediated `POST /api/intake/inkind` (`inkind_contributions`) and `POST /api/intake/volunteer` (`volunteer_inquiries`) in **Supabase** (`SUPABASE_SERVICE_ROLE_KEY`, RLS blocking public `SELECT`), followed by **Resend** acknowledgement.
- **Dynamic UI States:** All 5 states (`Empty`, `Loading`, `Validation`, `Success` returning `KGF-IKD-{shortId}` / `KGF-VOL-{shortId}`, `Error` preserving inputs with `obinnaezeala.c@gmail.com` & WhatsApp `+234 813 753 8723` fallback).
