# Kismet Global Foundation — Official Brand Guidelines (v2.0 — Final 2-Mark System)

> **Status:** Approved Final Brand Direction — **2-Mark Institutional Identity System** (**Concept 08 Primary Wordmark** + **Clean Icon B1 `KGF` Monogram**).  
> **Legal Note:** Complete trademark and registry clearance for *Kismet Global Foundation* in target jurisdictions (CAC Nigeria, UK/US/Switzerland as applicable) prior to public trademarked merchandising or large-scale print runs.

---

## 1. Brand Foundation & Positioning

- **Official Name:** Kismet Global Foundation *(short reference after first mention: **Kismet** or **KGF**)*
- **Origin of Name:** *Kismet* means fortune—reclaimed from an accident of birth into a fair, shared start.
- **Vision:** A world in which where you were born no longer decides what you can become.
- **Mission:** Pool the world's generosity to give every person a fair start in life: skills, capital, health, and energy.
- **Primary Tagline:** **Empowering lives, transforming communities**
- **Supporting Copy / Motto:** **Fortune, made fair.** *(retained in supporting web sections, editorial captions, and social posts)*
- **Additional Secondary Lines:** *Every chance, made real.* · *Where chance becomes opportunity.*
- **Positioning Statement:** A pooled, Global South-led fund turning global generosity into practical, measurable opportunity—recycling capital so every dollar works more than once.
- **Core Values:** Fairness · Local First · Evidence · Transparency · Stewardship · Partnership · Courage.

---

## 2. The Two-Mark Logo System (Strictly Unified)

Kismet Global Foundation uses a disciplined **2-mark identity system** anchored by one unmistakable typographic signature: the **sweeping Sovereign Warm Gold rising dawn arc (`#D8A63B`) carved directly into the letter `K`**—never a separate floating arc above a standard `K`, and no secondary circular seals or competing marks.

| Tier | Mark Name | Exact `K` Typography Signature | Files in `public/brand/` | Approved Applications |
| :--- | :--- | :--- | :--- | :--- |
| **Primary Wordmark** | **Concept 08 — Monumental Editorial Wordmark** (`KISMET GLOBAL FOUNDATION`) | The sweeping gold arc **replaces** the upper diagonal arm of the `K`, emerging from the vertical stem and arching over `I` toward `S`. | [kismet-global-foundation-logo.svg](public/brand/kismet-global-foundation-logo.svg) (Light)<br>[kismet-global-foundation-logo-dark.svg](public/brand/kismet-global-foundation-logo-dark.svg) (Dark) | Website header, billboards, annual impact reports, donor pitch decks, press releases, letterhead, canvas totes, polo shirts, summit invitations & lanyards |
| **Compact Monogram & Icon** | **Clean Icon B1 — Editorial `KGF` Monogram** *(no `"FOUNDATION"` text below)* | The sweeping gold arc originates at the **bottom-left serif foot of the `K`**, sweeps cleanly across the stem, and arches over `G` and `F`. | [kismet-kgf-monogram.svg](public/brand/kismet-kgf-monogram.svg) (Light)<br>[kismet-kgf-monogram-dark.svg](public/brand/kismet-kgf-monogram-dark.svg) (Dark)<br>[kismet-symbol.svg](public/brand/kismet-symbol.svg) (Favicon) | Social media avatars (X, Instagram, LinkedIn, WhatsApp, TikTok), website favicon, crewneck tees, caps, linen notebooks, business cards, insulated water flasks, mugs, enamel lapel pins, slide footers |

### Clear Space & Minimum Sizes
- **Clear space:** Maintain unobstructed breathing room around every mark equal to at least **1× the cap-height of the `K`**.
- **Minimum sizes:**
  - **Concept 08 Wordmark:** `160px` wide minimum (`42mm` print). Below `160px`, switch immediately to **Clean Icon B1 (`KGF`)**.
  - **Clean Icon B1 (`KGF`):** `32px` wide minimum (`12mm` print); favicon version renders cleanly down to `16px`.

### Non-Negotiable Logo Guardrails
- **Never** alter the bespoke `K` or place a separate floating arc above a standard serif `K`.
- **Never** add `"FOUNDATION"` or extra taglines underneath **Icon B1 (`KGF`)** (the `F` already stands for Foundation).
- **Never** introduce secondary seals, circular badges, globes, helping hands, hearts, or gradients.
- **Never** place the indigo wordmark over busy photography without a solid `#F6F2EA` parchment panel or `#18244B` midnight indigo scrim.

---

## 3. Color Palette & 60 / 30 / 10 System

