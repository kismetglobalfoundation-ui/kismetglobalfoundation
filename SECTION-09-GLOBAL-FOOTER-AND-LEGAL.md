# Section 9: Global Footer & NDPA Legal Microcopy

> **Document Scope:** Section 9 of 9 — 4-Column Institutional Global Footer, Lagos Headquarters & Entity Transparency Bar, Plain-English **NDPA (Nigeria Data Protection Act 2023)** Privacy Policy Summary, **Donor Acceptance Policy** Summary, and **Brand-Matched NDPA Cookie Consent Banner**.  
> **Canonical Routes:** Global `<footer>` across all pages · `/legal/ndpa-privacy` · `/legal/terms` · `/governance/donor-acceptance-policy`  
> **Design System:** `BRAND-GUIDE.md` v2.0 (`#18244B` Deep Midnight Indigo footer surface, `#F6F2EA` / `#FFFFFF` text, `#D8A63B` Sovereign Gold accents, Concept 08 Dark Wordmark `kismet-global-foundation-logo-dark.svg`, Zero Circular B2 Seals, Zero Placeholders & Plain Everyday English).

---

## Block 9.1 — Four-Column Global Footer (`<footer role="contentinfo">`)

### [UI/LAYOUT NOTE]
- **Surface & Grid (`#18244B` Deep Midnight Indigo, `padding: 72px clamp(24px, 7vw, 112px) 36px`):**
  - Top `2px solid #D8A63B` Sovereign Gold hairline accent divider separating the footer from page content.
  - **Upper Footer Grid:** 5-track desktop layout (`1.4fr repeat(4, 1fr)`, `gap: 40px`; stacks cleanly to 2-column tablet / 1-column mobile):
    - **Brand Identity Column (Left):** **Concept 08 Dark Wordmark** (`public/brand/kismet-global-foundation-logo-dark.svg`, `200px` width, `>= 160px` floor), tagline `"Fortune, made fair."` (`#D8A63B`), plain Lagos HQ & contact summary, and `@kismetglobalfdn` social icon row (`>= 44×44px` tap targets).
    - **4 Navigation Columns:** `Our Work` · `About & Trust` · `Join Us` · `Legal & Help`.
  - **Lower Governance & Registration Bar (`border-top: 1px solid rgba(246, 242, 234, 0.16)`, `padding-top: 24px`):**
    - Displays honest pre-launch CAC & international entity structuring note (automatically upgrading to the verified CAC Incorporated Trustees number once `cacRegistrationNo !== null` in Admin—zero brackets!), copyright line, and `"Cookie Settings"` trigger button.
- **Zero Fixed-UI Collisions:** Any floating `Ask Kismet` or sticky `Donate` pill auto-hides or docks cleanly via `IntersectionObserver` when `<footer>` enters the viewport so no footer link or legal notice is ever covered.

### [FINAL COPY]

#### Brand Column (Left)
- **Wordmark (`Concept 08 Dark`):** `Kismet Global Foundation`
- **Tagline (`#D8A63B`):** `Fortune, made fair.`
- **Short Descriptor:** `Based in Lagos, Nigeria, and led by the Global South. We pool global generosity into local skills, fair small-business loans, healthcare, clean solar power, food & nutrition, and partner-led community giveaways.`
- **Direct Lagos Contact:**
  - `Lagos, Nigeria (Global Hub)`
  - `Email: obinnaezeala.c@gmail.com` *(switches automatically to our verified `kismetglobalfoundation.org` email once domain setup finishes)*
  - `WhatsApp: +234 813 753 8723`
  - `Social Handle: @kismetglobalfdn`

