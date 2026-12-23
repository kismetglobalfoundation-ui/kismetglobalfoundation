# Section 1: Global Navigation Bar & Sticky Header

> **Document Scope:** Section 1 specification for `kismetglobalfoundation.org` (`SECTION-01-GLOBAL-NAVIGATION.md`).  
> **Brand Baseline:** `BRAND-GUIDE.md` v2.0 (2-Mark Identity System, 60/30/10 Palette, 4-Role Typography, Anti-Savior Lexicon).  
> **Technical Baseline:** `WEBSITE-SETUP.md` + `SPEC.md` §3.0 & §4 (Astro static-first shell, provider-agnostic `CMSAdapter` and `InternationalCardGateway`, Honest Pre-Launch Data Policy).

---

## [UI/LAYOUT NOTE]

### 1. Structural Architecture & Responsive Breakpoints
The Global Navigation Bar (`<header role="banner">`) provides persistent institutional orientation, currency routing for donation pledges, a bounded Phase 5 AI Guide trigger, and the primary **Donate** CTA across all desktop, tablet, and mobile viewports.

| Viewport Tier | Breakpoint | Header Height | Logo Lockup & Minimum Size | Navigation & Controls Layout |
| :--- | :--- | :--- | :--- | :--- |
| **Desktop Wide** | `>= 1280px` | `88px` initial / `76px` sticky | **Concept 08 Wordmark** (`public/brand/kismet-global-foundation-logo.svg`), `208px` width (`>= 160px` floor) | Left: Wordmark; Center: 6 inline route links (`24px`–`32px` gap); Right: Currency Selector (`NGN`/`USD`/`GBP`/`EUR`), bounded `AI Guide` trigger, primary `#C85A17` `Donate` CTA |
| **Desktop Compact / Tablet Landscape** | `1024px – 1279px` | `84px` initial / `74px` sticky | **Concept 08 Wordmark** (`kismet-global-foundation-logo.svg`), `176px` width (`>= 160px` floor) | Tighter horizontal link gap (`16px`–`20px`); compact `AI Guide` icon+label button; Currency Selector pill; primary `Donate` CTA |
| **Tablet Portrait** | `640px – 1023px` | `76px` initial / `68px` sticky | **Concept 08 Wordmark** (`kismet-global-foundation-logo.svg`), `168px` width (switches to **Clean Icon B1** `40px` if container `< 160px`) | Left: Logo; Right: Compact Currency Selector (`NGN`/`USD`/`GBP`/`EUR`), primary `Donate` CTA, and `44px × 44px` Menu Drawer trigger |
| **Mobile** | `<= 639px` | `68px` | **Clean Icon B1 `KGF` Monogram** (`public/brand/kismet-kgf-monogram.svg`), `40px` width (`>= 32px` floor; never add `"FOUNDATION"` text beneath) | Left: `KGF` Monogram; Right: Compact Currency badge/selector, primary `Donate` CTA (or inside drawer if viewport `< 380px` to preserve `>= 18.67px` button legibility without wrapping), and `44px × 44px` Menu Drawer trigger |

### 2. Responsive Logo Switching & Clear Space Rules
- **Two-Mark System Only:** Use **Concept 08** (`kismet-global-foundation-logo.svg` / `-dark.svg`) and **Clean Icon B1** (`kismet-kgf-monogram.svg` / `-dark.svg`), with `public/brand/kismet-symbol.svg` as browser favicon (`16px+`). Never introduce circular seals, globes, helping hands, hearts, or gradients.
- **Width Threshold Rule:** Render Concept 08 at `>= 160px` (`42mm`) width. Immediately switch via responsive `<picture>` / CSS media rules to **Clean Icon B1 (`KGF`)** whenever rendered mark width drops below `160px` or on compact mobile headers (`<= 639px`), keeping `KGF` at `>= 32px` (`12mm`) with zero `"FOUNDATION"` sub-text underneath.
- **Surface Polarity Switching:**
  - Light header surfaces (`#F6F2EA` Warm Stone Parchment or `#FFFFFF` Crisp Ivory White) **MUST** render light-mode marks (`kismet-global-foundation-logo.svg` or `kismet-kgf-monogram.svg`).
  - Dark surfaces (`#18244B` Deep Midnight Indigo mobile drawer, or optional dark-header state over `#18244B` hero band) **MUST** switch to `-dark.svg` variants (`kismet-global-foundation-logo-dark.svg` at `>= 160px`, or `kismet-kgf-monogram-dark.svg` at `>= 32px` on `< 360px` drawer widths).
