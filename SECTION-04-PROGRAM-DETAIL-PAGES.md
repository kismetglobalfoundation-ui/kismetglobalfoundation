# Section 4: Program Detail Pages (`/programs` & `/programs/[slug]`)

> **Document Scope:** Section 4 of 9 — Reusable Program Detail Page Template + full publication-ready copy, UI/Layout specifications, and backend/CMS schemas for all **6 Core Programs** (`Skills to Work`, `Capital Access`, `Healthy Communities`, `Clean Energy & Resilience`, `Food & Nutrition`, `Charity Giveaways (Partnerships)`) plus **Kismet Lab** and **Open Window**.  
> **Canonical Routes:** `/programs`, `/programs/skills-to-work`, `/programs/capital-access`, `/programs/healthy-communities`, `/programs/clean-energy-resilience`, `/programs/food-nutrition`, `/programs/charity-giveaways`, `/programs/kismet-lab`, `/programs/open-window`  
> **Design System:** `BRAND-GUIDE.md` v2.0 (60/30/10 Warm Stone Parchment `#F6F2EA`, Crisp Ivory White `#FFFFFF`, Deep Midnight Indigo `#18244B`, Slate Indigo `#46516F`, Sovereign Warm Gold `#D8A63B`, Burnished Ochre `#9A6C13`, Terracotta Amber `#C85A17`, Deep Savanna Teal `#1F6E66`, Warm Limestone `#DDD6C7`; 2-Mark Logo System; 4-Role Typography; Zero Placeholders & Zero Savior Language).

---

## 4.0 Reusable Program Detail Page Template (`/programs/[slug]`)

### [UI/LAYOUT NOTE]

#### 1. Shared Page Architecture (7 Vertical Editorial Bands)
Every flagship program page shares one disciplined editorial cadence so institutional donors, local delivery partners, and prospective applicants can compare unit economics, evidence standards, and capital mechanisms side by side:

| Band | Surface Token | Layout & Motion Rules | Key Components |
| :--- | :--- | :--- | :--- |
| **1. Program Hero** | `#18244B` Deep Midnight Indigo | 12-column asymmetric split (`7 col` copy / `5 col` documentary field portrait). Top breadcrumb (`/programs`), `IBM Plex Mono` pillar index + SDG pills (`#D8A63B` / `#F6F2EA`), `Cormorant Garamond 700` H1 (`clamp(2.75rem, 5vw, 4.25rem)`), and two CTAs: `#C85A17` primary `Fund This Pillar` (`>= 18.67px` `Manrope 700`, `#FFFFFF`) + `#FFFFFF` outlined `Partner or Apply`. | Uses `-dark.svg` logo context on `#18244B`; bottom `#18244B` linear photo scrim for `Location · Local Partner · Context` caption (`>= 7:1`). |
| **2. Unit Economics & Pilot Strip** | `#FFFFFF` Crisp Ivory White | Full-width 4-column metric bar (`1px solid #DDD6C7` vertical dividers, stacks 2×2 tablet / 1-col mobile). `Manrope 800` `tabular-nums` in `#1F6E66` Deep Savanna Teal + `IBM Plex Mono` `YEAR 1 PILOT TARGET` pill. | Illustrative Unit Cost · Year 1 Scale Target · Capital Mechanism · Primary KPIs. Explicitly flags illustrative pilot assumptions pending field validation. |
| **3. Challenge & Local-First Design** | `#F6F2EA` Warm Stone Parchment | 12-column editorial grid: left 4-col sticky summary card (`#FFFFFF`, `1px solid #DDD6C7`), right 8-col long-form narrative (`max-width: 65ch`, `Source Sans 3 400`, `#46516F`). | Explains structural root barrier, why local delivery partners lead execution, and how gender (`SDG 05`) & inequality (`SDG 10`) lenses apply. |
| **4. Capital Mechanism & Recycling Flow** | `#FFFFFF` Crisp Ivory White | Clean 3-step horizontal flow diagram (`SVG` line connectors animated once via `IntersectionObserver`, instant under `prefers-reduced-motion: reduce`) showing how funding enters, deploys through local partners, and—where recoverable—cycles back into the pool. | Ties each pillar explicitly to its **Kismet Capital Stack** layer (Opportunity Fund, Partnership Programs, or `Kismet Capital`). |
| **5. Measurement, Evaluation & Stop/Scale Rules** | `#F6F2EA` Warm Stone Parchment | 2-column split: left table of 3-level metrics (**Outputs → Outcomes → Lasting Impact**), right `#18244B` dark governance callout card detailing 6-monthly **Scale · Adapt · Stop** review thresholds and independent Kismet Lab evaluation. | Reinforces evidence-led honesty—publishing underperforming assumptions alongside wins. |
| **6. Pilot Delivery & Partner Status Band** | `#FFFFFF` Crisp Ivory White | Structured status card showing active pilot rollout stage (`Partner Selection & Baseline Design` -> `Pilot Active` -> `Post-Pilot Audit Published`), paired with two clean pathway links: **Delivery Partners / Lenders** and **Prospective Program Applicants**. | Zero fabricated partner names; gracefully renders named local delivery partners once `signedPartners.length > 0`. |
| **7. Related Pillars Cross-Navigation** | `#F6F2EA` Warm Stone Parchment | 3-column compact rail linking to the remaining flagship pillars and cross-cutting enablers (`Kismet Lab` & `Open Window`). | Reinforces that skills, capital, health, and clean energy interlock. |