#### Four Footer Link Columns
| Column 1: `Our Work` | Column 2: `About & Trust` | Column 3: `Join Us` | Column 4: `Resources & Legal` |
| :--- | :--- | :--- | :--- |
| `Skills to Work` (`/programs/skills-to-work`) | `Our Story & Lagos Hub` (`/about#story`) | `Donate or Pledge` (`/donate`) | `Stories & Research` (`/knowledge`) |
| `Capital Access` (`/programs/capital-access`) | `Vision & 7 Values` (`/about#values`) | `Partner With Us` (`/apply#partners`) | `Free & Supported Ebooks` (`/ebooks`) |
| `Healthy Communities` (`/programs/healthy-communities`) | `Majority Global South Board` (`/about#board`) | `Applicant Alert List` (`/apply#applicants`) | `Videos & Workshops` (`/seminars`) |
| `Clean Energy & Resilience` (`/programs/clean-energy-resilience`) | `Open Records & Audits` (`/about#compliance-vault`) | `Volunteer or Give Tools` (`/apply#volunteers`) | `FAQ & Help Centre` (`/faq`) |
| `Food & Nutrition` (`/programs/food-nutrition`) | `Report a Concern (Private)` (`/about#whistleblower`) | `Join Launch Event` (`/#launch-event`) | `NDPA Privacy & Terms` (`/legal/ndpa-privacy`) |
| `Charity Giveaways (Partnerships)` (`/programs/charity-giveaways`) | `Kismet Lab & Open Window` (`/programs/kismet-lab`) | `Sponsor a Giveaway` (`/donate?program=charity-giveaways`) | `Cookie Settings` |

#### Bottom Legal & Entity Bar
- **Clean Public Footer Entity Line (Zero Jargon, Zero "Under Construction" Tone):**
  > `Kismet Global Foundation is headquartered in Lagos, Nigeria, working with local partners across Africa and the Global South. Review our governance, policies, and public records in our Open Records Vault.` *(links `"Open Records Vault"` to `/about#compliance-vault`; once `cacRegistrationNo` is set in Admin, the verified registration number renders cleanly beside this line)*
- **Zero-Fee Reminder:** `Kismet never charges application fees.`
- **Copyright & Utility Links:** `© 2026 Kismet Global Foundation. All rights reserved.` · `NDPA Privacy Policy` (`/legal/ndpa-privacy`) · `Terms of Use` (`/legal/terms`) · `Cookie Settings` *(opens preferences drawer)*

---

## Block 9.2 — Plain-English NDPA Privacy Policy & Donor Acceptance Summaries

### [FINAL COPY]

#### A. Plain-English NDPA (Nigeria Data Protection Act 2023) Privacy Summary (`/legal/ndpa-privacy`)
- **Eyebrow (`#9A6C13` on `#FFFFFF`):** `YOUR DATA RIGHTS · NDPA 2023`
- **Headline (`H1`):** `How We Protect Your Personal Information`
- **Plain-English Summary (5 Clear Promises):**
  1. **We Only Ask for What We Truly Need:** `When you sign up for updates, join an applicant alert list, or pledge a donation, we only collect the basic details needed to reply to you or send your receipt.`
  2. **We Never Sell or Trade Your Data:** `Kismet Global Foundation will never sell, rent, or hand your email, phone number, or personal details to marketers or third-party data brokers.`
  3. **Your Consent Always Comes First:** `Every form asks clearly for your permission under the Nigeria Data Protection Act (NDPA 2023), and we keep optional analytics cookies turned off unless you click Accept.`
  4. **Anonymous Reports Stay 100% Private:** `If you use our Report a Concern page in Anonymous Mode, we do not record your IP address, browser details, or cookies.`
  5. **You Stay in Control:** `At any time, you can ask to see what details we hold about you, fix a mistake, unsubscribe with one click, or ask us to delete your data by emailing obinnaezeala.c@gmail.com.`

#### B. Donor Acceptance & Ethics Summary (`/governance/donor-acceptance-policy`)
- **Headline:** `Our Rules for Accepting Donations`
- **Plain-English Summary:** `Kismet welcomes support from generous individuals, diaspora groups, companies, foundations, and governments who share our commitment to fairness. To protect our independence and communities: (1) we check major funding sources against anti-money laundering and ethical standards, (2) no single donor can control more than 20% of Board voting power or dictate who receives aid unfairly, and (3) our Board keeps full authority to turn down or return any gift that conflicts with our values.`

---

## Block 9.3 — Brand-Matched NDPA Cookie Consent Banner