- **Clear Space (`1× K cap-height`):** Enforce unobstructed padding around every mark equal to at least `1×` the cap-height of the `K` (`--kgf-logo-clear-space: 18px` at `160px`–`208px` Concept 08 width; `14px` around `40px` Clean Icon B1). Never float the indigo wordmark over photography without a solid `#F6F2EA` parchment panel or `#18244B` midnight indigo scrim.

### 3. Color Tokens, Surface Transitions & WCAG 2.1 AA Rules
All tokens map strictly to `BRAND-GUIDE.md` v2.0:

| Element | Initial Header (`scrollY <= 48px`) | Sticky Header (`scrollY > 48px`) | Mobile Drawer (`#18244B`) |
| :--- | :--- | :--- | :--- |
| **Background Surface** | `--kgf-parchment` (`#F6F2EA`) or `--kgf-white` (`#FFFFFF`) | `--kgf-white` (`#FFFFFF`) | `--kgf-indigo` (`#18244B`) |
| **Bottom Border / Divider** | `1px solid transparent` (or subtle `#DDD6C7` on subpages) | `1px solid #DDD6C7` (`--kgf-rule`, Warm Limestone) + `0 4px 16px rgba(24, 36, 75, 0.06)` shadow | `1px solid rgba(221, 214, 199, 0.18)` internal dividers |
| **Nav Link Text** | `--kgf-indigo` (`#18244B`, `15.4:1` on `#F6F2EA` / `16.4:1` on `#FFFFFF`) | `--kgf-indigo` (`#18244B`) | `#F6F2EA` / `#FFFFFF` |
| **Hover / Active Nav Indicator** | `2px` underline in `--kgf-gold` (`#D8A63B`) + `--kgf-ochre` (`#9A6C13`, `4.64:1` on `#FFFFFF`); on `#F6F2EA` keep link text `--kgf-indigo` (`#18244B`) or `--kgf-teal` (`#1F6E66`) so small text exceeds `4.5:1` | `--kgf-ochre` (`#9A6C13`, `4.64:1` AA normal on `#FFFFFF`) + `2px` bottom indicator in `--kgf-gold` (`#D8A63B`) | `#D8A63B` left accent bar + `#FFFFFF` bold active text |
| **Secondary Utility (`AI Guide`, `Currency`)** | Surface `#FFFFFF`, border `1px solid #DDD6C7`, text `#18244B` (`Manrope 600`), status dot `#1F6E66` | Surface `#F6F2EA`, border `1px solid #DDD6C7`, text `#18244B` | Surface `rgba(255, 255, 255, 0.08)`, border `1px solid rgba(221, 214, 199, 0.28)`, text `#FFFFFF` |
| **Primary `Donate` CTA** | Background `--kgf-cta` (`#C85A17`), text `#FFFFFF` (`>= 18.67px` `Manrope 700`), hover `#A94810` | Background `--kgf-cta` (`#C85A17`), text `#FFFFFF` (`>= 18.67px` `Manrope 700`) | Background `--kgf-cta` (`#C85A17`), text `#FFFFFF` (`>= 18.67px` `Manrope 700`), full drawer width (`min-height: 52px`) |
| **Keyboard Focus Ring** | `2px solid #18244B` with `2px` offset (`box-shadow: 0 0 0 2px #FFFFFF, 0 0 0 4px #18244B`) | `2px solid #18244B` with `2px` offset | `2px solid #F6F2EA` with `2px` offset |