#### 2. Strict WCAG 2.1 AA & Reduced-Motion Guardrails
- `#FFFFFF` text on `#C85A17` (`Fund This Pillar`) **MUST** render at `>= 18.67px` (`19px` `Manrope 700+`) with `2px solid #F6F2EA` focus ring on dark surfaces or `2px solid #18244B` on light surfaces.
- `#9A6C13` Burnished Ochre small labels (`< 18.67px`) appear **exclusively on `#FFFFFF`** surfaces (`4.64:1`). On `#F6F2EA` surfaces, use `#18244B`, `#46516F`, or `#1F6E66` for all small eyebrows and captions.
- Under `@media (prefers-reduced-motion: reduce)`, disable all SVG path draws and entrance fades; keep sticky pillar navigation static.

### [FINAL COPY] — Shared Template Microcopy
- **Breadcrumb Root:** `Our Programs` (`/programs`) → `{Program Title}`
- **Clear Cost Note (Required beneath Band 2 Metric Strip):**
  > `Honest Planning Note: These cost ranges and Year 1 goals come from our founding launch plan. Every budget is checked and confirmed with our local partner before any money is sent.`
- **No Application Fees Promise (Displayed on Band 6 across all 4 pillars):**
  > `Zero Fees — Always: Kismet Global Foundation and our local partners will NEVER ask you to pay a fee to apply for training, loans, or community support.`
- **6-Month Honest Check-In Rule (Band 5 Standard Box):**
  > `Every six months, our team checks real results on the ground: we Grow what is working well, Fix what has small problems, and Stop anything that is not truly helping families.`

### [BACKEND / CMS FIELDS] — Shared `ProgramDetailRecord` Schema
```ts
export type ProgramSlug =
  | 'skills-to-work'
  | 'capital-access'
  | 'healthy-communities'
  | 'clean-energy-resilience'
  | 'food-nutrition'
  | 'charity-giveaways'
  | 'kismet-lab'
  | 'open-window';

export type PilotRolloutStage =
  | 'partner_vetting'
  | 'baseline_signed'
  | 'pilot_active'
  | 'audit_published';

export interface SignedDeliveryPartner {
  partnerId: string;
  organizationName: string;
  region: string;
  roleSummary: string;
  baselinePdfUrl: string | null;
}

export interface ProgramDetailRecord {
  slug: ProgramSlug;
  indexLabel: '01' | '02' | '03' | '04' | '05' | '06' | 'ENABLER 01' | 'ENABLER 02';
  title: string;
  sdgBadges: string[];
  heroEyebrow: string;
  heroHeadline: string;
  heroSummary: string;
  unitCostDisplay: string;         // e.g. "$200–$500 / learner"
  year1PilotTargetDisplay: string; // e.g. "3,000 youth across 2 cities"
  capitalInstrument: string;
  womenPriorityFloor: string;
  rolloutStage: PilotRolloutStage;
  signedPartners: SignedDeliveryPartner[]; // Empty [] pre-launch -> clean partner-vetting state
  outputs: string[];
  outcomes: string[];
  lastingImpact: string[];
  heroPhoto: DocumentaryPhotoAsset | null;
  activeCrowdfundingSlug: string | null;   // Links to Section 5 crowdfunding card when active
  updatedAt: string;
}
```
- **Dynamic UI States (Shared Across All 6 Program Pages):**
  1. **Empty:** When `signedPartners` is empty (`[]`) pre-launch, Band 6 renders a calm, authoritative `"Partner Due Diligence & Baseline Design Underway"` panel linking to Delivery Partner Intake (`/#get-involved`) and Applicant Alert Registry—never an empty table or broken card.
  2. **Loading:** Static Astro HTML paints immediately; any live pilot progress badge fetched from Supabase renders an inline `#DDD6C7` shimmer pill (`aria-busy="true"`).
  3. **Validation:** Runtime guard validates `slug` allowlist, non-empty `sdgBadges`, `consentDocumented === true` on all photos, and zero prohibited passive-recipient terms (`"beneficiary"`, `"beneficiaries"`). Unknown slugs return a clean `404` routing visitors back to `/programs`.
  4. **Success:** Full 7-band program dossier renders with active currency handoff (`/donate?currency={selected}&program={slug}`) and accessible deep-links.
  5. **Error:** If `CMSAdapter.getProgramBySlug()` fails, fall back cleanly to build-time verified static copy while suppressing stale/broken live counters.

