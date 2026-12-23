# Website Setup — Project Folder, GitHub, Cloudflare Workers, Namecheap & Netlify Guide

This guide documents the live infrastructure and day-to-day publishing workflow for **Kismet Global Foundation (`kismetglobalfoundation.org`)**.

- **Primary Production Workflow:** **Local Folder → GitHub → Cloudflare Workers (`cf`) → Namecheap DNS** (zero third-party hosting badge, global edge CDN, native R2 `kgf` media binding, and encrypted Resend form delivery).
- **Secondary Mirror (Preserved):** **Netlify** (`netlify.toml` and `npm run build` remain 100% intact if you also push/preview on Netlify).
- **Offline Chrome Preview (Preserved):** `npm run export:html` + `OPEN-IN-CHROME.bat` (`html-preview/`).

---

## 1. Core Infrastructure Stack

| Layer | Provider / Tool | Role & Current Setup |
| :--- | :--- | :--- |
| **Local Workspace** | `c:\Users\USER\Documents\KGF WEBSITE PROJECT` | Next.js 15 App Router source (`src/`), Cloudflare Worker (`worker/index.mjs`), build scripts (`scripts/`), and brand assets (`public/brand/`) |
| **Version Control & CI** | **GitHub** (`kismetglobalfoundation-ui/kismetglobalfoundation`) | Source of truth on branch `main`; includes `.github/workflows/cloudflare-deploy.yml` for automatic Cloudflare Workers deploys on push |
| **Primary Hosting & Edge API** | **Cloudflare Workers** (`kismet-global-foundation`) | Serves all 34 pre-rendered routes via **Workers Static Assets** with **no "Powered by" badge**, mirrors all 7 canonical 301 redirects & security headers, runs `/api/contact` (Resend) & `/media/*` (R2 `kgf`), and enables Workers Logs + Traces |
| **Media & Object Storage** | **Cloudflare R2** (Bucket: `kgf`, Western Europe `WEUR`) | Bound natively to the Worker as `env.KGF_MEDIA` (served at `/media/<key>`) and ready for custom domain `media.kismetglobalfoundation.org` once DNS activates; Basin Catalog (Apache Iceberg) enabled |
| **Email Delivery** | **Resend** | Verified domain `kismetglobalfoundation.org` (`Ireland / eu-west-1`, Resend Forge ready). Powers direct form delivery via `/api/contact` (`RESEND_API_KEY`), welcome emails, and automatic subscriber syncing to the **`Kismet Plain-English Updates`** Audience Segment (`RESEND_SEGMENT_ID=c71b0959-555d-409e-a6c1-5a75fdeba511`, requires a **Full access** Resend API key) |
| **Domain Registrar** | **Namecheap** (`kismetglobalfoundation.org`) | Domain registrar pointing nameservers to Cloudflare DNS (`adi.ns.cloudflare.com`, `peter.ns.cloudflare.com`) for free automatic HTTPS SSL, zero-badge hosting, R2 custom domain, and Resend DNS verification |
| **Secondary Host (Optional)** | **Netlify** (`netlify.toml`) | Continues to build cleanly via `npm run build` (`@netlify/plugin-nextjs`) whenever you want a secondary mirror |
| **Payments** | **Flutterwave** (Inline Checkout) + Institutional Pledge | Configured via `NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY` (activate permanent institutional settlement post-CAC & bank KYC) |

---

## 2. Exact Cloudflare & Namecheap Connection Steps (One-Time Cutover)

Your Cloudflare DNS zone for **`kismetglobalfoundation.org`** is already created in your Cloudflare account (Zone ID: `3d6ceb48604796c1952a2af39361f69c`) in `pending` state. Nothing changes on your live domain until you complete Step A in Namecheap.

### Step A — Point Namecheap Nameservers to Cloudflare
1. Log in to **Namecheap** → **Domain List** → click **Manage** next to **`kismetglobalfoundation.org`**.
2. Under **Nameservers**, change from *Namecheap BasicDNS* to **Custom DNS**.
3. Enter these exact two Cloudflare nameservers and click the green checkmark to save:
   - **`adi.ns.cloudflare.com`**
   - **`peter.ns.cloudflare.com`**
4. Wait 5–30 minutes for DNS propagation. Cloudflare will automatically mark the `kismetglobalfoundation.org` zone **Active** and issue a free Universal SSL certificate.

### Step B — Attach Your Custom Domain to the Cloudflare Worker
Once Cloudflare marks `kismetglobalfoundation.org` **Active**:
1. Open **Cloudflare Dashboard → Compute (Workers) → Workers & Pages → `kismet-global-foundation` → Settings → Domains & Routes**.
2. Click **Add → Custom Domain** and add:
   - `kismetglobalfoundation.org`
   - `www.kismetglobalfoundation.org`
   Cloudflare automatically creates the DNS records and HTTPS certificates—no manual A/CNAME IP lookups required.
3. *(Optional)* In Cloudflare Dashboard → **SSL/TLS → Overview**, confirm encryption mode is **Full (strict)** and enable **Always Use HTTPS** under **SSL/TLS → Edge Certificates**.

