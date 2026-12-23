# Website Setup — Project Folder, GitHub, Netlify, Namecheap & Credentials Guide

This guide covers the exact infrastructure, dependencies, and credentials for building and launching **Kismet Global Foundation (`kismetglobalfoundation.org`)** using **GitHub + Netlify + Namecheap** (framework-agnostic—replacing the earlier Astro starter when you initialize your chosen build framework).

---

## 1. Core Infrastructure Stack

| Layer | Confirmed Tool | Role |
| :--- | :--- | :--- |
| **Local Workspace** | `c:\Users\USER\Documents\KGF WEBSITE PROJECT` | Local source code, brand SVGs (`public/brand/`), brand book, and section specs (`SECTION-01`–`09`) |
| **Version Control** | **GitHub** | Private repository owned by the Foundation; triggers automatic builds on push to `main` |
| **Hosting & Backend APIs** | **Netlify** | Production hosting, preview deploys, encrypted environment variables, and **Netlify Functions** (`/api/*` routes for Supabase forms, Resend emails, payment webhooks, Gemini AI, and WhatsApp) |
| **Domain & DNS** | **Namecheap** | Domain registration (`kismetglobalfoundation.org`), DNS pointing to Netlify, and email DNS records (MX, SPF, DKIM, DMARC) |
| **Database & Storage** | **Supabase** | Forms, applicant/partner/donor/volunteer queues, impact metrics, ebook storage, and zero-PII whistleblower vault (server-mediated via `SUPABASE_SERVICE_ROLE_KEY`) |
| **Email & Receipts** | **Resend** | Transactional confirmations, donation receipts, newsletter dispatches, and metadata-only oversight alerts |
| **Payments** | **Paystack / Flutterwave** (NGN) + **Provider-Agnostic International Card Gateway** (USD/GBP/EUR) + **Direct Wire** | Activated only after CAC registration, dual-signatory banking KYC, and Board approval |
| **AI & Messaging** | **Gemini API** + **WhatsApp Cloud API** (`+234 813 753 8723`) | "Ask Kismet" site helper + WhatsApp concierge (whistleblower reports strictly excluded from WhatsApp) |

---

## 2. Step-by-Step Deployment Pipeline (Folder → GitHub → Netlify → Namecheap)

### Step A — Local Project Folder Cleanup & Git Setup
1. Open a fresh terminal directly inside `c:\Users\USER\Documents\KGF WEBSITE PROJECT`.
2. Remove the old starter files once you scaffold your chosen framework (e.g., **Next.js**, **React + Vite**, or **HTML/CSS/JS**):
   - Old Astro starter files to replace: `astro.config.mjs`, `src/pages/index.astro`, and old `package.json` Astro dependency.
   - Retired B2 seal files to delete: `public/brand/kismet-kgf-seal.svg` and `public/brand/kismet-kgf-seal-dark.svg`.
   - **Keep:** `public/brand/kismet-global-foundation-logo*.svg`, `public/brand/kismet-kgf-monogram*.svg`, `public/brand/kismet-symbol.svg`, `brand-book/`, `BRAND-GUIDE.md`, `SOCIAL-MEDIA-KIT.md`, `00-ALIGNMENT-AND-RECONCILIATION.md`, and `SECTION-01` through `SECTION-09`.
3. Confirm `.gitignore` ignores `node_modules/`, `.env`, `.env.local`, `.netlify/`, and build output (`dist/` or `.next/`).

### Step B — GitHub Repository
1. Create a **private GitHub repository** (e.g., `kismet-global-foundation/kgf-website`).
2. Push your local project folder to GitHub:
   ```powershell
   git init
   git branch -M main
   git add .
   git commit -m "Initial Kismet Global Foundation brand assets and specs"
   git remote add origin https://github.com/<your-org-or-user>/kgf-website.git
   git push -u origin main
   ```

### Step C — Netlify Site & Encrypted Environment Variables
1. Log in to **Netlify** → **Add new site** → **Import an existing project** → connect **GitHub** and pick `kgf-website`.
2. Configure Build Command & Publish Directory to match your chosen framework (Netlify auto-detects Next.js, Vite, or static HTML).
3. Add **all secret keys ONLY inside Netlify → Site configuration → Environment variables** (never commit secrets to GitHub or chat):
   - **Core:** `SITE_URL=https://kismetglobalfoundation.org`, `CONTACT_EMAIL=obinnaezeala.c@gmail.com`, `WHATSAPP_NUMBER=+2348137538723`
   - **Supabase:** `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
   - **Resend:** `RESEND_API_KEY`, `RESEND_FROM_EMAIL`, `NEWSLETTER_AUDIENCE_ID`, `OMBUDSMAN_ALERT_EMAIL`
   - **Payments (Post-CAC & KYC):** `PAYSTACK_PUBLIC_KEY`, `PAYSTACK_SECRET_KEY`, `FLUTTERWAVE_PUBLIC_KEY`, `FLUTTERWAVE_SECRET_KEY`, `FLUTTERWAVE_WEBHOOK_HASH`, plus chosen International Card Gateway keys
   - **AI & WhatsApp:** `GEMINI_API_KEY`, `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_VERIFY_TOKEN`

### Step D — Namecheap Domain & DNS Connection
1. In **Netlify → Domain management**, add your custom domain (`kismetglobalfoundation.org` + `www.kismetglobalfoundation.org`).
2. In **Namecheap → Domain List → Manage → Advanced DNS**, add the DNS records Netlify provides (either **Netlify DNS nameservers** or Namecheap **A Record** `@ -> 75.2.60.5` + **CNAME** `www -> <your-site>.netlify.app`).
3. Verify free automatic **Let's Encrypt HTTPS/SSL** in Netlify once DNS propagates.
4. For official domain email (`hello@kismetglobalfoundation.org` + **Resend** sending), add your email provider's **MX** records and Resend's **SPF, DKIM, and DMARC** TXT records inside Namecheap (or Netlify DNS if delegated).

---

## 3. Phased Credentials Matrix

| Phase | Capability | Provider | Where Keys Live | When to Activate |
| :--- | :--- | :--- | :--- | :--- |
| **Phase 1: Public Launch** | Core pages, brand assets, WhatsApp Click-to-Chat | **GitHub** + **Netlify** + **Namecheap** | Netlify site config + Namecheap DNS | **Now** |
| **Phase 2: Forms & Emails** | Newsletter, Launch RSVP, Portals, Whistleblower vault | **Supabase** + **Resend** + **Netlify Functions** | Local `.env` (gitignored) & Netlify Env Vars | **Launch / Right After Phase 1** |
| **Phase 3: CMS & Admin** | Blog, News, Events, Reports, Ebooks, Seminars, Team | **Supabase** + chosen headless CMS (`CMSAdapter`) | Netlify Env Vars | When team starts publishing regularly |
| **Phase 4: Live Donations** | NGN + International Cards + Direct Bank Wire | **Paystack / Flutterwave** + chosen `InternationalCardGateway` | Netlify Env Vars (server-only secrets) | **Only after** CAC registration, bank KYC & Board sign-off |
| **Phase 5: AI & WhatsApp Bot** | "Ask Kismet" helper + automated WhatsApp menu | **Gemini API** + **WhatsApp Cloud API** | Netlify Env Vars (server-only) | Post-launch concierge rollout |
| **Phase 6: Search & Stats** | SEO/AEO/GEO + consent-gated analytics | **Google Search Console** + **Plausible / Umami** | Namecheap TXT verification + consent-gated script | Immediately after domain goes live |