**Strict WCAG Contrast Guardrails:**
- **Terracotta Amber CTA (`#C85A17` + `#FFFFFF`):** Because `#FFFFFF` on `#C85A17` is `~4.26:1`, the **Donate** CTA label **MUST** be rendered at WCAG 2.1 SC 1.4.3 large-text sizing: **`>= 18.67px` (`1.167rem` / `19px`) at `Manrope 700` bold** (or `>= 24px` regular). Never render small `< 18.67px` white text on `#C85A17`, and reserve `#C85A17` strictly for primary `Donate` / `Partner With Us` CTAs.
- **Burnished Ochre (`#9A6C13`) on Light Surfaces:** Small normal text (`< 18.67px`) in `#9A6C13` **MUST** sit on `#FFFFFF` surfaces (`4.64:1` AA normal). On `#F6F2EA` Warm Stone Parchment (`~4.16:1`), never use `#9A6C13` for small normal text—use `#18244B`, `#46516F`, or `#1F6E66` for small text on `#F6F2EA`, and restrict `#9A6C13` on `#F6F2EA` strictly to `>= 18.67px` bold (`700+`) headings. Never use `#D8A63B` for text on light surfaces.

### 4. Typography Assignments (`BRAND-GUIDE.md` §4)
- **Navigation Links & Drawer Menu Items:** `Manrope` (`600` semi-bold; `15px` desktop, `18px` mobile drawer), `letter-spacing: 0.01em`, fallback `'Avenir Next', 'Segoe UI', sans-serif`.
- **Primary `Donate` CTA:** `Manrope` (`700` bold, `19px` / `1.1875rem`, `line-height: 1.1`, `padding: 12px 24px`, `border-radius: 4px`) — satisfies `>= 18.67px` bold AA threshold.
- **Currency Codes & Pre-Launch Gate Tag:** `IBM Plex Mono` (`500` / `600`, `12px`–`13px`, tabular formatting for `NGN`, `USD`, `GBP`, `EUR`, and `PRE-LAUNCH`), fallback `Consolas, monospace`.
- **Helper / Gateway Notice & Pre-Launch Drawer Note:** `Source Sans 3` (`400` / `500`, `14px`, `line-height: 1.5`), fallback `'Segoe UI', Arial, sans-serif`.

### 5. Sticky Scroll & `prefers-reduced-motion` Behavior
- **Scroll Listener:** Lightweight `IntersectionObserver` sentinel at `top: 48px` (or `requestAnimationFrame`-throttled `window.scrollY > 48` listener) toggles `[data-scrolled="true"]` on `<header>`.
- **Transition:** Smooth `180ms cubic-bezier(0.22, 1, 0.36, 1)` background-color (`#F6F2EA` -> `#FFFFFF`), border-color (`transparent` -> `#DDD6C7`), and compact vertical padding transition (`88px` -> `76px`).
- **Reduced Motion (`@media (prefers-reduced-motion: reduce)`):**
  - Disable all header height, background, drawer slide, and focus-ring transitions (`transition: none; animation: none;`).
  - Mobile drawer opens/closes instantaneously without slide translation.
  - Anchor jumps (`/#programs`, `/#capital-stack`, etc.) resolve with `scroll-behavior: auto`.

### 6. Accessibility, Focus Management & Drawer Mechanics
- **Skip Link:** First focusable DOM node is `<a class="skip-link" href="#main-content">Skip to main content</a>`, visually hidden until `:focus-visible` (`#18244B` background, `#FFFFFF` `16px` `Manrope 700` text, `top: 12px; left: 12px; z-index: 60`).
- **Mobile Drawer (`#kgf-mobile-drawer`):**
  - Trigger button: `<button type="button" id="kgf-menu-trigger" aria-expanded="false" aria-controls="kgf-mobile-drawer" aria-label="Open navigation menu">`.
  - Panel: `<aside id="kgf-mobile-drawer" role="dialog" aria-modal="true" aria-labelledby="kgf-mobile-drawer-title" hidden>`, styled on `#18244B` Deep Midnight Indigo with `max-width: 420px; width: 100vw; height: 100dvh; right: 0; top: 0;`.
  - **Focus Trap:** When opened, `aria-expanded` becomes `"true"`, `<main>` and `<footer>` receive `inert` (fallback `aria-hidden="true"`), `document.body.style.overflow = 'hidden'`, focus moves to the drawer close button (`#kgf-drawer-close`), and `Tab` / `Shift+Tab` wraps cleanly between the first and last focusable elements inside the drawer.
  - **Dismissal:** Pressing `Escape`, clicking the backdrop scrim (`rgba(24, 36, 75, 0.68)`), clicking `#kgf-drawer-close`, or activating an internal route/anchor link closes the drawer, restores scroll, removes `inert`, sets `aria-expanded="false"`, and returns keyboard focus to `#kgf-menu-trigger`.
