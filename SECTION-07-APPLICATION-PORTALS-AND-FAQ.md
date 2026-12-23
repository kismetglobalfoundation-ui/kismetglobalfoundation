# Section 7: Application Portals & AEO-Ready FAQ / Help Centre (`/apply` & `/faq`)

> **Document Scope:** Section 7 of 9 — All **4 Multi-Audience Onboarding & Application Portals** (with full plain-English form copy, validation, and confirmations) plus the **AEO/GEO-Ready FAQ & Help Centre** written in super simple, everyday Nigerian-accessible English.  
> **Canonical Routes:** `/apply` (`#donors`, `#partners`, `#applicants`, `#volunteers`) · `/faq`  
> **Design System:** `BRAND-GUIDE.md` v2.0 (`#F6F2EA`, `#FFFFFF`, `#18244B`, `#46516F`, `#D8A63B`, `#9A6C13`, `#C85A17` exclusive Donor/Partner CTA at `>= 18.67px` `Manrope 700+` with `#FFFFFF` text, `#1F6E66`, `#DDD6C7`; 2-Mark Logo System; Zero Placeholders & Zero Savior Language).

---

## Block 7.1 — Four-Portal Application & Onboarding Hub (`/apply`)

### [UI/LAYOUT NOTE]
- **Hero Band (`#18244B` Deep Midnight Indigo):** Compact editorial header (`padding: 72px 24px 56px`), Concept 08 Dark context, `Cormorant Garamond 700` H1 (`#F6F2EA`), and a prominent `#D8A63B`-bordered **Zero-Fee Safety Notice** so every visitor immediately knows Kismet never charges to apply.
- **4-Tab Portal Switcher (`#FFFFFF` sticky bar, `1px solid #DDD6C7`):** Accessible `role="tablist"` with `>= 44px` tall tabs switching cleanly between:
  1. `Major Donors & Sponsors`
  2. `Local Partners, NGOs & Lenders`
  3. `Youth, Small Business & Community Applicants`
  4. `Volunteers & Equipment Donors`
- **Form Layout (`#F6F2EA` ground -> `#FFFFFF` centered card, `max-width: 780px`, `padding: 40px`):**
  - Generous single-column inputs (`min-height: 48px`, `1px solid #DDD6C7`, `2px solid #18244B` focus ring), plain-English field labels in `Manrope 700`, clear examples in placeholders, hidden honeypot anti-spam field, and mandatory NDPA 2023 consent checkbox.
  - Only Portal 1 (`Major Donors & Sponsors`) uses `#C85A17` (`19px` `Manrope 700`, `#FFFFFF`) on the primary submit button; Portals 2, 3, and 4 use `#18244B` (`#FFFFFF` text).

### [FINAL COPY]

#### Page Header & Zero-Fee Safety Banner
- **Eyebrow (`#D8A63B` on `#18244B`):** `APPLY OR WORK WITH US`
- **Headline (`H1`):** `Tell us how you want to join Kismet.`
- **Lead Copy:** `Pick the option that fits you best below. Every form takes under 3 minutes, uses simple questions, and goes straight to our Lagos team.`
- **Zero-Fee Safety Banner (Pinned above every form):**
  > **Safety Reminder:** `Kismet Global Foundation NEVER charges money to apply for training, loans, or grants. If anyone asks you for a registration fee or bank OTP using our name, do not pay—report them immediately on our Report a Concern page.` *(links to `/about#whistleblower`)*

---