Rooted in quiet endowment gravitas with warm human dignity and WCAG 2.1 AA accessibility (`>= 4.5:1` for body text, `>= 3.0:1` for large display).

| Role | Token Name | Color Name | Hex | RGB | Approved Usage |
| :--- | :--- | :--- | :---: | :---: | :--- |
| **60% Ground** | `--kgf-parchment` | Warm Stone Parchment | `#F6F2EA` | `246, 242, 234` | Primary page canvas, print reports, letterhead, tote bags, polos |
| **Pure Surface** | `--kgf-white` | Crisp Ivory White | `#FFFFFF` | `255, 255, 255` | Elevated cards, sticky header, clean data tables |
| **30% Primary Ink** | `--kgf-indigo` | Deep Midnight Indigo | `#18244B` | `24, 36, 75` | Logo ink, headlines, dark hero bands, billboards, apparel & notebooks |
| **Supporting Ink** | `--kgf-slate` | Slate Indigo | `#46516F` | `70, 81, 111` | Body paragraphs, captions, secondary metadata |
| **10% Brand Accent** | `--kgf-gold` | Sovereign Warm Gold | `#D8A63B` | `216, 166, 59` | Sweeping `K` dawn arc, gold foil embossing, embroidery, rules *(never tiny text on light)* |
| **Accessible Gold Ink** | `--kgf-ochre` | Burnished Ochre | `#9A6C13` | `154, 108, 19` | Eyebrow labels & inline gold emphasis on light parchment (`>= 4.5:1`) |
| **Exclusive Donate CTA** | `--kgf-cta` | Terracotta Amber | `#C85A17` | `200, 90, 23` | Reserved **strictly** for primary `Donate / Partner With Us` buttons (`#FFFFFF` text) |
| **Impact Data Accent** | `--kgf-teal` | Deep Savanna Teal | `#1F6E66` | `31, 110, 102` | Verified impact metrics, Clean Energy & Capital Recycling charts |
| **Hairline Border** | `--kgf-rule` | Warm Limestone | `#DDD6C7` | `221, 214, 199` | Editorial dividers, table gridlines, card strokes |

### CSS Design Tokens (Copy-Ready)
```css
:root {
  --kgf-parchment: #F6F2EA;
  --kgf-white: #FFFFFF;
  --kgf-indigo: #18244B;
  --kgf-slate: #46516F;
  --kgf-gold: #D8A63B;
  --kgf-ochre: #9A6C13;
  --kgf-cta: #C85A17;
  --kgf-teal: #1F6E66;
  --kgf-rule: #DDD6C7;
}
```

---

## 4. Typography System

Strictly capped at **3 purposeful font roles**:

| Role | Primary Typeface | Weights | Usage | Fallback Stack |
| :--- | :--- | :--- | :--- | :--- |
| **Editorial Display & Hero Headlines** | **Cormorant Garamond** | `600`, `700` | Hero statements, mission manifestos, billboards, report covers, pull quotes | `Georgia, 'Times New Roman', serif` |
| **UI, Navigation & Section Headings** | **Manrope** | `500`, `600`, `700`, `800` | Navigation, subheadings, buttons, tracked `GLOBAL FOUNDATION` subtitles, tabular KPIs | `'Avenir Next', 'Segoe UI', sans-serif` |
| **Long-Form Body Copy** | **Source Sans 3** | `400`, `500`, `600` | Paragraphs, grant documentation, blog posts, press releases, legal/NDPA pages | `'Segoe UI', Arial, sans-serif` |
| **Data, Grant IDs & Taxonomy Pills** | **IBM Plex Mono** | `500`, `600` | Pillar numbers (`01`–`04`), SDG badges (`SDG 04`), financial figures, dates | `Consolas, monospace` |

---

## 5. Voice, Editorial Language & Documentary Photography

### Anti-Savior Lexicon
- **Say:** *local partners, communities, entrepreneurs, learners, citizens* — **Never say:** *"beneficiaries"*, *"the needy"*, *"we rescue/save"*.
- **Honest Impact:** Always label whether a number is a *pilot target*, *baseline plan*, or *audited result*, and publish what works alongside what doesn't.

### Ultra-Realistic Documentary Photography Standard
- Commission **local photographers** across Lagos, West Africa, and partner regions with documented informed consent.
- Every portrait and field photo must be **100% unretouched and candid**—authentic skin texture, pores, natural sunlight sheen, eye-level dignity, real working/learning environments. Zero airbrushed AI smoothness, zero staged cheque-handovers, and zero pity framing.
- Caption every documentary photo with: **`Location · Local Partner · Context`**.

---

## 6. Real-World Merch, Souvenirs, Print, Billboard & Digital Specs