---

## 4.1 Program `01` — Kismet Skills to Work (`/programs/skills-to-work`)

### [UI/LAYOUT NOTE]
- **Accent Pairings:** `#18244B` hero with `#D8A63B` `01 · SDGS 04, 05, 08` mono tag; `#1F6E66` Deep Savanna Teal tabular KPIs on `#FFFFFF` strip (`$200–$500`, `3,000 Youth`, `>= 50% Women`, `6-Month Placement`).
- **Capital Mechanism Diagram:** 3-step SVG visual illustrating **Pooled Grant -> Outcome-Linked Local Training Partner -> Verified Job or Self-Employment Income at 6 Months**.
- **Documentary Photography Subject:** Natural-light candid workshop scenes of young West African technical trainees and women apprentices mastering practical electrical, digital, healthcare-assistant, or green-energy trades.

### [FINAL COPY]
- **Hero Eyebrow (`#D8A63B` on `#18244B`):** `PROGRAM 01 · SDGS 04, 05, 08`
- **Hero Headline (`H1`):** `Kismet Skills to Work`
- **Hero Lead:** `Training only matters if it helps you earn a real living. Skills to Work funds hands-on job and trade training for unemployed youth aged 16–30—reserving at least half of all spots for women and paying local trainers based on real job placement and income after 6 months.`
- **Primary CTA (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`):** `Fund Skills to Work` *(routes to `/donate?currency={selected}&program=skills-to-work`)*
- **Secondary CTA:** `Register as a Training Partner or Learner` *(routes to `/#get-involved`)*
- **Unit Economics & Pilot Target Strip (4 Columns):**
  1. **Estimated Cost per Learner:** `$200–$500` *(Training, work tools, mentorship & job follow-up)*
  2. **Year 1 Pilot Goal:** `3,000 Youth` *(Across 2 cities, starting in Nigeria)*
  3. **Women Included:** `At least 50%` *(Safe schedules and support designed for young women)*
  4. **How Trainers Are Paid:** `Paid on Results` *(Final payment releases only when graduates are earning)*
- **The Problem & How We Solve It Locally:**
  - *Headline:* `Turning certificates into real monthly income.`
  - *Body:* `Across Nigeria, Africa, and the Global South, millions of smart young people finish school—or have to drop out early—without practical skills that employers actually pay for. Ordinary training programs pay schools just for filling classrooms, even when graduates stay jobless. Kismet does it differently: we team up with trusted local trade schools, workshops, and employers to teach high-demand skills, tie final payments to real jobs or self-employment within six months, and link graduates to Capital Access if they want to start their own business.`
- **How the Money Flows (Opportunity Fund + Results Payments):**
  - `Step 1 — Teach What Employers Need:` Local employers and training centers agree on real, in-demand trades (solar installation, tech & digital work, healthcare support, modern trades, food processing).
  - `Step 2 — Zero Cost to Learners:` Core funds cover tuition, tools, and learning support—students never pay to apply or attend.
  - `Step 3 — Paid When Graduates Earn:` Final partner payments are unlocked only after independent checks confirm graduates are working or earning steady income 6 months later.
- **How We Check Results:**
  - **What We Deliver:** Number of youth trained (at least 50% women), graduation rates, and recognized skill certificates.
  - **What Changes for Youth:** Share employed or self-employed within 6 months, increase in monthly take-home pay, and job retention at 12 months.
  - **Long-Term Impact:** More stable family incomes, stronger local workshops, and higher Community Opportunity Scores.
- **Documentary Caption Format:** `Lagos, Nigeria · Local Training Partner · Young women and men learning solar-repair skills alongside local mentors`
- **Pilot Rollout Status Copy:** `First Pilot Priority: Skills to Work is one of our top choices for our very first Year 1 project. We are vetting local training partners right now; partner names and free learner application dates will be posted here once signed.`

### [BACKEND / CMS FIELDS]
- **Supabase Integration:** Links to `partner_inquiries` (`pillar_slug = 'skills-to-work'`) for training providers/employers and `applicant_interest` (`pillar_slug = 'skills-to-work'`, `applicant_role = 'learner_youth'`) for prospective youth learners.
- **Admin-Editable Fields:** `unitCostDisplay`, `year1PilotTargetDisplay`, `pilotCities[]`, `signedPartners[]`, `openCallStatus` (`'pre_launch_registry' | 'applications_open' | 'cohort_full'`).
- **Dynamic UI States:** Follows §4.0 5-state contract; when `openCallStatus === 'applications_open'`, secondary CTA dynamically switches from `Join Learner Alert List` to `Apply for Current Cohort (Zero Fee)`.

---

## 4.2 Program `02` — Kismet Capital Access (`/programs/capital-access`)

### [UI/LAYOUT NOTE]
- **Accent Pairings:** Highlights **Deep Savanna Teal (`#1F6E66`)** as the signature **Capital Recycling** indicator across the 3-step Guarantee Loop diagram (`Kismet Guarantee Pool -> Local Lender Co-Lending -> Repayments Recycle Capital to Next Cohort`).
- **Metric Strip:** `$40–$120` Guarantee Cost/Borrower · `$5M` Year 1 Guarantee Pool · `~10,000` Small Businesses · `3–5` Local Lending Partners.

### [FINAL COPY]
- **Hero Eyebrow (`#D8A63B` on `#18244B`):** `PROGRAM 02 · SDGS 01, 05, 08, 09 · REUSED FUNDS`
- **Hero Headline (`H1`):** `Kismet Capital Access`
- **Hero Lead:** `Small businesses—especially those run by women—keep local markets alive, yet banks often lock them out with impossible collateral demands and crushing interest rates. Capital Access backs fair loans through trusted local lenders, and when businesses repay, that backing gets reused to help the next business owner.`
- **Primary CTA (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`):** `Fund Capital Access` *(routes to `/donate?currency={selected}&program=capital-access`)*
- **Secondary CTA:** `Partner as a Local Lender or Join Business Alerts` *(routes to `/#get-involved`)*
- **Unit Economics & Pilot Target Strip (4 Columns):**
  1. **Backing Cost per Business:** `$40–$120` *(Estimated net cost because repaid backing is reused)*
  2. **Year 1 Guarantee Pool Goal:** `$5M` *(Safety fund that helps local lenders say yes to small businesses)*
  3. **Year 1 Business Goal:** `~10,000 Businesses` *(Putting women-led and growing small businesses first)*
  4. **Local Lending Network:** `3–5 Lenders` *(Checked microfinance banks, cooperatives & trusted local lenders)*
- **The Problem & How We Solve It Locally:**
  - *Headline:* `Helping small businesses get fair loans—and reusing every dollar.`
  - *Body:* `Millions of hardworking market traders, tailors, food processors, and shop owners could grow and hire more staff tomorrow if they had fair credit. Banks ask for land titles they do not own, while informal loan sharks charge unbearable rates. Instead of handing out one-time cash that runs dry quickly, Kismet puts a $5M loan-guarantee safety net behind 3 to 5 vetted local lenders. That backing lowers the lender's risk so small business owners get fairer rates and realistic repayment plans—and as loans are repaid, Kismet's guarantee frees up to back the next group of entrepreneurs.`
- **How the Money Flows (Kismet Capital Reused Guarantees):**
  - `Step 1 — Safety Backing:` Kismet places a $5M guarantee reserve with 3–5 audited local lenders.
  - `Step 2 — Fair Local-Currency Loans:` Partner lenders give working-capital and equipment loans in local currency (like Naira) on clear, fair terms.
  - `Step 3 — Repay & Reuse:` When businesses grow and repay on time, our guarantee unlocks to back the next wave of small businesses.
- **How We Check Results:**
  - **What We Deliver:** Number of loans given, share going to women-led businesses, and clear interest rates.
  - **What Changes for Businesses:** Loan repayment rate, business sales growth, and new jobs created.
  - **Long-Term Impact:** How many times each guarantee dollar is reused, plus permanent credit records for small business owners.
- **Documentary Caption Format:** `Lagos, Nigeria · Local Lending Partner · Small business owner checking her stock records and loan repayment plan inside her tailoring shop`
- **Pilot Rollout Status Copy:** `First Pilot Priority: Capital Access is one of our top choices for our first Year 1 launch. We are checking local lenders and currency-safety rules now; partner lender names and how small businesses can apply will be posted here once signed.`

### [BACKEND / CMS FIELDS]
- **Supabase Integration:** Links to `partner_inquiries` (`pillar_slug = 'capital-access'`) for banks/microfinance lenders and `applicant_interest` (`pillar_slug = 'capital-access'`, `applicant_role = 'sme_owner'`) for women-led and small business founders.
- **Dynamic UI States:** Follows §4.0 5-state contract; displays live `capitalRecycledRatio` only once `rolloutStage === 'pilot_active' || 'audit_published'` (pre-launch displays `Year 1 Pilot Target: $5M Rotating Guarantee Pool`).

---

## 4.3 Program `03` — Kismet Healthy Communities (`/programs/healthy-communities`)

### [UI/LAYOUT NOTE]
- **Accent Pairings:** Calm editorial `#FFFFFF` and `#F6F2EA` surfaces paired with `#1F6E66` Deep Savanna Teal for health, nutrition, and clean-water indicators.
- **Metric Strip:** `$10–$40` Cost/Person/Year · `50` Target Communities · `~100,000` People Reached · `State & Local` Health Delivery Partners.

### [FINAL COPY]
- **Hero Eyebrow (`#D8A63B` on `#18244B`):** `PROGRAM 03 · SDGS 02, 03, 06`
- **Hero Headline (`H1`):** `Kismet Healthy Communities`
- **Hero Lead:** `One serious illness or dirty water source can wipe out years of a family's hard work. Healthy Communities teams up with state health offices and local clinics to improve everyday care, child and mother nutrition, clean drinking water, and safe sanitation.`
- **Primary CTA (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`):** `Fund Healthy Communities` *(routes to `/donate?currency={selected}&program=healthy-communities`)*
- **Secondary CTA:** `Partner as a Health or Clean Water Group` *(routes to `/#get-involved`)*
- **Unit Economics & Pilot Target Strip (4 Columns):**
  1. **Estimated Yearly Cost:** `$10–$40 / person` *(Basic clinic care, nutrition & clean water together)*
  2. **Year 1 Pilot Reach:** `50 Communities` *(Planned directly with state & local health teams)*
  3. **Year 1 People Reached:** `~100,000 People` *(Underserved urban and rural neighborhoods)*
  4. **How It Is Delivered:** `Local Clinics First` *(Upgrading existing clinics—never short-lived pop-ups)*
- **The Problem & How We Solve It Locally:**
  - *Headline:* `Keeping families healthy so medical bills do not push them back into poverty.`
  - *Body:* `Paying hospital bills out of pocket is one of the fastest ways working families lose their savings. Instead of building temporary clinics that shut down once donor money stops, Kismet works directly with state primary health teams, local nurses, and community water engineers. We fund essential medicines, maternal and child nutrition, reliable clean water points, and proper clinic supplies—checking whether families actually get quality care closer to home while paying less out of pocket.`
- **How the Money Flows (Opportunity Fund + Joint Partnerships):**
  - `Step 1 — Plan With Local Health Teams:` Work with state health agencies and ward committees so we fill real gaps without duplicating work.
  - `Step 2 — Direct Supplier Payments:` Pay verified suppliers directly for medicines, water boreholes, and clinic tools—preventing leaks or misuse.
  - `Step 3 — Built to Last Locally:` Local water committees and state health budgets take ownership of long-term upkeep from day one.
- **How We Check Results:**
  - **What We Deliver:** Clinics upgraded, working clean water and toilet points built, and local health workers trained.
  - **What Changes for Families:** More families getting care nearby, lower out-of-pocket medical bills, and healthier mothers and children.
  - **Long-Term Impact:** Fewer preventable illnesses, fewer missed school and work days, and stronger neighborhood clinics.
- **Documentary Caption Format:** `West Africa · State & Community Health Partner · Local nurses and water engineers checking a solar borehole and clinic supplies`
- **Pilot Rollout Status Copy:** `Planned Year 1 Pillar: Community selection will follow our first anchor pilot. Health clinics, NGOs, and clean-water partners can register their interest today.`

### [BACKEND / CMS FIELDS]
- **Supabase Integration:** Links to `partner_inquiries` (`pillar_slug = 'healthy-communities'`) for public health NGOs, clinic networks, and WASH operators, and `inkind_contributions` (`asset_category = 'medical_health'`) for verified medical/diagnostic supplies.
- **Dynamic UI States:** Follows §4.0 5-state contract.

---

## 4.4 Program `04` — Kismet Clean Energy & Resilience (`/programs/clean-energy-resilience`)

### [UI/LAYOUT NOTE]
- **Accent Pairings:** Highlights productive-use solar + climate resilience using `#D8A63B` Sovereign Gold accents on dark `#18244B` hero and `#1F6E66` Teal metrics on `#FFFFFF` strip.
- **Metric Strip:** `$50–$150` Cost/Household · `20,000` Off-Grid Households · `Pay-As-You-Go` Solar Partners · `Blended` Recoverable Financing.

### [FINAL COPY]
- **Hero Eyebrow (`#D8A63B` on `#18244B`):** `PROGRAM 04 · SDGS 07, 13, 02 · CLEAN POWER`
- **Hero Headline (`H1`):** `Kismet Clean Energy & Resilience`
- **Hero Lead:** `Unsteady NEPA light and expensive petrol generators drain families, shops, and farms every single day. Clean Energy & Resilience works with trusted pay-as-you-go solar providers to bring steady, affordable solar power to 20,000 off-grid homes, smallholder farms, and small shops.`
- **Primary CTA (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`):** `Fund Clean Energy` *(routes to `/donate?currency={selected}&program=clean-energy-resilience`)*
- **Secondary CTA:** `Partner as a Solar or Climate Operator` *(routes to `/#get-involved`)*
- **Unit Economics & Pilot Target Strip (4 Columns):**
  1. **Estimated Support Cost:** `$50–$150 / home` *(Lowers upfront solar deposits + backs local solar suppliers)*
  2. **Year 1 Pilot Goal:** `20,000 Homes` *(Off-grid homes, smallholder farms & small shops)*
  3. **How It Works:** `Pay-As-You-Go Solar` *(Trusted local solar companies with real repair teams)*
  4. **Funding Style:** `Grants + Reused Loans` *(Repaid supplier support helps electrify the next town)*
- **The Problem & How We Solve It Locally:**
  - *Headline:* `Turning steady sunlight into lower bills, longer work hours, and saved harvests.`
  - *Body:* `In many rural and outer-city communities, families and shopkeepers spend a huge slice of their daily earnings on petrol, kerosene, or spoiled farm produce because there is no cold storage. Kismet combines small deposit subsidies for low-income families with low-cost working loans for local pay-as-you-go solar companies. Beyond home lighting, we focus on power that earns money—solar water pumps for farms, grain mills, cold rooms for market traders, and steady power for neighborhood clinics.`
- **How the Money Flows (Kismet Capital + Joint Partnerships):**
  - `Step 1 — Pick Trusted Solar Partners:` Check local solar companies that have trained technicians and fair customer rules.
  - `Step 2 — Lower Upfront Costs:` Help low-income families and women farmers afford the first solar deposit while helping suppliers stock quality panels.
  - `Step 3 — Repay & Expand:` As customers pay affordable installments, returned supplier funds cycle back to bring solar to the next community.
- **How We Check Results:**
  - **What We Deliver:** Homes, farms, and shops connected to solar; productive farm/market solar tools installed; local solar technicians trained.
  - **What Changes for Families:** Extra study and shop hours each day, money saved on petrol/kerosene, less spoiled harvest, and lower carbon smoke.
  - **Long-Term Impact:** Stronger rural incomes, cleaner air, and local solar businesses that keep growing on their own.
- **Documentary Caption Format:** `Rural West Africa · Local Solar Partner · Local technicians setting up rooftop solar panels and solar cold storage for farmers`
- **Pilot Rollout Status Copy:** `Planned Year 1 Pillar: Local pay-as-you-go solar companies and clean-energy partners can register their interest now.`

### [BACKEND / CMS FIELDS]
- **Supabase Integration:** Links to `partner_inquiries` (`pillar_slug = 'clean-energy-resilience'`) for solar/mini-grid operators and `inkind_contributions` (`asset_category = 'solar_clean_energy'`) for verified clean-energy equipment partners.
- **Dynamic UI States:** Follows §4.0 5-state contract.

---

## 4.5 Program `05` — Kismet Food & Nutrition (`/programs/food-nutrition`)

### [UI/LAYOUT NOTE]
- **Accent Pairings:** Warm Stone Parchment (`#F6F2EA`) + Deep Savanna Teal (`#1F6E66`) freshness indicators on `#FFFFFF` cards; unretouched natural-light documentary scenes of local farmers, school kitchens, and community food hubs.
- **Metric Strip:** `Local-Farm Sourced` · `School & Maternal Nutrition` · `Neighborhood Food Banks` · `Direct Supplier Controls`.

### [FINAL COPY]
- **Hero Eyebrow (`#D8A63B` on `#18244B`):** `PROGRAM 05 · SDGS 02, 03 · FOOD SECURITY`
- **Hero Headline (`H1`):** `Kismet Food & Nutrition`
- **Hero Lead:** `No child can focus in class and no adult can build a business on an empty stomach. Food & Nutrition partners with local smallholder farmers, community food banks, and schools to put fresh, nourishing meals on family tables while giving local farmers reliable income.`
- **Primary CTA (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`):** `Fund Food & Nutrition` *(routes to `/donate?currency={selected}&program=food-nutrition`)*
- **Secondary CTA:** `Partner as a Food Bank, Farm Co-op, or School` *(routes to `/apply#partners`)*
- **Unit Economics & Delivery Strip (4 Columns):**
  1. **Where Food Comes From:** `Local Farmers First` *(Bought from Nigerian & regional smallholder cooperatives)*
  2. **Who It Supports:** `Children & Families` *(School meals, nursing mothers & households facing food spikes)*
  3. **Delivery Channel:** `Vetted Local Hubs` *(Community food banks, primary schools & health clinics)*
  4. **How Quality Is Checked:** `Direct & Open` *(Direct payments to farm suppliers + weight & nutrition logs)*
- **The Problem & How We Solve It Locally:**
  - *Headline:* `Fighting hunger while strengthening local farms at the same time.`
  - *Body:* `Rising food prices hit working families hardest—forcing parents to skip meals or pull children out of school. Importing food aid from abroad hurts local farmers. Kismet solves both sides together: we buy fresh grains, produce, and fortified staples directly from vetted local farm cooperatives and deliver them through trusted neighborhood food banks, primary schools, and maternal health clinics. Families eat nutritious meals with dignity, and local farmers gain steady, fair buyers.`
- **How the Money Flows:**
  - `Step 1 — Local Farm Sourcing:` Contract directly with local farmer cooperatives and food processors at fair market prices.
  - `Step 2 — Dignified Distribution:` Deliver balanced food packs, daily school meals, and maternal nutrition kits through vetted neighborhood partners.
  - `Step 3 — Open Accounting:` Track total meals served, families reached, and income paid to local farmers—published openly in our yearly reports.
- **How We Check Results:**
  - **What We Deliver:** Nutritious meals served, family food packs shared, and metric tons bought from local smallholder farmers.
  - **What Changes for Families:** Fewer skipped meals, stronger school attendance, and healthier child-growth indicators.
  - **Long-Term Impact:** Steadier income for local farm cooperatives and stronger community food-security networks.
- **Documentary Caption Format:** `Lagos & Ogun, Nigeria · Local Food Bank & Farm Partner · Fresh locally harvested produce sorted cleanly for neighborhood families and school kitchens`
- **Pilot Rollout Status Copy:** `Partner Onboarding Open: Local food banks, smallholder farm cooperatives, nutrition NGOs, and corporate food sponsors can register to co-design our first Food & Nutrition outreach now.`

### [BACKEND / CMS FIELDS]
- **Supabase Integration:** Links to `partner_inquiries` (`pillar_slug = 'food-nutrition'`), `inkind_contributions` (`asset_category = 'food_nutrition_supplies'`), and `donation_pledges` (`designation = 'food-nutrition'`).
- **Dynamic UI States:** Follows §4.0 5-state contract.

---

## 4.6 Program `06` — Kismet Charity Giveaways (Partnerships) (`/programs/charity-giveaways`)

### [UI/LAYOUT NOTE]
- **Accent Pairings:** Deep Midnight Indigo (`#18244B`) + Sovereign Gold (`#D8A63B`) partnership badge on hero; Crisp Ivory White (`#FFFFFF`) **Dignity & Transparency Charter Card** highlighting zero exploitative filming, open item-by-item tracking, and co-branded corporate/diaspora outreach sponsorships.
- **Layout:** Adds a dedicated **Co-Sponsor a Community Giveaway** quick strip linking brands, diaspora associations, and community groups straight to `/apply#partners` and `/donate#in-kind-volunteer`.

### [FINAL COPY]
- **Hero Eyebrow (`#D8A63B` on `#18244B`):** `PROGRAM 06 · SDGS 01, 10, 17 · PARTNER OUTREACHES`
- **Hero Headline (`H1`):** `Kismet Charity Giveaways (Partnerships)`
- **Hero Lead:** `Sometimes a family or student needs immediate, practical help right now—not next year. Through trusted partnerships with generous brands, companies, diaspora groups, and local community leaders, we run dignified, well-organized giveaways of essential household items, school kits, and seasonal relief boxes.`
- **Primary CTA (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`):** `Sponsor a Partner Giveaway` *(routes to `/donate?currency={selected}&program=charity-giveaways`)*
- **Secondary CTA:** `Partner as a Brand, Sponsor, or Community Host` *(routes to `/apply#partners`)*
- **How Partner Giveaways Work (4 Columns):**
  1. **What We Share:** `Practical Essentials` *(School bags & books, household kits, festive food boxes, work tools)*
  2. **Who Powers Them:** `Shared Partnerships` *(Companies, consumer brands, diaspora clubs & local NGOs)*
  3. **Our Dignity Rule:** `Respect Always` *(Calm, organized pickup—zero humiliating crowds or pity cameras)*
  4. **Open Proof:** `Every Item Counted` *(Verified item logs and partner reports posted publicly)*
- **Why Partnership Giveaways Matter—Done the Right Way:**
  - *Headline:* `Immediate relief, delivered with respect and real accountability.`
  - *Body:* `While our long-term programs build jobs, fair loans, clinics, and solar power, urgent everyday needs still happen—back-to-school costs, festive seasons, or sudden neighborhood emergencies. Too often, public giveaways turn chaotic or treat people like props for social-media cameras. Kismet does charity giveaways differently: we partner with brands, corporate sponsors, and respected neighborhood hosts to plan calm, voucher-based or pre-registered distributions—so items reach the exact families who need them most, with full dignity and transparent item counts.`
- **Three Ways Partners Can Co-Host a Giveaway:**
  - `1. Co-Fund a Seasonal Outreach:` Companies or diaspora groups sponsor a Back-to-School Kit Drive, Festive Family Food Box Outreach, or Youth Starter-Tool Giveaway.
  - `2. Contribute Quality Goods In-Kind:` Brands donate brand-new, high-need supplies (notebooks, solar lanterns, hygiene kits, workwear, non-perishable foods) distributed cleanly through Kismet's local network.
  - `3. Host Safely in Your Community:` Verified local NGOs, religious centers, and town unions co-organize fair registration and orderly distribution.
- **How We Check Results:**
  - **What We Deliver:** Exact number of kits/items distributed, partner brands involved, and neighborhoods reached.
  - **What Changes Immediately:** Immediate household relief on back-to-school, food, or basic living costs—with direct pathways into Skills to Work or Capital Access for families wanting longer-term support.
  - **Governance Standard:** Zero application fees, published partner item tallies, and strict informed-consent rules for any documentary photography.
- **Documentary Caption Format:** `Lagos, Nigeria · Corporate & Community Outreach Partner · Volunteers neatly preparing school supply packs and family food boxes prior to neighborhood distribution`
- **Pilot Rollout Status Copy:** `Partnership Calendar Open: Brands, corporate CSR teams, diaspora groups, and verified community hosts can pitch or co-sponsor an upcoming Kismet Charity Giveaway today.`

### [BACKEND / CMS FIELDS]
- **Supabase Integration:** Links to `partner_inquiries` (`pillar_slug = 'charity-giveaways'`), `inkind_contributions`, `donation_pledges` (`designation = 'charity-giveaways'`), and `crowdfunding_campaigns` (for co-sponsored seasonal outreaches).
- **Dynamic UI States:** Follows §4.0 5-state contract.

---

## 4.7 Cross-Cutting Support Arms (`/programs/kismet-lab` & `/programs/open-window`)

> **Governance Guardrail:** Together, **Kismet Lab** and **Open Window** are strictly capped at **`<= 15%` of annual program spend** so Kismet fulfills its all-SDG ambition honestly without ever diluting its four core flagship pillars.

### [UI/LAYOUT NOTE]
- Both enabler pages reuse the §4.0 hero and editorial grid, replacing the 4-pillar unit-cost strip with a **Governance & Spend-Cap Strip (`<= 15% Combined Ceiling` · `IATI Open Publishing` · `Independent Evaluation`)** on `#FFFFFF` with `#18244B` border accent.

### [FINAL COPY]

#### A. Kismet Lab (`/programs/kismet-lab`) — Honest Research & Open Data
- **Hero Eyebrow (`#D8A63B` on `#18244B`):** `SUPPORT ARM 01 · SDGS 09, 16, 17 · WITHIN 15% COMBINED CAP`
- **Hero Headline (`H1`):** `Kismet Lab`
- **Hero Lead:** `Good intentions need real proof. Kismet Lab checks whether our projects actually change lives—working with independent universities, tracking our Community Opportunity Score, and publishing what worked and what failed.`
- **Core Functions (3 Editorial Cards on `#FFFFFF`):**
  1. **Community Opportunity Score:** `A clear 0–100 scorecard tracking income, skills, healthcare, and power before and after every project.`
  2. **Independent University Checks:** `Outside researchers—never our own staff alone—check flagship projects so our results stay honest.`
  3. **Open Public Data (IATI):** `We publish grant records in international open-data formats alongside plain-English reports so anyone can check our numbers.`
- **CTA (`#18244B` + `#FFFFFF`):** `Read Our Research & Reports` *(routes to `/knowledge`)*

#### B. Open Window (`/programs/open-window`) — Flexible Community Grants
- **Hero Eyebrow (`#D8A63B` on `#18244B`):** `SUPPORT ARM 02 · ALL-SDG GRANTS · WITHIN 15% COMBINED CAP`
- **Hero Headline (`H1`):** `Open Window`
- **Hero Lead:** `All 17 UN Sustainable Development Goals matter, even though our four main programs do the heavy lifting. Open Window sets aside competitive grants for urgent community-led ideas outside our four pillars—while staying strictly inside our 15% combined limit so we never lose focus.`
- **Core Eligibility Rules:**
  1. **Led by Local Groups:** Open to registered local organizations, cooperatives, and community teams doing real work on the ground.
  2. **Clear Plan & Open Reporting:** Every grant sets clear goals, a plain budget, and honest public results.
  3. **Never Distracts From Core Work:** Kismet Lab and Open Window together never exceed `15%` of our yearly program budget.
- **Pre-Launch Call Status Copy:** `First Open Window application dates will be shared after our inaugural anchor pilot launches. Local groups can sign up for alerts today.`
- **CTA (`#18244B` + `#FFFFFF`):** `Get Open Window Alerts` *(routes to `/#get-involved`)*

### [BACKEND / CMS FIELDS]
```ts
export interface EnablerSpendGuardrail {
  fiscalYear: number;
  combinedEnablerCapPct: 15;       // Hard ceiling enforced in Admin & Audit checks
  kismetLabAllocatedPct: number | null;
  openWindowAllocatedPct: number | null;
  openWindowCallStatus: 'pre_launch_alerts' | 'call_open' | 'under_review' | 'awarded';
}
```
- **Validation Guard:** Admin CMS rejects any budget configuration where `(kismetLabAllocatedPct ?? 0) + (openWindowAllocatedPct ?? 0) > 15`.
- **Dynamic UI States:** Follows §4.0 5-state contract (`Empty` shows clean founding alert state; `Loading` keeps static copy visible; `Validation` enforces `<= 15%` cap; `Success` renders live open-call window when active; `Error` degrades to static verified charter text).