#### Portal 1 — Major Donors, Companies & Sponsors (`/apply#donors`)
- **Card Title:** `Sponsor a Program or Co-Fund With Us`
- **Intro:** `For philanthropists, companies, diaspora groups, family offices, and governments interested in backing our four programs or long-term reserve.`
- **Fields & Plain Helper Copy:**
  1. `Your Full Name *` — Placeholder: `e.g., Chinedu Okafor`
  2. `Company, Family Office, or Group Name *` — Placeholder: `e.g., Lagos Diaspora Network`
  3. `Email Address *` — Placeholder: `you@company.com`
  4. `Phone or WhatsApp Number (Optional)` — Placeholder: `+234 800 000 0000`
  5. `How Would You Like to Give? *` — Options: `Core Endowment (Long-Term Reserve)` | `Opportunity Fund (Where Needed Most)` | `Joint Partnership Program` | `Capital Access (Reused Small-Business Guarantees)` | `Food & Nutrition` | `Co-Sponsor a Charity Giveaway` | `Not Sure Yet — Let's Talk`
  6. `Estimated Giving Range` — Options: `Under $10,000 (or Naira equivalent)` | `$10,000 – $100,000` | `$100,000 – $1,000,000` | `$1M+ Founding Commitment`
  7. `Short Note (Optional)` — Placeholder: `Tell us which program or region matters most to you.`
  8. `Privacy Consent *` — `I agree that Kismet Global Foundation can save my details under Nigeria's Data Protection Act (NDPA 2023) to reply to my inquiry.`
- **Submit Button (`#C85A17` + `#FFFFFF`, `19px` `Manrope 700`):** `Send Donor Inquiry`
- **Success Message:** `Thank you, {name}! We received your donor inquiry (Ref: {refId}) and emailed a copy to {email}. Our Lagos team will reply within 2 working days.`

---

#### Portal 2 — Local Partners, NGOs, Schools & Lenders (`/apply#partners`)
- **Card Title:** `Partner With Kismet to Deliver Programs`
- **Intro:** `For registered local NGOs, trade schools, microfinance banks, cooperatives, clinics, and solar companies with real community roots.`
- **Fields & Plain Helper Copy:**
  1. `Contact Person Name *` — Placeholder: `e.g., Amina Bello`
  2. `Organization Name *` — Placeholder: `Official name of your NGO, school, or lender`
  3. `Work Email *` — Placeholder: `contact@yourorg.org`
  4. `Phone or WhatsApp Number *` — Placeholder: `+234...`
  5. `Which Program Fits Your Work Best? *` — Options: `Skills to Work (Job Training)` | `Capital Access (Small Business Lending)` | `Healthy Communities (Clinics & Clean Water)` | `Clean Energy & Resilience (Pay-As-You-Go Solar)` | `Food & Nutrition (Food Banks, Farms & School Meals)` | `Charity Giveaways (Brand / Community Outreach Partner)` | `Open Window (Other Local Idea)`
  6. `Cities or States Where You Work *` — Placeholder: `e.g., Lagos & Ogun States`
  7. `Official Registration Number (CAC or Local Registry — Optional for Early Inquiry)` — Placeholder: `e.g., CAC/IT/... (Leave blank if outside Nigeria)`
  8. `Tell Us About Your Track Record *` — Placeholder: `In 3–5 simple sentences, tell us who you serve, how long you have worked there, and what results you have achieved.` *(max 800 chars)*
  9. `Privacy Consent *` — `I agree that Kismet can review and store our organization's details under NDPA 2023 for partner screening.`
- **Submit Button (`#18244B` + `#FFFFFF`):** `Submit Partner Interest`
- **Success Message:** `Thank you! Your partner profile is saved (Ref: {refId}). When our first pilot partner call opens in your focus area, our team will contact you directly.`

---

#### Portal 3 — Program Applicants (Youth, Business Owners & Communities) (`/apply#applicants`)
- **Card Title:** `Join the Early Applicant Alert List`
- **Pre-Launch Honesty Box (`#F6F2EA` surface, `1px solid #DDD6C7`):**
  > `How Applications Work: Right now, Kismet is signing our first local training schools and lending partners. Sign up below and we will alert you first—by email or WhatsApp—the moment free applications open in your area.`