### Print & Executive Stationery
- **Grid:** 12-column Swiss editorial grid, `24mm` outer margins on A4 reports and letterhead.
- **Letterhead & Annual Impact Report:** Textured warm stone parchment (`#F6F2EA`) with **Concept 08 Light** top-center or cover-center and hairline `#D8A63B` rules.
- **Business Cards (`350–400gsm` soft-touch cotton):** Deep Midnight Indigo (`#18244B`) front stamped in matte gold foil with **Clean Icon B1 (`KGF`)**; Warm Stone Parchment reverse with clean contact typography and small **Concept 08** lockup.

### Apparel & Field Team Collection
- **Crewneck T-Shirt (`#18244B` Deep Midnight Indigo):** Heavyweight `240–260gsm` combed cotton; `68mm` left-chest satin-stitch embroidery of **Clean Icon B1 (`KGF`)** in warm ivory + sovereign gold (`Pantone 872 C` / `#D8A63B`).
- **Tailored Field / Executive Polo (`#F6F2EA` Warm Stone Parchment):** Piqué cotton; `85mm` left-chest fine embroidery of **Concept 08 Wordmark**.
- **Structured Cap (`#18244B` Deep Midnight Indigo):** 6-panel brushed twill; `60mm` centered embroidery of **Clean Icon B1 (`KGF`)** in warm ivory + sovereign gold.
- **Summit Event Lanyard & Delegate Badge:** `20mm` indigo satin ribbon with gold edge trim + matte badge displaying **Concept 08**, role title (`DELEGATE` / `SPEAKER` / `TEAM`), and `"FORTUNE, MADE FAIR."`

### Executive Accessories & Souvenirs Kit
- **Canvas Tote Bag (`12–14oz` Natural Unbleached Cotton):** Unobstructed `200mm` center screen-print of **Concept 08 Wordmark** (indigo + sovereign gold `K`-arc).
- **Hardcover Linen Journal (A5, Deep Midnight Indigo Cloth):** Matte gold-foil stamp of **Clean Icon B1 (`KGF`)** (`65mm` wide).
- **Insulated Stainless Steel Flask (`500ml`, Matte Deep Indigo):** `52mm` precision ivory-and-gold print of **Clean Icon B1 (`KGF`)**.
- **Ceramic Coffee Mug (Warm Stone Matte Glaze):** Deep indigo & sovereign gold kiln-fired **Clean Icon B1 (`KGF`)**.
- **Rectangular Enamel Lapel Pin (`24×15mm`) & Brass Pen:** Die-struck brushed brass frame with recessed deep midnight indigo cloisonné enamel featuring **Clean Icon B1 (`KGF`)** in polished brass/gold.

### Out-of-Home Billboards & Public Launch Signage
- **Split Grid:** **65% Deep Midnight Indigo (`#18244B`)** editorial panel left (`Cormorant Garamond` headline `<= 10 words` + tracked `FORTUNE, MADE FAIR.` + reversed **Concept 08** bottom-left) paired with **35% full-bleed unretouched documentary portrait** right.

### Digital Web & Social Media System
- **Website:** Warm Stone Parchment (`#F6F2EA`) header with **Concept 08 Light**, Deep Midnight Indigo (`#18244B`) hero (`"Empowering lives, transforming communities"` with `"Fortune, made fair."` as supporting section copy), exclusive **Terracotta Amber (`#C85A17`)** primary CTA, and documentary program cards (`Skills to Work`, `Capital Access`, `Healthy Communities`, `Clean Energy`).
- **Social Media Profile Avatar (`@kismetglobalfdn`):** **Clean Icon B1 Dark (`kismet-kgf-monogram-dark.svg`)** — crisp ivory & sovereign gold `KGF` centered with generous breathing room on Deep Midnight Indigo (`#18244B`), legible cleanly inside both square and circular platform crops.
- **Copy-Ready Bios & Launch Post:** See [SOCIAL-MEDIA-KIT.md](SOCIAL-MEDIA-KIT.md).

---

## 7. Pre-Launch Sign-Off Checklist

- [x] Final 2-mark identity locked (**Concept 08 Wordmark** + **Clean Icon B1 `KGF` Monogram**)
- [x] Retired Icon B2 removed from guidelines, visual book, and all mockups
- [x] Sculpted production SVGs (`public/brand/`) and starter website (`src/pages/index.astro`) aligned
- [ ] Board Chair sign-off on Brand Guidelines v2.0
- [ ] Trademark & registry clearance completed for *Kismet Global Foundation*
- [ ] Delete unused legacy files `public/brand/kismet-kgf-seal.svg` and `public/brand/kismet-kgf-seal-dark.svg`