### Step C — Attach Custom Domain `media.kismetglobalfoundation.org` to R2 Bucket `kgf`
The `pub-fdd1955fef434a18ba033d992868f9fa.r2.dev` development URL is rate-limited and not for production. Once the Cloudflare zone is Active:
1. Open **Cloudflare Dashboard → R2 Object Storage → `kgf` → Settings → Public Access → Custom Domains**.
2. Click **Connect Domain** and enter **`media.kismetglobalfoundation.org`**.
3. Cloudflare automatically wires DNS and SSL so uploaded files serve from `https://media.kismetglobalfoundation.org/...` (and files uploaded to `kgf` are ALSO immediately reachable through your Worker at `https://kismetglobalfoundation.org/media/<key>`).

### Step D — Verify `kismetglobalfoundation.org` in Resend & Enable `hello@kismetglobalfoundation.org`
1. **Receive Mail for Free (Cloudflare Email Routing):**
   - In **Cloudflare Dashboard → `kismetglobalfoundation.org` → Email → Email Routing**, click **Get started**.
   - Create custom address **`hello@kismetglobalfoundation.org`** forwarding to your foundation inbox (e.g., `kismetglobalfoundation@gmail.com`).
2. **Send Branded Emails via Resend:**
   - Open **Resend Dashboard → Domains → Add Domain** → enter **`kismetglobalfoundation.org`**.
   - Copy the **SPF (`TXT`)**, **DKIM (`TXT`/`CNAME`)**, and **DMARC (`TXT`)** records Resend provides into **Cloudflare Dashboard → `kismetglobalfoundation.org` → DNS → Records** (set Proxy status to **DNS only** / grey cloud for mail records).
   - Once Resend shows **Verified**, update `RESEND_FROM_EMAIL` to `Kismet Global Foundation <hello@kismetglobalfoundation.org>` and `CONTACT_TO_EMAIL` to `hello@kismetglobalfoundation.org` in GitHub Actions Variables (or local build env) and redeploy.

---

## 3. Daily Publishing Workflow

### Option 1 — Automatic Deploy on GitHub Push (Recommended)
1. In your GitHub repository (**Settings → Secrets and variables → Actions**):
   - Add **Repository Secrets**:
     - `CLOUDFLARE_API_TOKEN` — your scoped Cloudflare API token
     - `CLOUDFLARE_ACCOUNT_ID` — `340e47220869acfdb40db6b4b9918049`
     - `RESEND_API_KEY` — Resend API key (**Full access** permission required so `/api/contact` can both send emails and add newsletter subscribers to the Resend Audience Segment)
     - `NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY` — your public Flutterwave key (if using online checkout)
   - *(Optional)* Add **Repository Variables** to override defaults:
     - `RESEND_FROM_EMAIL` = `Kismet Global Foundation <hello@kismetglobalfoundation.org>`
     - `CONTACT_TO_EMAIL` = `hello@kismetglobalfoundation.org`
     - `RESEND_SEGMENT_ID` = `c71b0959-555d-409e-a6c1-5a75fdeba511` (`Kismet Plain-English Updates`)
     - `CLOUDFLARE_CUSTOM_DOMAINS` = `kismetglobalfoundation.org,www.kismetglobalfoundation.org`
2. Whenever you commit and `git push origin main`, `.github/workflows/cloudflare-deploy.yml` automatically typechecks, builds `.cloudflare/output/v0/`, and deploys to Cloudflare Workers via `cf deploy --prebuilt`.

### Option 2 — Direct Deploy From Your Local Folder (PowerShell)
```powershell
$env:CLOUDFLARE_API_TOKEN = "<your-cloudflare-api-token>"
npm run cf:deploy
```
To test the Cloudflare build without uploading:
```powershell
npm run cf:dry-run
```
To update the encrypted `RESEND_API_KEY` secret on Cloudflare without putting it in Git:
```powershell
# Store temporarily in a gitignored file (e.g. .dev.vars) and upload with cf deploy:
cf deploy --prebuilt --secrets-file .dev.vars
```

### Secondary Mirror — Netlify & Offline Preview
- **Netlify:** Push to GitHub `main` as usual; Netlify uses `netlify.toml` (`npm run build` + `@netlify/plugin-nextjs`) automatically with zero conflicts.
- **Offline Chrome Preview:** Run `npm run export:html` and double-click `OPEN-IN-CHROME.bat`.

---

## 4. Resend MCP Server (Optional IDE Assistant Integration)

If you want your AI assistant to inspect/manage Resend directly via MCP, add the following entry to your Antigravity / IDE MCP settings JSON (outside this repository — never commit API keys into the repo):

```json
{
  "mcpServers": {
    "resend": {
      "serverUrl": "https://mcp.resend.com/mcp"
    }
  }
}
```

---

## 5. Security Rules & Credentials Hygiene

- **NEVER commit** `.env.local`, `.dev.vars`, API tokens, or keys to GitHub (the repo `.gitignore` blocks all `.env*`, `.dev.vars*`, `.cloudflare/`, and secret files).
- **Rotate any API tokens** shared in chat or temporary terminals once setup is verified (Cloudflare API Token, Resend API Key, and GitHub Personal Access Tokens).
- Store runtime secrets ONLY as encrypted **Cloudflare Worker Secrets**, **GitHub Actions Secrets**, or **Netlify Environment Variables**.