- **Fields & Plain Helper Copy:**
  1. `Your Full Name *` — Placeholder: `e.g., Tunde Adeyemi`
  2. `How Should We Reach You? *` — Radio: `Email` | `WhatsApp` | `Both`
  3. `Email Address` / `WhatsApp Number` *(conditionally required based on choice)*
  4. `Where Do You Live? (City & State / Country) *` — Placeholder: `e.g., Ikeja, Lagos, Nigeria`
  5. `Who Are You Applying As? *` — Options: `Young Person Looking for Job Skills (Age 16–30)` | `Woman-Led or Small Business Owner Needing Fair Credit` | `Community Leader (Clinic, Clean Water, Solar, Food Bank, or Outreach Need)`
  6. `Program You Are Most Interested In *` — Options: `Skills to Work` | `Capital Access` | `Healthy Communities` | `Clean Energy & Resilience` | `Food & Nutrition` | `Charity Giveaways (Community Outreach)`
  7. `Privacy Consent *` — `I agree that Kismet can notify me when free program applications open, under NDPA 2023. I can opt out anytime.`
- **Submit Button (`#18244B` + `#FFFFFF`):** `Notify Me When Applications Open`
- **Success Message:** `You are on the list, {name}! Your alert ID is {refId}. Remember: applying through Kismet and our local partners is always 100% free.`

---

#### Portal 4 — Skilled Volunteers & Equipment Donors (`/apply#volunteers`)
- **Card Title:** `Volunteer Your Skills or Donate Working Equipment`
- **Mode Switch:** `Volunteer Your Skills` | `Donate Equipment or Tech`
- **Copy & Fields:** Mirrors Section 5 Block 5.4 (`volunteer_inquiries` & `inkind_contributions`) cleanly on `/apply#volunteers`, keeping a single shared Supabase intake API.

### [BACKEND / CMS FIELDS]
- **Server-Mediated API Routes (`SUPABASE_SERVICE_ROLE_KEY`, RLS blocking all public `SELECT`):**
  - `POST /api/intake/donor` → `institutional_donor_inquiries`
  - `POST /api/intake/partner` → `partner_inquiries`
  - `POST /api/intake/applicant` → `applicant_interest`
  - `POST /api/intake/volunteer` → `volunteer_inquiries`
  - `POST /api/intake/inkind` → `inkind_contributions`
- **Resend Confirmation (DB-First Partial-Failure Isolation):** Supabase commit triggers user `Success` even if Resend queues a background retry.
- **Dynamic UI States (All 4 Portals):**
  1. **Empty:** Clean unfilled form with Zero-Fee Safety Banner visible.
  2. **Loading:** Button disables (`aria-busy="true"`) and switches to `Sending...`.
  3. **Validation:** Plain-English inline messages (`"Please enter a valid email address"`, `"Please tick the privacy box before sending"`, `"Please share at least 2 sentences about your work"`).
  4. **Success:** Crisp `#1F6E66` confirmation panel with reference ID (`KGF-APP-...`), email confirmation note, and WhatsApp `+234 813 753 8723` link for general follow-up.
  5. **Error:** Keeps everything the user typed intact (`role="alert"`): `"Sorry, something went wrong while sending your form. Your answers are still here—please try again, or email obinnaezeala.c@gmail.com."`

---

## Block 7.2 — AEO-Ready FAQ & Help Centre (`/faq`)

### [UI/LAYOUT NOTE]
- **Structure:** Crisp `#FFFFFF` single-open accordion cards (`1px solid #DDD6C7`, `>= 48px` clickable trigger height, `aria-expanded` + `aria-controls`) grouped under 4 category tabs (`About Kismet`, `Applying & Programs`, `Giving & Trust`, `Partners & Safety`) + live keyword filter.
- **AEO / GEO Optimization:** Every question is written as a direct natural question a real person or AI search engine asks, followed immediately by a clear 1–2 sentence direct answer and embedded `application/ld+json` (`@type: "FAQPage"`).

### [FINAL COPY] — 12 Core Plain-English Q&As

#### Category 1: About Kismet
1. **Q: What is Kismet Global Foundation?**
   **A:** `Kismet Global Foundation is a Lagos-based, Global South-led foundation that brings generous people and organizations together to fund six practical areas: job skills, fair small-business loans, community healthcare, clean solar power, food & nutrition, and partner-led charity giveaways. "Kismet" means fortune—our goal is to make fortune fair.`
2. **Q: Where does Kismet work?**
   **A:** `Our headquarters is in Lagos, Nigeria, and we work with local partners across Nigeria, wider Africa, and other parts of the Global South. In our first year, we are starting focused pilots in Nigeria before expanding step by step.`