- **Currency Selector Combobox / Popover:**
  - Trigger button displays active ISO code (`NGN`, `USD`, `GBP`, or `EUR`) with `aria-haspopup="listbox"`, `aria-expanded`, `aria-controls="kgf-currency-listbox"`.
  - Supports `ArrowDown` / `ArrowUp` / `Enter` / `Escape` keyboard navigation, persists choice in `localStorage` (`kgf_selected_currency`) + URL query `?currency={code}` when routing to `/donate`, and dispatches a `kgf:currency-change` custom event.
- **Bounded AI Guide Trigger:**
  - Rendered as a compact header utility button (`aria-haspopup="dialog"`, `aria-expanded="false"`, `aria-controls="kgf-ai-guide-drawer"`).
  - Phase 5 integration hook only: opens a bounded Q&A drawer shell or pre-launch status popover without embedding full FAQ or AI page copy inside Section 1.

---

## [FINAL COPY]

### 1. Skip Link & Brand Landmark Copy
- **Skip Link Label:** `Skip to main content`
- **Brand Anchor `aria-label`:** `Kismet Global Foundation — Home`
- **Brand Wordmark `alt` (Concept 08):** `Kismet Global Foundation`
- **Brand Monogram `alt` (Clean Icon B1):** `Kismet Global Foundation (KGF)`
- **Main Navigation `<nav aria-label>`:** `Primary navigation`

### 2. Primary Navigation Links (Exact Canonical Routes per `SPEC.md` §3.0)

| Order | Visible Link Label | Canonical `href` | Accessible Title / Tooltip (`title` / `aria-description`) |
| :---: | :--- | :--- | :--- |
| `01` | `Our Work` | `/#programs` | `See our six focus areas: skills, business loans, health, clean power, food & nutrition, and partner giveaways` |
| `02` | `How Money Works` | `/#capital-stack` | `See how every naira and dollar is used and reused to help more people` |
| `03` | `About Us` | `/about` | `Our story in Lagos, our Board, our open records, and how to report concerns safely` |
| `04` | `Results` | `/#impact` | `Check our real numbers and our Year 1 plans` |
| `05` | `Stories & Events` | `/#launch-event` | `Read field updates and join our public launch event` |
| `06` | `Join Us` | `/#get-involved` | `Ways to donate, partner with us, apply for programs, or volunteer` |

### 3. Currency Selector (`NGN`, `USD`, `GBP`, `EUR`) Copy & Microcopy
- **Button `aria-label` Template:** `Choose your currency. Active currency: {CURRENCY_CODE} ({CURRENCY_NAME})`
- **Selector Label (Mobile Drawer / Screen Reader):** `Choose Currency`
- **Option List Copy:**

| Currency Code | Display Label | Routing & Payment Rail Microcopy | Pre-Launch Checkout Status Badge |
| :--- | :--- | :--- | :--- |
| `NGN` | `NGN (₦) — Nigerian Naira` | `Pay with Paystack or Flutterwave (Bank card, transfer, or USSD)` | `Early Pledge Open` |
| `USD` | `USD ($) — US Dollar` | `Pay with international card or direct bank transfer` | `Early Pledge Open` |
| `GBP` | `GBP (£) — British Pound` | `Pay with international card or direct bank transfer` | `Early Pledge Open` |
| `EUR` | `EUR (€) — Euro` | `Pay with international card or direct bank transfer` | `Early Pledge Open` |

- **Currency Selector Footer Helper Text (Inside Dropdown / Drawer):**
  > `Pick the currency you want to give in. Our main results page shows totals in US Dollars so everyone worldwide can compare easily.`
- **Currency Selector Pre-Launch Notice:**
  > `Online card and Naira payments will switch on as soon as our CAC registration and bank account checks are complete.`