### [UI/LAYOUT NOTE]
- **Anti-Frankenstein Styling Rule:** Never drop in a neon green/blue third-party cookie widget. Style the banner strictly in **Brand Guidelines v2.0** tokens (`#FFFFFF` card with `2px solid #18244B` border and subtle `0 12px 32px rgba(24, 36, 75, 0.14)` shadow, docked bottom-left on desktop `max-width: 460px`, full-width bottom sheet on mobile, `z-index: 50`).
- **Button Hierarchy (Equal Choice — NDPA Compliant):**
  - `Accept Optional Analytics`: `#18244B` fill, `#FFFFFF` text (`min-height: 44px`).
  - `Essential Only`: `#FFFFFF` fill, `#18244B` text, `1px solid #18244B` border (`min-height: 44px`).
  - `Manage Choices`: `#46516F` underlined link opening the 2-toggle drawer (`Essential Cookies — Always On` vs. `Privacy-Friendly Analytics — Off by Default`).
- **Hard Privacy Rule:** Do **NOT** load GA4, Plausible, or any non-essential script until the visitor explicitly clicks `Accept Optional Analytics`. Never trigger any cookie banner telemetry on `/about#whistleblower`.

### [FINAL COPY]
- **Banner Title (`Manrope 700`, `#18244B`):** `Your Privacy Choices (NDPA 2023)`
- **Banner Body (`Source Sans 3 400`, `#46516F`):**
  > `We use basic essential cookies so this website works safely (like remembering your chosen currency). With your permission, we also use simple, privacy-friendly visitor stats to improve our pages. We never track you across other websites.`
- **Buttons:** `Accept Analytics` · `Essential Only` · `Cookie Settings`
- **Preferences Drawer Toggles:**
  - **Essential Cookies (`Always On — Required`):** `Keeps forms safe from spam and remembers your selected currency (NGN, USD, GBP, or EUR).`
  - **Simple Site Analytics (`Optional — Off by Default`):** `Helps us see which pages are most helpful so we can make the site easier to use. No personal ad tracking.`
  - **Save Button:** `Save My Choices`

### [BACKEND / CMS FIELDS]
```ts
export interface FooterLegalConfig {
  cacRegistrationNo: string | null;       // null -> renders clean Lagos HQ + Open Records Vault link; populated -> appends verified registration number
  globalAnchorEntityNote: string | null;
  officialDomainEmail: string | null;     // null -> falls back to obinnaezeala.c@gmail.com
  whatsappNumberE164: '+2348137538723';
  socialHandle: '@kismetglobalfdn';
  socialUrls: Partial<Record<'linkedin' | 'x' | 'instagram' | 'youtube' | 'tiktok' | 'facebook', string>>;
  ndpaPolicyVersion: string;              // e.g. 'NDPA_2023_V1'
}

export interface CookieConsentPreference {
  essential: true;
  analytics: boolean;
  consentVersion: string;
  updatedAtIso: string;
}
```
- **Dynamic UI States (Footer & Cookie Consent):**
  1. **Empty:** First-time visitor sees the calm NDPA Cookie Banner (`analytics: false` by default); footer renders static verified links and active founding email if CMS config is empty.
  2. **Loading:** Zero layout shift—footer renders statically on first byte; cookie banner appears cleanly after hydration without pushing page content.
  3. **Validation:** Cookie parser rejects malformed `kgf_cookie_consent` storage values and resets safely to `{ essential: true, analytics: false }`.
  4. **Success:** Clicking `Essential Only` or `Accept Analytics` stores the preference cleanly, hides the banner, announces `"Privacy preferences saved."` to screen readers (`aria-live="polite"`), and loads optional analytics *only* when `analytics === true`.
  5. **Error:** If browser storage is blocked, banner dismisses cleanly for the current session with `analytics: false` (privacy-safe default) and never re-blocks page reading.

---

## Complete Website Blueprint Status — All 9 Sections Finished
All **9 sections (`SECTION-01` through `SECTION-09`)** plus **`00-ALIGNMENT-AND-RECONCILIATION.md`** are now complete in `c:\Users\USER\Documents\KGF WEBSITE PROJECT`—written in super simple, clear, respectful everyday English accessible to the average Nigerian reader, strictly aligned to **Brand Guidelines v2.0**, with **zero bracketed placeholders**, **zero fabricated specifics**, and **zero savior language**.