3. **Q: How is Kismet different from ordinary charities?**
   **A:** `Three big differences: first, most of our Board members come from Africa and the Global South; second, we reuse money through small-business loan guarantees so one dollar helps more than one person; and third, we share our financial audits and honest results openly—both what worked and what failed.`

#### Category 2: Applying & Programs
4. **Q: Do I have to pay any fee to apply for training, loans, or grants?**
   **A:** `No—never. Kismet Global Foundation and our local partners will NEVER ask you for an application fee, registration fee, or bank OTP. If anyone asks you for money in our name, it is a scam—please report it on our Report a Concern page.`
5. **Q: How can a young person apply for Skills to Work job training?**
   **A:** `We are currently vetting trusted local trade schools and workshops for our first Year 1 cohort (aiming for 3,000 youth aged 16–30, with at least half women). Sign up on our Early Applicant Alert List at /apply#applicants so we can message you as soon as free applications open.`
6. **Q: How can a small business owner get a loan through Capital Access?**
   **A:** `Kismet does not hand out cash loans directly from our website. Instead, we place a loan-guarantee safety fund behind 3 to 5 trusted local lenders so they can offer fairer loans to women-led and small businesses without harsh collateral walls. Join our alert list at /apply#applicants to hear when partner lenders open applications.`

#### Category 3: Giving, Currencies & Money Safety
7. **Q: Can I donate in Nigerian Naira (NGN) as well as USD, GBP, or EUR?**
   **A:** `Yes. Once our CAC registration and bank account checks are complete, you will be able to give in Naira via Paystack or Flutterwave (card, bank transfer, or USSD), or in USD, GBP, and EUR via international card or direct bank transfer. Right now, you can save an early pledge on our Donate page without being charged today.`
8. **Q: How do I know my donation will not be misused?**
   **A:** `We use strict money controls: dual-signature bank accounts, direct payments to verified suppliers and audited local partners, independent yearly financial audits posted on this site, and a private Report a Concern portal overseen by our independent Audit & Risk Committee.`
9. **Q: Why do the live impact numbers currently show zero?**
   **A:** `Because we only count real, verified money spent and real people reached—never guesses or early plans. You can switch the Results bar on the homepage to "Year 1 Pilot Goals" to see our starting plans alongside our verified numbers.`

#### Category 4: Partners, Volunteers & Safety
10. **Q: How can my NGO, school, clinic, or microfinance bank partner with Kismet?**
    **A:** `Go to /apply#partners and fill out the short 3-minute Partner Interest form. We look for registered local groups with real community trust, clean financial records, and clear plans to measure results.`
11. **Q: How can I download Kismet's ebooks if I am a student or local partner?**
    **A:** `Every guide in our Ebook Library (/ebooks) offers a voluntary Pay-What-You-Want donation option AND a 100% free Community Copy button for students, teachers, and local partners. Useful knowledge is never locked behind money.`
12. **Q: How do I report fraud, bribery, or unfair treatment safely?**
    **A:** `Use our private Report a Concern portal at /about#whistleblower. You can submit completely anonymously (zero IP address or browser info saved). Please do not send private misconduct reports on WhatsApp.`

### [BACKEND / CMS FIELDS]
```ts
export interface FaqItem {
  id: string;
  category: 'about' | 'applying' | 'giving' | 'partners_safety';
  question: string;
  answerPlainText: string; // Used both on page AND inside JSON-LD FAQPage schema + Gemini AI grounding
  relatedRoute: string | null;
  sortOrder: number;
}
```
- **Dynamic UI States:** `Empty` (search returns zero matches -> `"No matching answer found. Ask our Lagos team on WhatsApp (+234 813 753 8723) or email obinnaezeala.c@gmail.com."`); `Loading` (static SSR paints all 12 FAQs immediately for SEO/AEO crawlers); `Validation` (sanitizes search query `<= 80` chars); `Success` (instant accordion expand + matching count); `Error` (falls back to bundled static 12-item FAQ array).