### 4. Bounded AI Guide Header Trigger Copy (Phase 5 Hook Only)
- **Trigger Button Label (Desktop Wide & Drawer):** `Ask Kismet`
- **Trigger `aria-label`:** `Open Ask Kismet helper chat`
- **Hover / Focus Tooltip:** `Ask any question about our programs, partners, or how we work`
- **Pre-Launch Hook Notice (Displayed if Phase 5 Gemini API is not yet active):**
  > **Badge (`IBM Plex Mono`):** `COMING SOON`  
  > **Microcopy:** `Our quick chat helper is being set up. For fast answers right now, check our About Us page or message our Lagos team directly on WhatsApp.`  
  > **Action Links:** `Read About Us` (`/about`) · `Chat on WhatsApp` (`https://wa.me/2348137538723`)

### 5. Primary Donate CTA Copy & Pre-Launch Routing Notice
- **Primary Button Label (`#C85A17` + `#FFFFFF`, `>= 18.67px` `Manrope 700`):** `Donate`
- **Dynamic `href`:** `/donate?currency={selectedCurrency}` *(fallback anchor `#donate-prelaunch` while Phase 4 live checkout is gated)*
- **Button `aria-label` Template:** `Donate in {selectedCurrency} — view giving and pledge options`
- **Pre-Launch Gate Micro-Popover / Notice (`#donate-prelaunch` trigger summary):**
  > **Headline (`Manrope 700`):** `Early Giving & Pledge Update`  
  > **Body (`Source Sans 3`):** `We are finishing our official CAC registration and bank checks before turning on live {selectedCurrency} payments. You will not be charged today—leave your pledge or partnership note below and our team will contact you once live giving opens.`  
  > **Primary Action (`#C85A17` + `#FFFFFF`, `>= 18.67px` `Manrope 700`):** `Make an Early Pledge` (`/#get-involved`)  
  > **Secondary Link:** `Join Launch Event` (`/#launch-event`)

### 6. Mobile Navigation Drawer Copy (`#18244B` Surface)
- **Drawer Trigger `aria-label` (Closed):** `Open menu`
- **Drawer Trigger `aria-label` (Open):** `Close menu`
- **Drawer Dialog Title (`#kgf-mobile-drawer-title`):** `Menu & Giving`
- **Drawer Close Button Label / `aria-label`:** `Close` / `Close menu`
- **Drawer Tagline Accent (`IBM Plex Mono` / `#D8A63B`):** `FORTUNE, MADE FAIR.`
- **Drawer Institutional Summary:**
  > `A Lagos-based global foundation bringing people together to fund skills, small business loans, healthcare, and clean solar power.`
- **Drawer Direct Contact & WhatsApp Block:**
  - **Section Eyebrow (`#D8A63B` on `#18244B`):** `TALK TO OUR LAGOS TEAM`
  - **WhatsApp Click-to-Chat CTA Label:** `Chat on WhatsApp (+234 813 753 8723)`
  - **WhatsApp `href`:** `https://wa.me/2348137538723?text=Hello%20Kismet%20Global%20Foundation%2C%20I%20would%20like%20to%20learn%20more%20about%20your%20work.`
  - **WhatsApp `aria-label`:** `Message Kismet Global Foundation on WhatsApp at +234 813 753 8723 (opens in a new tab)`
  - **Pre-Launch Email Label:** `obinnaezeala.c@gmail.com` *(Active team inbox; switches to our official `kismetglobalfoundation.org` email once domain setup finishes)*
  - **Confidential Reporting Exclusion Microcopy:** `Need to report fraud, unfair treatment, or a safety issue privately? Use our private Report a Concern page—please do not send private reports on WhatsApp.` (links to `/about#whistleblower`)
- **Drawer Primary CTA (`#C85A17` + `#FFFFFF`, `>= 18.67px` `Manrope 700`):** `Donate ({selectedCurrency})`

---

## [BACKEND / CMS FIELDS]

### 1. Provider-Agnostic `CMSAdapter` & Navigation Schema
Section 1 never hard-binds field names or query syntax to any single CMS vendor. All navigation data is served through the provider-agnostic `CMSAdapter.getNavigation()` interface, with static verified pre-launch defaults bundled at build time in Astro (`src/data/navigation.defaults.ts`) so the site remains resilient with zero external CMS dependency in Phase 1.

```typescript
export type SupportedCurrency = 'NGN' | 'USD' | 'GBP' | 'EUR';
export type PaymentRailType = 'PAYSTACK_FLUTTERWAVE' | 'INTERNATIONAL_CARD_GATEWAY';

export interface NavLogoAsset {
  concept08LightPath: '/brand/kismet-global-foundation-logo.svg';
  concept08DarkPath: '/brand/kismet-global-foundation-logo-dark.svg';
  monogramLightPath: '/brand/kismet-kgf-monogram.svg';
  monogramDarkPath: '/brand/kismet-kgf-monogram-dark.svg';
  faviconPath: '/brand/kismet-symbol.svg';
  concept08MinWidthPx: 160;
  monogramMinWidthPx: 32;
  clearSpaceRule: '1x-K-cap-height';
}

export interface NavLinkItem {
  id: string;
  order: number;
  label: string;
  href:
    | '/#programs'
    | '/#capital-stack'
    | '/about'
    | '/#impact'
    | '/#launch-event'
    | '/#get-involved';
  description: string;
  isActive: boolean;
}

export interface CurrencyGatewayOption {
  code: SupportedCurrency;
  symbol: '₦' | '$' | '£' | '€';
  name: string;
  railType: PaymentRailType;
  providerLabel: string; // 'Paystack / Flutterwave' for NGN; 'InternationalCardGateway / Direct Wire' for USD/GBP/EUR
  checkoutStatus: 'prelaunch_gated' | 'live';
  directWireAvailable: boolean;
}

export interface AIGuideTriggerConfig {
  enabled: boolean; // false in Phase 1; true in Phase 5 when GEMINI_API_KEY endpoint is live
  label: string;
  tooltip: string;
  endpointPath: '/api/ai-guide';
  prelaunchNotice: string;
}

export interface NavigationConfig {
  schemaVersion: string;
  lastUpdatedIso: string;
  logo: NavLogoAsset;
  links: NavLinkItem[];
  currencies: CurrencyGatewayOption[];
  defaultCurrency: SupportedCurrency;
  donateCta: {
    label: string;
    baseHref: '/donate';
    prelaunchFallbackAnchor: '#donate-prelaunch';
    isLiveCheckoutEnabled: false | boolean;
    prelaunchGateNotice: string;
  };
  aiGuide: AIGuideTriggerConfig;
  concierge: {
    whatsappNumberE164: '+2348137538723';
    whatsappDisplay: '+234 813 753 8723';
    whatsappHref: 'https://wa.me/2348137538723';
    prelaunchEmail: 'obinnaezeala.c@gmail.com';
    officialDomainEmail: string | null; // null until MX verification; UI renders officialDomainEmail ?? prelaunchEmail
    whistleblowerHref: '/about#whistleblower';
  };
}

export interface CMSAdapter {
  getNavigation(locale?: 'en'): Promise<NavigationConfig>;
}
```

### 2. Provider-Agnostic `InternationalCardGateway` & NGN Payment Routing Contract
Currency selection in Section 1 persists user intent (`kgf_selected_currency` in `localStorage`, plus `?currency={NGN|USD|GBP|EUR}` on `/donate`) and maps cleanly to the Phase 4 payment routing contract without vendor lock-in for international cards:

```typescript
export interface CheckoutRoutingDecision {
  currency: SupportedCurrency;
  checkoutMode: 'prelaunch_gated' | 'live';
  ngnProcessors?: Array<'paystack' | 'flutterwave'>;
  internationalGateway?: 'InternationalCardGateway';
  directWireFallback: boolean;
  prelaunchGateReason: 'PENDING_CAC_KYC_BANK_SIGNOFF';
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
  readonly providerName: string;
  createCheckoutSession(
    currency: 'USD' | 'GBP' | 'EUR',
    amountMinor: number,
    metadata: InternationalCheckoutMetadata
  ): Promise<{ checkoutUrl: string; sessionReference: string }>;
  verifyWebhookSignature(rawBody: string, headers: Record<string, string | undefined>): Promise<boolean>;
}
```

- **NGN Rail (`NGN`):** Maps to **Paystack** (`PUBLIC_PAYSTACK_PUBLIC_KEY` / `PAYSTACK_SECRET_KEY`) and **Flutterwave** (`PUBLIC_FLUTTERWAVE_PUBLIC_KEY` / `FLUTTERWAVE_SECRET_KEY` / `FLUTTERWAVE_WEBHOOK_HASH`) once CAC incorporation and NGN settlement banking pass KYC.
- **International Rail (`USD`, `GBP`, `EUR`):** Maps to the abstract `InternationalCardGateway` interface (plus Direct Bank Transfer / Wire fallback) so any compliant international card processor can be plugged in post-registration without changing UI copy or database schemas.
- **Gemini AI Guide Hook (`Phase 5`):** `aiGuide.endpointPath` (`POST /api/ai-guide`) invokes server-side `GEMINI_API_KEY` grounded exclusively in approved CMS and governance records (`/about`, `/#programs`, `/about#compliance-vault`). In Phase 1, `aiGuide.enabled` defaults to `false` and opens the bounded pre-launch notice.
- **WhatsApp Concierge (`Phase 1` -> `Phase 5`):** Uses `PUBLIC_WHATSAPP_NUMBER=+2348137538723` for Phase 1 Click-to-Chat inside the mobile drawer and pre-launch fallback; Phase 5 automated concierge uses `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, and `WHATSAPP_VERIFY_TOKEN`—explicitly blocked from receiving confidential whistleblower reports.

### 3. Admin-Editable CMS Fields
| Field Key | Type | Editable in Admin CMS? | Validation Constraints | Static Pre-Launch Default |
| :--- | :--- | :--- | :--- | :--- |
| `links[].label` | `string` | Yes | Required, `2–28` chars, must not contain prohibited savior terminology | `Our Focus`, `Capital Model`, `About & Governance`, `Impact`, `Stories & Events`, `Partner With Us` |
| `links[].href` | `string` | Restricted (Allowlist) | Must match Canonical Route Map (`/#programs`, `/#capital-stack`, `/about`, `/#impact`, `/#launch-event`, `/#get-involved`) | Exact §3.0 routes |
| `defaultCurrency` | `SupportedCurrency` | Yes | Enum: `'NGN' \| 'USD' \| 'GBP' \| 'EUR'` | `'USD'` (or geo-hinted `'NGN'` for Nigeria visitors with manual override) |
| `currencies[]` | `CurrencyGatewayOption[]` | Partial (status toggle) | Must retain all 4 supported ISO codes; `checkoutStatus` cannot flip to `'live'` without CAC/KYC gate flag | All 4 codes in `'prelaunch_gated'` |
| `donateCta.isLiveCheckoutEnabled` | `boolean` | Gated (Admin + Ops) | Boolean; requires verified payment keys + CAC/KYC confirmation | `false` |
| `donateCta.prelaunchGateNotice` | `string` | Yes | `40–240` chars plain-text; honest pre-launch status | Canonical pre-launch gate copy |
| `aiGuide.enabled` | `boolean` | Yes (Phase 5) | Boolean; requires server `GEMINI_API_KEY` health check | `false` |
| `concierge.prelaunchEmail` | `string` | Yes | Valid RFC 5322 email | `obinnaezeala.c@gmail.com` *(auto-switches to `officialDomainEmail` once configured)* |

### 4. Dynamic UI States (Empty, Loading, Validation, Success, Error)

Every interactive and CMS-hydrated control in Section 1 handles all five mandatory UI states without layout shift or broken navigation:

#### A. Navigation CMS Hydration (`CMSAdapter.getNavigation()`)
1. **Empty State:**
   - *Trigger:* Optional external CMS returns `links: []` or an unpopulated navigation document before Phase 3 CMS onboarding.
   - *UI Behavior:* Immediately hydrates the bundled, verified static pre-launch navigation defaults (`src/data/navigation.defaults.ts`) containing all 6 canonical links, currency selector, AI Guide hook, and Donate CTA. Logs a non-blocking `[KGF-NAV-EMPTY]` telemetry warning (zero visible blank header).
2. **Loading State:**
   - *Trigger:* Client-side hydration of dynamic `checkoutStatus` or Phase 5 `aiGuide.enabled` flag after initial static HTML paint.
   - *UI Behavior:* Static Astro header renders immediately on first byte (`0ms` layout shift); dynamic status badge inside the Currency Selector / Donate popover displays a subtle `16px` Warm Limestone (`#DDD6C7`) shimmer pill with `aria-busy="true"` for `<= 300ms` until resolved.
3. **Validation State (CMS Schema Validation Fallback):**
   - *Trigger:* CMS payload fails runtime schema validation (e.g., missing required route, label `> 28` chars, disallowed external redirect, non-allowlisted hex/logo path, or malformed `currencies` array).
   - *UI Behavior:* Strict Zod/TypeScript schema guard rejects the malformed CMS record, prevents partial or broken rendering, falls back automatically to verified static pre-launch defaults, and records a structured schema validation alert (`[KGF-NAV-SCHEMA-INVALID]`) without exposing raw errors to visitors.
4. **Success State:**
   - *Trigger:* Verified static or CMS navigation payload passes schema validation (`200 OK` / build-time verified).
   - *UI Behavior:* Renders all 6 canonical links, responsive Concept 08 / Clean Icon B1 marks, active currency code (`IBM Plex Mono`), bounded `AI Guide` trigger, and `#C85A17` `Donate` CTA cleanly at `opacity: 1` with zero layout shift.
5. **Error State:**
   - *Trigger:* External CMS API timeout, network outage, or `5xx` upstream failure during runtime refresh.
   - *UI Behavior:* Silently preserves/restores verified static pre-launch navigation links and pre-launch Donate CTA routing (`/donate?currency={selected}` / `#donate-prelaunch`) so visitors never encounter a missing header or dead CTA. Displays no jarring red error banner in the global header.

#### B. Currency Selector & Bounded AI Guide Hook States
1. **Empty State:**
   - *Trigger:* First-time visitor with no `kgf_selected_currency` in `localStorage` and no `?currency=` query param; or AI Guide opened before any user query is typed.
   - *UI Behavior:* Currency Selector initializes cleanly to `defaultCurrency` (`USD` globally, or `NGN` if explicitly defaulted) with neutral helper copy (`"Select your preferred giving currency."`). AI Guide hook shows empty prompt state or Phase 1 pre-launch info card.
2. **Loading State:**
   - *Trigger:* Switching currency updates Donate CTA routing / gateway availability metadata, or clicking `AI Guide` checks Phase 5 `/api/ai-guide` readiness.
   - *UI Behavior:* Selector button displays inline `aria-busy="true"` indicator (`12px` subtle pulse or static indicator under `prefers-reduced-motion`) while syncing preference; Donate CTA temporarily disables double-submit only during navigation transition (`<= 150ms`).
3. **Validation State (Unsupported Currency Code Fallback):**
   - *Trigger:* Visitor arrives with an invalid/unsupported URL parameter (e.g., `/donate?currency=XYZ` or tampered `localStorage` value `'BTC'`) or submits an empty/overlong prompt in the Phase 5 AI Guide hook.
   - *UI Behavior:* Runtime currency parser rejects any code outside `['NGN', 'USD', 'GBP', 'EUR']`, resets active currency safely to `defaultCurrency` (`USD`), clears the invalid storage entry, and displays a calm inline validation notice inside the selector/pre-launch popover (`#FFFFFF` background, `#18244B` text, `1px solid #9A6C13` border):
     > `"That currency is not supported, so we switched back to USD. You can give in NGN, USD, GBP, or EUR."`
4. **Success State:**
   - *Trigger:* Valid currency (`NGN`, `USD`, `GBP`, or `EUR`) selected and persisted.
   - *UI Behavior:* Selector button updates immediately (`IBM Plex Mono`, e.g., `NGN`), `aria-live="polite"` screen-reader region announces `"Giving currency updated to Nigerian Naira (NGN). Pre-launch pledge mode active."`, and both desktop and mobile `Donate` CTAs update their destination to `/donate?currency={selectedCurrency}`.
5. **Error State:**
   - *Trigger:* `localStorage` blocked by browser privacy settings, or Phase 5 `/api/ai-guide` service unavailable (`503` / network timeout).
   - *UI Behavior:*
     - *Currency storage blocked:* Falls back cleanly to in-memory React/vanilla state + URL query `?currency={selectedCurrency}` without blocking navigation.
     - *AI Guide endpoint unavailable:* Displays accessible `#FFFFFF` / `#18244B` fallback message inside the bounded header drawer with direct alternatives:
       > `"Ask Kismet is down right now. You can read our About Us page or chat with our Lagos team on WhatsApp (+234 813 753 8723)."`
