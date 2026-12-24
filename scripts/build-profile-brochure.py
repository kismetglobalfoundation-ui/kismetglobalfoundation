"""
Kismet Global Foundation — 10-Page Organizational Profile (Soft-Launch Brochure) Generator
---------------------------------------------------------------------------------------
Generates a vector-sharp, clickable, print- & mobile-ready A4 portrait PDF at:
  public/docs/Kismet-Global-Foundation-Organizational-Profile-2026.pdf
and renders PNG page previews into a scratch folder for visual QA.

Easy future maintenance:
  When Board of Trustees members are finalized, add a Trustee section here and re-run:
    python scripts/build-profile-brochure.py
"""

from __future__ import annotations

import base64
import hashlib
import os
from pathlib import Path
from PIL import Image, ImageOps
import pymupdf
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT_PDF = ROOT / "public" / "docs" / "Kismet-Global-Foundation-Organizational-Profile-2026.pdf"
PREVIEW_DIR = Path(
    r"C:\Users\USER\.gemini\antigravity\brain\368224e9-bbd7-43b0-8dec-c5bcb9ee9104\scratch\brochure_preview"
)
ASSETS_DIR = PREVIEW_DIR / "assets"
HTML_OUT = PREVIEW_DIR / "brochure.html"


def img_to_data_uri(
    rel_path: str,
    max_dim: int = 1600,
    quality: int = 86,
    crop_box_norm: tuple[float, float, float, float] | None = None,
) -> str:
    """Resize/optimize photo to local scratch asset file so HTML stays lightweight & renders all 10 pages reliably."""
    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    full_path = ROOT / rel_path
    sig = hashlib.md5(f"{rel_path}:{max_dim}:{quality}:{crop_box_norm}".encode()).hexdigest()[:10]
    out_file = ASSETS_DIR / f"{full_path.stem}_{sig}.jpg"
    with Image.open(full_path) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        w, h = im.size
        if crop_box_norm is not None:
            l, t, r, b = crop_box_norm
            im = im.crop((int(w * l), int(h * t), int(w * r), int(h * b)))
            w, h = im.size
        if max(w, h) > max_dim:
            scale = max_dim / float(max(w, h))
            im = im.resize((int(w * scale), int(h * scale)), Image.Resampling.LANCZOS)
        im.save(out_file, format="JPEG", quality=quality, optimize=True, progressive=True)
    return f"assets/{out_file.name}"


def svg_to_data_uri(rel_path: str) -> str:
    raw = (ROOT / rel_path).read_bytes()
    b64 = base64.b64encode(raw).decode("ascii")
    return f"data:image/svg+xml;base64,{b64}"


def font_to_data_uri(rel_path: str) -> str:
    return (ROOT / rel_path).resolve().as_uri()


def build_html() -> str:
    # Fonts
    f_cormorant_norm = font_to_data_uri("src/assets/fonts/cormorant-garamond-latin-normal.woff2")
    f_cormorant_ital = font_to_data_uri("src/assets/fonts/cormorant-garamond-latin-italic.woff2")
    f_manrope = font_to_data_uri("src/assets/fonts/manrope-latin-variable.woff2")
    f_source = font_to_data_uri("src/assets/fonts/source-sans-3-latin-variable.woff2")
    f_mono_500 = font_to_data_uri("src/assets/fonts/ibm-plex-mono-latin-500.woff2")
    f_mono_600 = font_to_data_uri("src/assets/fonts/ibm-plex-mono-latin-600.woff2")

    # Brand SVG Marks
    logo_dark = svg_to_data_uri("public/brand/kismet-global-foundation-logo-dark.svg")
    monogram_light = svg_to_data_uri("public/brand/kismet-kgf-monogram.svg")

    # Verified Nigerian & Real KGF Photography
    p_cover = img_to_data_uri("src/assets/media/pexels/storyCelebration.jpg", 1600, 86)
    p_obinna_welcome = img_to_data_uri(
        "src/assets/media/brochure/obinna-welcome-portrait.jpg",
        1300,
        88,
    )
    p_values_bg = img_to_data_uri("src/assets/media/pexels/communityGathering.jpg", 1400, 82)
    p_skills = img_to_data_uri("src/assets/media/pexels/skillsToWork.jpg", 1400, 86)
    p_market = img_to_data_uri("src/assets/media/pexels/newsRel3.jpg", 1400, 86)
    p_classroom = img_to_data_uri("src/assets/media/pexels/galHome1.jpg", 1500, 86)
    p_dec23_out = img_to_data_uri("src/assets/media/field/dec23-group-outside.jpg", 1400, 88)
    p_dec23_in = img_to_data_uri("src/assets/media/field/dec23-indoor-residents-supplies.jpg", 1400, 88)
    p_lagos_bridge = img_to_data_uri("src/assets/media/pexels/blogParallax.jpg", 1600, 86)
    p_obinna_suit = img_to_data_uri(
        "src/assets/media/team/obinna-ezeala.jpg",
        900,
        90,
        crop_box_norm=(0.28, 0.03, 0.72, 0.47),
    )
    p_alfred = img_to_data_uri("src/assets/media/team/alfred-williams.jpg", 900, 90)

    # Studio Flat 2D Vector Editorial Illustrations (2 completely distinct scenes, zero duplicates)
    p_flat_journey = img_to_data_uri(
        "src/assets/media/brochure/flat-2d-journey-banner.jpg",
        1600,
        92,
        crop_box_norm=(0.0, 0.15, 1.0, 0.91),
    )
    p_flat_corps = img_to_data_uri(
        "src/assets/media/brochure/flat-2d-volunteer-corps.jpg",
        1600,
        92,
        crop_box_norm=(0.04, 0.13, 0.96, 0.92),
    )

    # Reusable interior page footer (echoing Chude & Ego folio style)
    def footer(page_num: int) -> str:
        return f"""
        <footer class="folio">
          <div class="folio-left">
            <span class="folio-num">{page_num:02d}</span>
            <span class="folio-bar"></span>
            <img src="{monogram_light}" alt="KGF" class="folio-mark" />
            <span class="folio-org">Kismet Global<br/>Foundation</span>
          </div>
          <div class="folio-right">
            <div class="folio-doc">Organizational Profile</div>
            <a href="https://kismetglobalfoundation.org" class="folio-url">www.kismetglobalfoundation.org</a>
          </div>
        </footer>
        """

    # Reusable faint corner watermark arcs (echoing Chude & Ego interior framing)
    watermarks = """
      <svg class="wm-tl" viewBox="0 0 260 260" fill="none" aria-hidden="true">
        <circle cx="48" cy="48" r="146" stroke="#C85A17" stroke-opacity="0.085" stroke-width="34" />
      </svg>
      <svg class="wm-br" viewBox="0 0 320 320" fill="none" aria-hidden="true">
        <path d="M160 24L202 108L294 122L227 188L243 280L160 236L77 280L93 188L26 122L118 108L160 24Z"
              stroke="#1F6E66" stroke-opacity="0.055" stroke-width="26" stroke-linejoin="round"/>
      </svg>
    """

    # Embed crisp studio flat 2D illustrations (matching exact reference aesthetic, zero duplicates)
    flat_2d_path_html = f'<img src="{p_flat_journey}" alt="Flat 2D illustration of Nigerian learners reading, raising a milestone flag, and checking off goals along a green path" class="flat-banner-img" />'
    flat_2d_corps_html = f'<img src="{p_flat_corps}" alt="Flat 2D illustration of Kismet Volunteer Corps members sharing care boxes, mentoring on a laptop, and mobilizing community support" class="flat-corps-img" />'

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>Kismet Global Foundation — Organizational Profile (2026)</title>
<style>
  @font-face {{
    font-family: 'Cormorant Garamond';
    src: url('{f_cormorant_norm}') format('woff2');
    font-weight: 400 700;
    font-style: normal;
  }}
  @font-face {{
    font-family: 'Cormorant Garamond';
    src: url('{f_cormorant_ital}') format('woff2');
    font-weight: 400 700;
    font-style: italic;
  }}
  @font-face {{
    font-family: 'Manrope';
    src: url('{f_manrope}') format('woff2');
    font-weight: 400 800;
    font-style: normal;
  }}
  @font-face {{
    font-family: 'Source Sans 3';
    src: url('{f_source}') format('woff2');
    font-weight: 400 700;
    font-style: normal;
  }}
  @font-face {{
    font-family: 'IBM Plex Mono';
    src: url('{f_mono_500}') format('woff2');
    font-weight: 500;
    font-style: normal;
  }}
  @font-face {{
    font-family: 'IBM Plex Mono';
    src: url('{f_mono_600}') format('woff2');
    font-weight: 600;
    font-style: normal;
  }}

  :root {{
    --indigo: #18244B;
    --indigo-deep: #101936;
    --parchment: #F6F2EA;
    --canvas: #FCFBF8;
    --white: #FFFFFF;
    --slate: #46516F;
    --ink: #243052;
    --gold: #D8A63B;
    --ochre: #9A6C13;
    --teal: #1F6E66;
    --terracotta: #C85A17;
    --rule: #DDD6C7;
    --tint-teal: #E7F2EF;
    --tint-gold: #FAF1DC;
    --tint-terra: #F9E9DF;
    --tint-indigo: #E6EAF4;
  }}

  @page {{
    size: A4 portrait;
    margin: 0;
  }}

  * {{
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }}

  body {{
    font-family: 'Source Sans 3', sans-serif;
    color: var(--ink);
    background: #ddd;
  }}

  a {{
    color: inherit;
    text-decoration: none;
  }}

  .page {{
    width: 210mm;
    height: 297mm;
    position: relative;
    overflow: hidden;
    background: var(--canvas);
    page-break-after: always;
    break-after: page;
  }}

  .page:last-child {{
    page-break-after: auto;
    break-after: auto;
  }}

  .wm-tl {{
    position: absolute;
    top: -18mm;
    left: -18mm;
    width: 72mm;
    height: 72mm;
    pointer-events: none;
    z-index: 0;
  }}

  .wm-br {{
    position: absolute;
    bottom: 6mm;
    right: -12mm;
    width: 82mm;
    height: 82mm;
    pointer-events: none;
    z-index: 0;
  }}

  .inner {{
    position: relative;
    z-index: 2;
    padding: 15mm 16mm 22mm 16mm;
    height: 100%;
    display: flex;
    flex-direction: column;
  }}

  .page-title {{
    font-family: 'Manrope', sans-serif;
    font-size: 30pt;
    font-weight: 800;
    color: var(--indigo);
    letter-spacing: -0.025em;
    line-height: 1.08;
  }}

  .page-subtitle {{
    font-family: 'Manrope', sans-serif;
    font-size: 13pt;
    font-weight: 700;
    color: var(--teal);
    margin-top: 2.5mm;
  }}

  .eyebrow {{
    font-family: 'IBM Plex Mono', monospace;
    font-size: 7.5pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--ochre);
  }}

  .folio {{
    position: absolute;
    left: 16mm;
    right: 16mm;
    bottom: 8.5mm;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 2.5mm;
    border-top: 0.6pt solid rgba(221, 214, 199, 0.75);
  }}

  .folio-left {{
    display: flex;
    align-items: center;
    gap: 3mm;
  }}

  .folio-num {{
    font-family: 'Manrope', sans-serif;
    font-size: 8.5pt;
    font-weight: 800;
    color: var(--indigo);
  }}

  .folio-bar {{
    width: 1.5pt;
    height: 6.5mm;
    background: var(--terracotta);
    border-radius: 2px;
  }}

  .folio-mark {{
    height: 6.5mm;
    width: auto;
  }}

  .folio-org {{
    font-family: 'Manrope', sans-serif;
    font-size: 6.8pt;
    font-weight: 700;
    line-height: 1.18;
    color: var(--indigo);
  }}

  .folio-right {{
    text-align: right;
  }}

  .folio-doc {{
    font-family: 'Manrope', sans-serif;
    font-size: 7.5pt;
    font-weight: 800;
    color: var(--indigo);
  }}

  .folio-url {{
    font-family: 'IBM Plex Mono', monospace;
    font-size: 6.8pt;
    color: var(--teal);
  }}

  .sdg-pill {{
    display: inline-block;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 7.4pt;
    font-weight: 600;
    color: var(--teal);
    background: var(--tint-teal);
    border: 0.6pt solid rgba(31, 110, 102, 0.22);
    border-radius: 999px;
    padding: 1.1mm 2.8mm;
  }}

  /* ================= PAGE 1: COVER ================= */
  .page-cover {{
    background: var(--indigo);
    color: var(--parchment);
  }}

  .cover-top {{
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    padding: 15mm 16mm 0 16mm;
    position: relative;
    z-index: 3;
  }}

  .cover-logo {{
    height: 14.5mm;
    width: auto;
  }}

  .cover-kicker {{
    text-align: right;
    font-family: 'Manrope', sans-serif;
    font-size: 10pt;
    font-weight: 800;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--gold);
    line-height: 1.3;
  }}

  .cover-kicker span {{
    display: block;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 7.5pt;
    color: rgba(246, 242, 234, 0.72);
    letter-spacing: 0.14em;
    margin-top: 1mm;
  }}

  .cover-center {{
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 9mm;
    height: 176mm;
    z-index: 2;
  }}

  .cover-hex-svg {{
    width: 186mm;
    height: 176mm;
  }}

  .cover-bottom {{
    position: absolute;
    left: 16mm;
    right: 16mm;
    bottom: 14mm;
    z-index: 4;
    display: flex;
    flex-direction: column;
    gap: 5mm;
  }}

  .cover-tagline {{
    font-family: 'Cormorant Garamond', serif;
    font-size: 31pt;
    font-weight: 700;
    font-style: italic;
    line-height: 1.04;
    color: var(--parchment);
    max-width: 145mm;
  }}

  .cover-tagline em {{
    color: var(--gold);
    font-style: italic;
  }}

  .cover-meta-row {{
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 4mm;
    border-top: 0.7pt solid rgba(246, 242, 234, 0.22);
  }}

  .cover-url {{
    font-family: 'IBM Plex Mono', monospace;
    font-size: 9pt;
    letter-spacing: 0.06em;
    color: rgba(246, 242, 234, 0.9);
  }}

  .cover-loc {{
    font-family: 'Manrope', sans-serif;
    font-size: 8.5pt;
    font-weight: 700;
    color: var(--gold);
    letter-spacing: 0.05em;
  }}

  /* ================= PAGE 2: CONTENTS ================= */
  .toc-grid {{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 6.5mm;
    margin-top: 8mm;
  }}

  .toc-tile {{
    padding: 5.5mm 5.5mm;
    min-height: 36mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    border-radius: 26px 20px 28px 18px / 20px 28px 18px 26px;
  }}

  .toc-tile.t-peach {{ background: #F8DFCE; }}
  .toc-tile.t-indigo {{ background: #DCE2F2; }}
  .toc-tile.t-mint {{ background: #D3EAE2; }}
  .toc-tile.t-gold {{ background: #F1C453; }}
  .toc-tile.t-sky {{ background: #D4ECF0; }}
  .toc-tile.t-sand {{ background: #EFE6D3; }}

  .toc-num {{
    font-family: 'Manrope', sans-serif;
    font-size: 16pt;
    font-weight: 800;
    color: var(--indigo);
  }}

  .toc-label {{
    font-family: 'Manrope', sans-serif;
    font-size: 10.6pt;
    font-weight: 800;
    text-transform: uppercase;
    line-height: 1.24;
    color: #101936;
    letter-spacing: 0.015em;
  }}

  .toc-sub {{
    font-size: 9pt;
    color: #2E3A59;
    margin-top: 1.2mm;
    line-height: 1.32;
  }}

  .toc-illustration-card {{
    margin-top: auto;
    background: #F5F1E8;
    border: 0.8pt solid var(--rule);
    border-radius: 18px;
    padding: 4mm 0 0 0;
    overflow: hidden;
  }}

  .flat-banner-img {{
    width: 100%;
    height: auto;
    display: block;
  }}

  /* ================= PAGE 3: WHO WE ARE & WELCOME ================= */
  .founder-hero-wrap {{
    position: relative;
    margin-top: 6mm;
  }}

  .founder-photo-box {{
    width: 100%;
    height: 89mm;
    border-radius: 18px;
    overflow: hidden;
    position: relative;
    background: var(--indigo);
  }}

  .founder-photo-box img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 24%;
  }}

  .founder-quote-card {{
    position: relative;
    margin-top: -10mm;
    margin-right: 12mm;
    background: #DCEEE9;
    border-radius: 18px;
    padding: 5.5mm 7.5mm;
    z-index: 3;
    border-left: 4pt solid var(--teal);
  }}

  .founder-quote-text {{
    font-family: 'Cormorant Garamond', serif;
    font-size: 16.5pt;
    font-weight: 700;
    font-style: italic;
    color: var(--indigo);
    line-height: 1.26;
  }}

  .founder-quote-author {{
    font-family: 'Manrope', sans-serif;
    font-size: 9.5pt;
    font-weight: 800;
    color: var(--teal);
    margin-top: 2mm;
  }}

  .corner-doodle {{
    position: absolute;
    pointer-events: none;
    z-index: 4;
  }}

  .two-col-prose {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6.5mm;
    margin-top: 6mm;
    font-size: 10.9pt;
    line-height: 1.52;
    color: var(--ink);
  }}

  .two-col-prose p + p {{
    margin-top: 3mm;
  }}

  .prose-kicker {{
    font-family: 'Manrope', sans-serif;
    font-size: 11.4pt;
    font-weight: 800;
    color: var(--indigo);
    margin-bottom: 1.8mm;
  }}

  /* ================= PAGE 4: VISION, MISSION & VALUES ================= */
  .vm-grid {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5.5mm;
    margin-top: 6mm;
  }}

  .vm-card {{
    border-radius: 16px;
    padding: 5.5mm 6.5mm;
  }}

  .vm-card.vision {{
    background: var(--tint-teal);
    border: 0.7pt solid rgba(31, 110, 102, 0.2);
  }}

  .vm-card.mission {{
    background: var(--tint-gold);
    border: 0.7pt solid rgba(216, 166, 59, 0.35);
  }}

  .vm-card h3 {{
    font-family: 'Manrope', sans-serif;
    font-size: 9pt;
    font-weight: 800;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--teal);
    margin-bottom: 2mm;
  }}

  .vm-card.mission h3 {{
    color: var(--ochre);
  }}

  .vm-card p {{
    font-family: 'Cormorant Garamond', serif;
    font-size: 16pt;
    font-weight: 700;
    line-height: 1.22;
    color: var(--indigo);
  }}

  .sdg-strip-box {{
    margin-top: 4.5mm;
    background: var(--parchment);
    border: 0.7pt solid var(--rule);
    border-radius: 14px;
    padding: 4mm 5.5mm;
  }}

  .sdg-strip-box p {{
    font-size: 9.8pt;
    color: var(--slate);
    line-height: 1.44;
    margin-bottom: 2.5mm;
  }}

  .sdg-pills-row {{
    display: flex;
    flex-wrap: wrap;
    gap: 2mm;
  }}

  .values-dark-card {{
    margin-top: 6mm;
    flex: 1;
    border-radius: 20px;
    position: relative;
    overflow: hidden;
    padding: 8mm 8.5mm;
    color: var(--parchment);
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}

  .values-bg-img {{
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.24;
    z-index: 0;
  }}

  .values-overlay {{
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(16, 25, 54, 0.94) 0%, rgba(24, 36, 75, 0.88) 52%, rgba(31, 110, 102, 0.88) 100%);
    z-index: 1;
  }}

  .values-content {{
    position: relative;
    z-index: 2;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}

  .values-grid {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6.5mm 8mm;
    margin-top: 4mm;
  }}

  .val-item {{
    display: flex;
    gap: 3.5mm;
    align-items: flex-start;
  }}

  .val-icon {{
    width: 9.5mm;
    height: 9.5mm;
    flex-shrink: 0;
  }}

  .val-item h4 {{
    font-family: 'Manrope', sans-serif;
    font-size: 10.3pt;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 1.5mm;
  }}

  .val-item p {{
    font-size: 10pt;
    line-height: 1.48;
    color: rgba(246, 242, 234, 0.93);
  }}

  /* ================= PAGE 5: FLAGSHIP SPOTLIGHT ================= */
  .dual-photo-row {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5mm;
    margin-top: 5mm;
    position: relative;
  }}

  .photo-card-rounded {{
    border-radius: 16px;
    overflow: hidden;
    position: relative;
    height: 52mm;
    background: var(--indigo);
  }}

  .photo-card-rounded img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }}

  .photo-tag {{
    position: absolute;
    bottom: 2.5mm;
    left: 2.5mm;
    background: rgba(16, 25, 54, 0.86);
    color: var(--parchment);
    font-family: 'IBM Plex Mono', monospace;
    font-size: 7.2pt;
    font-weight: 600;
    padding: 1.2mm 3mm;
    border-radius: 999px;
  }}

  .challenge-solution-grid {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5mm;
    margin-top: 5mm;
  }}

  .soft-panel {{
    border-radius: 16px;
    padding: 5mm 5.5mm;
    background: var(--tint-teal);
  }}

  .soft-panel.warm {{
    background: var(--tint-gold);
  }}

  .soft-panel h3 {{
    font-family: 'Manrope', sans-serif;
    font-size: 11.4pt;
    font-weight: 800;
    color: var(--indigo);
    margin-bottom: 1.8mm;
  }}

  .soft-panel p {{
    font-size: 10.1pt;
    line-height: 1.48;
    color: var(--ink);
  }}

  .journey-band {{
    margin-top: 5mm;
    background: var(--parchment);
    border: 0.8pt solid var(--rule);
    border-radius: 18px;
    padding: 5.5mm 6mm;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}

  .steps-3 {{
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4mm;
    margin-top: 3.5mm;
  }}

  .step-box {{
    background: var(--white);
    border: 0.7pt solid var(--rule);
    border-radius: 14px;
    padding: 4.2mm 4.2mm;
    display: flex;
    flex-direction: column;
    gap: 1.8mm;
  }}

  .step-num {{
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 8mm;
    height: 8mm;
    border-radius: 999px;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 8.8pt;
    font-weight: 600;
    color: var(--white);
  }}

  .step-box h4 {{
    font-family: 'Manrope', sans-serif;
    font-size: 10.6pt;
    font-weight: 800;
    color: var(--indigo);
    line-height: 1.22;
  }}

  .step-box p {{
    font-size: 9.5pt;
    line-height: 1.42;
    color: var(--slate);
  }}

  /* ================= PAGE 6: SIX PILLARS ================= */
  .banner-photo-wide {{
    margin-top: 4.5mm;
    height: 44mm;
    border-radius: 16px;
    overflow: hidden;
    position: relative;
  }}

  .banner-photo-wide img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 14%;
  }}

  .pillars-grid {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4.2mm;
    margin-top: 4.5mm;
  }}

  .pillar-card {{
    border-radius: 14px;
    padding: 4.5mm 5mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.8mm;
  }}

  .pillar-card.c1 {{ background: var(--tint-teal); }}
  .pillar-card.c2 {{ background: var(--tint-gold); }}
  .pillar-card.c3 {{ background: var(--tint-indigo); }}
  .pillar-card.c4 {{ background: var(--tint-teal); }}
  .pillar-card.c5 {{ background: var(--tint-terra); }}
  .pillar-card.c6 {{ background: var(--tint-indigo); }}

  .pillar-head {{
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2mm;
  }}

  .pillar-num {{
    font-family: 'IBM Plex Mono', monospace;
    font-size: 8pt;
    font-weight: 600;
    color: var(--ochre);
  }}

  .pillar-card h3 {{
    font-family: 'Manrope', sans-serif;
    font-size: 11.4pt;
    font-weight: 800;
    color: var(--indigo);
    margin-top: 0.5mm;
  }}

  .pillar-card p {{
    font-size: 9.6pt;
    line-height: 1.4;
    color: var(--ink);
  }}

  .arms-bar {{
    margin-top: 4.5mm;
    background: var(--indigo);
    color: var(--parchment);
    border-radius: 14px;
    padding: 4.5mm 5.5mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5mm;
  }}

  .arms-bar h4 {{
    font-family: 'Manrope', sans-serif;
    font-size: 10.6pt;
    font-weight: 800;
    color: var(--gold);
    margin-bottom: 1mm;
  }}

  .arms-bar p {{
    font-size: 9.4pt;
    line-height: 1.42;
    color: rgba(246, 242, 234, 0.92);
  }}

  /* ================= PAGE 7: IMPACT DASHBOARD & DEC 23 ================= */
  .live-badge {{
    display: inline-flex;
    align-items: center;
    gap: 2mm;
    background: var(--tint-teal);
    border: 0.7pt solid rgba(31, 110, 102, 0.3);
    color: var(--teal);
    font-family: 'IBM Plex Mono', monospace;
    font-size: 7.2pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    padding: 1.3mm 3.5mm;
    border-radius: 999px;
  }}

  .live-dot {{
    width: 2.2mm;
    height: 2.2mm;
    border-radius: 999px;
    background: var(--teal);
    display: inline-block;
  }}

  .dec23-photos {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4.5mm;
    margin-top: 4.5mm;
  }}

  .dec23-frame {{
    border-radius: 14px;
    overflow: hidden;
    background: var(--indigo-deep);
    border: 0.7pt solid var(--rule);
    display: flex;
    flex-direction: column;
  }}

  .dec23-frame img {{
    width: 100%;
    height: 56mm;
    object-fit: cover;
    display: block;
  }}

  .dec23-cap {{
    background: var(--indigo-deep);
    color: rgba(246, 242, 234, 0.92);
    font-size: 7.6pt;
    font-family: 'Manrope', sans-serif;
    font-weight: 600;
    padding: 2mm 3.2mm;
    min-height: 9.5mm;
    display: flex;
    align-items: center;
  }}

  .verified-stats-4 {{
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 3.5mm;
    margin-top: 4mm;
  }}

  .v-stat {{
    background: var(--parchment);
    border: 0.7pt solid var(--rule);
    border-radius: 12px;
    padding: 3.5mm 3.5mm;
  }}

  .v-stat .num {{
    font-family: 'Manrope', sans-serif;
    font-size: 14pt;
    font-weight: 800;
    color: var(--indigo);
    line-height: 1.1;
  }}

  .v-stat .lbl {{
    font-family: 'IBM Plex Mono', monospace;
    font-size: 7pt;
    font-weight: 600;
    text-transform: uppercase;
    color: var(--teal);
    margin-top: 1.2mm;
  }}

  .dec23-note {{
    margin-top: 3.5mm;
    font-size: 9.6pt;
    line-height: 1.46;
    color: var(--ink);
    background: var(--white);
    border: 0.7pt solid var(--rule);
    border-radius: 12px;
    padding: 3.5mm 4.5mm;
  }}

  .targets-divider {{
    margin-top: 4.5mm;
    background: var(--indigo-deep);
    color: var(--gold);
    border-radius: 10px 10px 0 0;
    padding: 2.4mm 4.5mm;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: 'IBM Plex Mono', monospace;
    font-size: 7.5pt;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }}

  .targets-divider span:last-child {{
    font-family: 'Source Sans 3', sans-serif;
    text-transform: none;
    letter-spacing: 0;
    color: rgba(246, 242, 234, 0.84);
    font-weight: 400;
    font-size: 8.5pt;
  }}

  .targets-grid {{
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    border-radius: 0 0 12px 12px;
    overflow: hidden;
  }}

  .t-block {{
    padding: 4.2mm 4mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 1.8mm;
  }}

  .t-block .big {{
    font-family: 'Manrope', sans-serif;
    font-size: 15.5pt;
    font-weight: 800;
    line-height: 1;
  }}

  .t-block .tag {{
    font-family: 'IBM Plex Mono', monospace;
    font-size: 6.8pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    opacity: 0.94;
  }}

  .t-block .desc {{
    font-size: 8.5pt;
    line-height: 1.35;
    opacity: 0.92;
  }}

  .alloc-bar-wrap {{
    margin-top: 4mm;
    background: var(--parchment);
    border: 0.7pt solid var(--rule);
    border-radius: 12px;
    padding: 3.5mm 4.5mm;
  }}

  .alloc-bar {{
    display: flex;
    height: 4.5mm;
    border-radius: 999px;
    overflow: hidden;
    margin: 2mm 0;
  }}

  .alloc-legend {{
    display: flex;
    justify-content: space-between;
    font-size: 8.5pt;
    font-family: 'Manrope', sans-serif;
    font-weight: 700;
    color: var(--indigo);
  }}

  /* ================= PAGE 8: COMMITMENT & LEADERSHIP ================= */
  .commit-spread {{
    position: relative;
    margin-top: 4.5mm;
    height: 106mm;
  }}

  .commit-photo {{
    position: absolute;
    left: 0;
    right: 0;
    top: 20mm;
    height: 62mm;
    border-radius: 16px;
    overflow: hidden;
    z-index: 1;
  }}

  .commit-photo img {{
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 50% 45%;
  }}

  .commit-card-top {{
    position: absolute;
    top: 0;
    left: 4mm;
    width: 112mm;
    background: var(--teal);
    color: var(--white);
    border-radius: 15px;
    padding: 4.5mm 6mm;
    z-index: 3;
    box-shadow: 0 8px 20px rgba(16, 25, 54, 0.16);
  }}

  .commit-card-bot {{
    position: absolute;
    bottom: 0;
    right: 4mm;
    width: 116mm;
    background: var(--indigo);
    color: var(--parchment);
    border-radius: 15px;
    padding: 4.5mm 6mm;
    z-index: 3;
    box-shadow: 0 8px 20px rgba(16, 25, 54, 0.22);
  }}

  .commit-card-top h3, .commit-card-bot h3 {{
    font-family: 'Manrope', sans-serif;
    font-size: 11.2pt;
    font-weight: 800;
    margin-bottom: 1.8mm;
  }}

  .commit-card-bot h3 {{
    color: var(--gold);
  }}

  .commit-card-top ol, .commit-card-bot ol {{
    padding-left: 4.4mm;
    font-size: 9.4pt;
    line-height: 1.42;
  }}

  .leadership-section {{
    margin-top: 7mm;
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 5.5mm;
  }}

  .leaders-grid {{
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 5.5mm;
    margin-top: 3mm;
  }}

  .leader-card {{
    background: var(--white);
    border: 0.8pt solid var(--rule);
    border-radius: 16px;
    padding: 4.8mm;
    display: flex;
    gap: 3.8mm;
    align-items: flex-start;
  }}

  /* Chude & Ego signature organic terracotta portrait ring */
  .organic-ring {{
    width: 24mm;
    height: 24mm;
    flex-shrink: 0;
    background: var(--terracotta);
    border-radius: 53% 47% 48% 52% / 48% 55% 45% 52%;
    padding: 2mm;
    display: flex;
    align-items: center;
    justify-content: center;
  }}

  .organic-ring img {{
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
  }}

  .leader-name {{
    font-family: 'Manrope', sans-serif;
    font-size: 11.2pt;
    font-weight: 800;
    color: var(--ochre);
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }}

  .leader-role {{
    font-family: 'Manrope', sans-serif;
    font-size: 8.8pt;
    font-weight: 700;
    color: var(--indigo);
    margin-bottom: 1.6mm;
  }}

  .leader-bio {{
    font-size: 9pt;
    line-height: 1.4;
    color: var(--slate);
  }}

  .gov-strip {{
    margin-top: 4mm;
    background: var(--parchment);
    border: 0.7pt solid var(--rule);
    border-radius: 14px;
    padding: 4mm 5.5mm;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4mm;
  }}

  .gov-pill-item strong {{
    display: block;
    font-family: 'Manrope', sans-serif;
    font-size: 9.5pt;
    font-weight: 800;
    color: var(--indigo);
  }}

  .gov-pill-item span {{
    font-size: 8.5pt;
    color: var(--slate);
    line-height: 1.35;
  }}

  /* ================= PAGE 9: COLLABORATE & VOLUNTEER CORPS ================= */
  .collab-stack {{
    display: flex;
    flex-direction: column;
    gap: 4.5mm;
    margin-top: 5mm;
  }}

  .collab-card {{
    background: var(--tint-teal);
    border-radius: 16px;
    padding: 5mm 6mm;
    display: grid;
    grid-template-columns: 36mm 1fr;
    gap: 5mm;
    align-items: center;
  }}

  .collab-card.featured {{
    background: var(--tint-gold);
    border: 1pt solid rgba(216, 166, 59, 0.55);
  }}

  .collab-card.alt {{
    background: var(--tint-indigo);
  }}

  .collab-left {{
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 2.8mm;
  }}

  .collab-pill {{
    display: inline-block;
    border: 1.4pt solid var(--indigo);
    color: var(--indigo);
    background: var(--white);
    font-family: 'Manrope', sans-serif;
    font-size: 8pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 1.6mm 4.5mm;
    border-radius: 999px;
    text-align: center;
  }}

  .collab-card.featured .collab-pill {{
    background: var(--indigo);
    color: var(--gold);
  }}

  .collab-right h3 {{
    font-family: 'Manrope', sans-serif;
    font-size: 11.8pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: var(--teal);
    margin-bottom: 1.4mm;
  }}

  .collab-card.featured .collab-right h3 {{
    color: var(--indigo);
  }}

  .collab-right p {{
    font-size: 9.8pt;
    line-height: 1.44;
    color: var(--ink);
  }}

  .corps-mini-tags {{
    display: flex;
    flex-wrap: wrap;
    gap: 1.8mm;
    margin-top: 2mm;
  }}

  .corps-mini-tags span {{
    background: var(--white);
    border: 0.6pt solid rgba(24, 36, 75, 0.18);
    border-radius: 999px;
    padding: 0.9mm 2.8mm;
    font-family: 'Manrope', sans-serif;
    font-size: 7.8pt;
    font-weight: 700;
    color: var(--indigo);
  }}

  .flat-corps-wrap {{
    margin-top: auto;
    padding-top: 2.5mm;
    display: flex;
    justify-content: center;
  }}

  .flat-corps-img {{
    width: 100%;
    height: 59mm;
    object-fit: contain;
    display: block;
    mix-blend-mode: multiply;
  }}

  /* ================= PAGE 10: BACK COVER ================= */
  .page-back {{
    background: var(--indigo);
    color: var(--parchment);
  }}

  .back-shapes {{
    position: absolute;
    top: 0;
    right: 0;
    width: 118mm;
    height: 297mm;
    pointer-events: none;
    z-index: 1;
  }}

  .back-inner {{
    position: relative;
    z-index: 3;
    height: 100%;
    padding: 18mm 18mm 20mm 18mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }}

  .back-statement {{
    max-width: 112mm;
    margin-top: 18mm;
  }}

  .back-statement h2 {{
    font-family: 'Cormorant Garamond', serif;
    font-size: 36pt;
    font-weight: 700;
    font-style: italic;
    line-height: 1.04;
    color: var(--parchment);
  }}

  .back-statement h2 em {{
    color: var(--gold);
  }}

  .back-statement p {{
    margin-top: 5mm;
    font-size: 12pt;
    line-height: 1.55;
    color: rgba(246, 242, 234, 0.86);
  }}

  .contact-block {{
    max-width: 105mm;
    display: flex;
    flex-direction: column;
    gap: 5.5mm;
  }}

  .contact-lead {{
    font-family: 'IBM Plex Mono', monospace;
    font-size: 8.5pt;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: var(--gold);
  }}

  .contact-org {{
    font-family: 'Manrope', sans-serif;
    font-size: 14pt;
    font-weight: 800;
    color: var(--white);
    margin-top: 1.5mm;
  }}

  .contact-list {{
    display: flex;
    flex-direction: column;
    gap: 2.8mm;
    font-size: 10.6pt;
    color: rgba(246, 242, 234, 0.94);
  }}

  .contact-row {{
    display: flex;
    align-items: center;
    gap: 3mm;
  }}

  .contact-row svg {{
    width: 4.5mm;
    height: 4.5mm;
    flex-shrink: 0;
  }}

  .socials-list {{
    display: grid;
    grid-template-columns: auto auto;
    justify-content: start;
    gap: 2.4mm 5mm;
    padding-top: 4mm;
    border-top: 0.7pt solid rgba(246, 242, 234, 0.2);
    font-family: 'IBM Plex Mono', monospace;
    font-size: 7.8pt;
    color: rgba(246, 242, 234, 0.88);
    white-space: nowrap;
  }}
</style>
</head>
<body>

<!-- ==================== PAGE 1: COVER ==================== -->
<section class="page page-cover">
  <div class="cover-top">
    <img src="{logo_dark}" alt="Kismet Global Foundation" class="cover-logo" />
    <div class="cover-kicker">
      Organizational<br/>Profile
      <span>Launch Overview · 2026</span>
    </div>
  </div>

  <div class="cover-center">
    <svg class="cover-hex-svg" viewBox="0 0 560 530" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="cover-organic-mask">
          <path d="M150 54 C 218 44, 342 44, 410 56 C 446 62, 466 86, 484 128 C 504 176, 524 224, 522 268 C 520 314, 496 364, 474 412 C 456 452, 434 474, 396 480 C 330 490, 224 490, 156 478 C 120 472, 98 448, 80 408 C 58 360, 38 310, 40 264 C 42 218, 66 168, 88 122 C 106 82, 120 58, 150 54 Z"/>
        </clipPath>
      </defs>

      <!-- Outer organic Savanna Teal frame (matching Chude & Ego chunky flat cover surround) -->
      <path d="M132 30 C 212 18, 354 18, 432 32 C 474 40, 498 68, 518 118 C 542 174, 558 228, 556 274 C 554 324, 526 382, 502 436 C 482 480, 456 504, 412 510 C 336 522, 214 522, 136 508 C 94 500, 68 474, 48 428 C 24 374, 4 318, 6 268 C 8 218, 36 160, 60 108 C 80 64, 98 36, 132 30 Z"
            fill="#1F6E66"/>

      <!-- Real joyful Nigerian photography clipped cleanly inside organic polygon -->
      <image href="{p_cover}" x="24" y="34" width="516" height="466" preserveAspectRatio="xMidYMid slice" clip-path="url(#cover-organic-mask)"/>

      <!-- Chunky flat 2D Sovereign Gold open star (top-right overlap) -->
      <path d="M446 18 L468 68 L522 72 L480 106 L494 158 L446 128 L398 158 L412 106 L370 72 L424 68 Z"
            stroke="#D8A63B" stroke-width="18" stroke-linejoin="round" fill="none"/>

      <!-- Chunky flat 2D Terracotta ring (bottom-right overlap) -->
      <circle cx="448" cy="482" r="34" stroke="#C85A17" stroke-width="15" fill="none"/>

      <!-- Small flat 2D Gold spark diamond (left accent) -->
      <polygon points="36,120 48,136 36,152 24,136" fill="#D8A63B"/>
    </svg>
  </div>

  <div class="cover-bottom">
    <h1 class="cover-tagline">
      Empowering lives,<br/><em>transforming communities.</em>
    </h1>
    <div class="cover-meta-row">
      <a href="https://kismetglobalfoundation.org" class="cover-url">www.kismetglobalfoundation.org</a>
      <span class="cover-loc">LAGOS, NIGERIA · AFRICA &amp; THE GLOBAL SOUTH</span>
    </div>
  </div>
</section>

<!-- ==================== PAGE 2: CONTENTS ==================== -->
<section class="page">
  {watermarks}
  <div class="inner">
    <p class="eyebrow">Kismet Global Foundation · 2026</p>
    <h2 class="page-title" style="margin-top: 2mm;">Contents</h2>
    <p class="page-subtitle">A practical overview of our mission, pillars, inaugural outreach, and how to join.</p>

    <div class="toc-grid">
      <div class="toc-tile t-peach">
        <div class="toc-num">03</div>
        <div>
          <div class="toc-label">Who We Are &amp; Welcome</div>
          <div class="toc-sub">Founder’s note &amp; grassroots origin</div>
        </div>
      </div>

      <div class="toc-tile t-indigo">
        <div class="toc-num">04</div>
        <div>
          <div class="toc-label">Vision, Mission &amp; Values</div>
          <div class="toc-sub">UN SDG alignment &amp; core principles</div>
        </div>
      </div>

      <div class="toc-tile t-mint">
        <div class="toc-num">05</div>
        <div>
          <div class="toc-label">Flagship Focus</div>
          <div class="toc-sub">Skills to Work &amp; Capital Access</div>
        </div>
      </div>

      <div class="toc-tile t-gold">
        <div class="toc-num">06</div>
        <div>
          <div class="toc-label">Six Core Pillars</div>
          <div class="toc-sub">Connected tracks &amp; Kismet Lab</div>
        </div>
      </div>

      <div class="toc-tile t-sky">
        <div class="toc-num">07</div>
        <div>
          <div class="toc-label">Inaugural Impact</div>
          <div class="toc-sub">Dec 23 Lekki outreach &amp; targets</div>
        </div>
      </div>

      <div class="toc-tile t-peach">
        <div class="toc-num">08</div>
        <div>
          <div class="toc-label">Commitment &amp; Leadership</div>
          <div class="toc-sub">Founding team &amp; governance charter</div>
        </div>
      </div>

      <div class="toc-tile t-mint">
        <div class="toc-num">09</div>
        <div>
          <div class="toc-label">Volunteer Corps &amp; Collaborate</div>
          <div class="toc-sub">Serve, partner, donate, or apply</div>
        </div>
      </div>

      <div class="toc-tile t-indigo">
        <div class="toc-num">10</div>
        <div>
          <div class="toc-label">Contact &amp; Connect</div>
          <div class="toc-sub">Lagos desk &amp; official channels</div>
        </div>
      </div>

      <div class="toc-tile t-sand">
        <div class="toc-num" style="color: var(--teal);">UN SDGs</div>
        <div>
          <div class="toc-label">Africa &amp; Global South</div>
          <div class="toc-sub">Empowering lives, transforming communities</div>
        </div>
      </div>
    </div>

    <div class="toc-illustration-card">
      <div style="display:flex; justify-content:space-between; align-items:center; padding:0 5.5mm 1mm 5.5mm;">
        <span class="eyebrow" style="color:var(--teal);">OUR JOURNEY IN MOTION</span>
        <span style="font-family:'Manrope',sans-serif; font-size:8.4pt; font-weight:700; color:var(--indigo);">Learn · Equip · Empower · Transform</span>
      </div>
      {flat_2d_path_html}
    </div>
  </div>
  {footer(2)}
</section>

<!-- ==================== PAGE 3: WHO WE ARE & FOUNDER'S WELCOME ==================== -->
<section class="page">
  {watermarks}
  <div class="inner">
    <h2 class="page-title">Who We Are</h2>
    <p class="page-subtitle">Empowering lives, transforming communities.</p>

    <div class="founder-hero-wrap">
      <div class="founder-photo-box">
        <img src="{p_obinna_welcome}" alt="Founder Obinna Ezeala" />
      </div>

      <!-- Distinct flat 2D vector corner accent (arc + gold spark, distinct from cover star) -->
      <svg class="corner-doodle" style="top: -6mm; right: -4mm; width: 26mm; height: 26mm;" viewBox="0 0 110 110" fill="none">
        <path d="M22 46 A34 34 0 0 1 88 46" stroke="#1F6E66" stroke-width="9" stroke-linecap="round"/>
        <path d="M36 46 A20 20 0 0 1 74 46" stroke="#D8A63B" stroke-width="8" stroke-linecap="round"/>
        <polygon points="84,64 95,78 84,92 73,78" fill="#C85A17"/>
      </svg>

      <div class="founder-quote-card">
        <p class="founder-quote-text">
          &ldquo;Talent and ambition are already everywhere across Nigeria and Africa. What is missing is a fair start—practical skills, fair funding, dependable clinics, and clean power.&rdquo;
        </p>
        <p class="founder-quote-author">— Obinna Ezeala · Founder, Kismet Global Foundation</p>
      </div>
    </div>

    <div class="two-col-prose">
      <div>
        <div class="prose-kicker">Founder’s Welcome</div>
        <p>
          Welcome to Kismet Global Foundation. Headquartered in Lagos, Nigeria, we are launching with a clear purpose: to stand beside communities across Africa and the Global South as they turn everyday potential into steady livelihoods, healthier homes, and lasting dignity.
        </p>
        <p>
          Across our neighborhoods, young graduates seek real workshop experience, market women carry viable businesses held back by steep borrowing costs, and clinics battle daily power gaps. We are launching now because waiting helps no one—and lasting change starts when practical backing meets local determination.
        </p>
      </div>
      <div>
        <div class="prose-kicker">Our Grassroots Origin</div>
        <p>
          Kismet did not begin in a distant conference room. Before launching this foundation, Obinna Ezeala spent years volunteering in local outreach initiatives out of genuine care for community—serving as NYSC President to lead public health campaigns and neighborhood cleaning drives, and working inside impact organizations to learn what truly lasts.
        </p>
        <p>
          On December 23, 2026, we marked our public unveiling directly with community care in Lekki, Lagos. Today, we invite partners, supporters, and volunteers everywhere to build this next chapter with us.
        </p>
      </div>
    </div>
  </div>
  {footer(3)}
</section>

<!-- ==================== PAGE 4: VISION, MISSION, UN SDGS & VALUES ==================== -->
<section class="page">
  {watermarks}
  <div class="inner">
    <h2 class="page-title">Vision, Mission &amp; Values</h2>
    <p class="page-subtitle">Rooted in Lagos. Aligned with the UN Sustainable Development Goals.</p>

    <div class="vm-grid">
      <div class="vm-card vision">
        <h3>Our Vision</h3>
        <p>Where you were born should never decide what you can become.</p>
      </div>
      <div class="vm-card mission">
        <h3>Our Mission</h3>
        <p>We give people a fair start: real skills, fair funding, good clinics, and clean power.</p>
      </div>
    </div>

    <div class="sdg-strip-box">
      <p>
        <strong style="color:var(--indigo);">Aligned with the United Nations Sustainable Development Goals (SDGs):</strong>
        Rather than treating poverty, unemployment, ill health, and energy access separately, our six community pillars connect practical local work in Nigeria and Africa directly to global development priorities.
      </p>
      <div class="sdg-pills-row">
        <span class="sdg-pill">SDG 1 · No Poverty</span>
        <span class="sdg-pill">SDG 2 · Zero Hunger</span>
        <span class="sdg-pill">SDG 3 · Good Health</span>
        <span class="sdg-pill">SDG 4 · Quality Education</span>
        <span class="sdg-pill">SDG 5 · Gender Equality</span>
        <span class="sdg-pill">SDG 7 · Clean Energy</span>
        <span class="sdg-pill">SDG 8 · Decent Work</span>
        <span class="sdg-pill">SDG 13 · Climate Action</span>
        <span class="sdg-pill">SDG 16 · Strong Institutions</span>
        <span class="sdg-pill">SDG 17 · Partnerships</span>
      </div>
    </div>

    <!-- Ref Page 7 Signature Dark Tonal Overlay 2x2 Values Card -->
    <div class="values-dark-card">
      <img src="{p_values_bg}" alt="Community gathering in Nigeria" class="values-bg-img" />
      <div class="values-overlay"></div>
      <div class="values-content">
        <div>
          <p class="eyebrow" style="color: var(--gold);">What Guides Every Decision</p>
          <h3 style="font-family:'Manrope',sans-serif; font-size: 18pt; font-weight:800; color:#F6F2EA; margin-top:1mm;">Our Four Core Values</h3>
        </div>

        <div class="values-grid">
          <div class="val-item">
            <svg class="val-icon" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="11" r="5" stroke="#D8A63B" stroke-width="2.4"/>
              <path d="M8 29 C8 22, 28 22, 28 29" stroke="#D8A63B" stroke-width="2.4" stroke-linecap="round"/>
              <path d="M18 2 V5 M10 5 L12 7 M26 5 L24 7" stroke="#D8A63B" stroke-width="2" stroke-linecap="round"/>
            </svg>
            <div>
              <h4>Dignity First</h4>
              <p>We work alongside learners, traders, caregivers, and families at eye level. Support strengthens human agency—never spectacle or pity.</p>
            </div>
          </div>

          <div class="val-item">
            <svg class="val-icon" viewBox="0 0 36 36" fill="none">
              <rect x="6" y="6" width="24" height="24" rx="5" stroke="#D8A63B" stroke-width="2.4"/>
              <path d="M12 18 L16 22 L25 13" stroke="#D8A63B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <div>
              <h4>Open Accountability</h4>
              <p>We separate verified outreach from Year-One targets and publish clear records, governance rules, and external audits openly for anyone to inspect.</p>
            </div>
          </div>

          <div class="val-item">
            <svg class="val-icon" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="12" stroke="#D8A63B" stroke-width="2.4"/>
              <path d="M12 18 H24 M18 12 V24" stroke="#D8A63B" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
            <div>
              <h4>Local Leadership</h4>
              <p>Decisions stay close to lived realities. Our Board Charter reserves at least 60% of seats for leaders from Africa and the Global South.</p>
            </div>
          </div>

          <div class="val-item">
            <svg class="val-icon" viewBox="0 0 36 36" fill="none">
              <path d="M26 14 A10 10 0 1 0 28 20" stroke="#D8A63B" stroke-width="2.4" stroke-linecap="round"/>
              <path d="M22 14 H27 V9" stroke="#D8A63B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <div>
              <h4>Capital That Loops</h4>
              <p>We pair grants with recyclable fair-term credit guarantees so repaid small-business capital stays inside the pool to back the next family.</p>
            </div>
          </div>
        </div>

        <div style="padding-top:3.5mm; border-top:0.6pt solid rgba(246,242,234,0.2); display:flex; justify-content:space-between; align-items:center;">
          <span style="font-family:'Cormorant Garamond',serif; font-size:13pt; font-style:italic; color:var(--gold);">Empowering lives, transforming communities.</span>
          <span style="font-family:'IBM Plex Mono',monospace; font-size:7pt; color:rgba(246,242,234,0.75);">50%+ WOMEN &amp; GIRLS COMMITMENT</span>
        </div>
      </div>
    </div>
  </div>
  {footer(4)}
</section>

<!-- ==================== PAGE 5: FLAGSHIP SPOTLIGHT ==================== -->
<section class="page">
  {watermarks}
  <div class="inner">
    <p class="eyebrow">Flagship Program Spotlight</p>
    <h2 class="page-title" style="margin-top:1.5mm;">Skills to Work &amp; Capital Access</h2>
    <p class="page-subtitle">Bridging the gap from learning a skill to earning a steady livelihood.</p>

    <div class="dual-photo-row">
      <div class="photo-card-rounded">
        <img src="{p_skills}" alt="Young Nigerian developer in digital training" />
        <span class="photo-tag">01 · SKILLS TO WORK · SDG 4 &amp; 8</span>
      </div>
      <div class="photo-card-rounded">
        <img src="{p_market}" alt="Nigerian market woman selling fresh produce in Lagos" />
        <span class="photo-tag">02 · CAPITAL ACCESS · SDG 1, 5 &amp; 8</span>
      </div>
      <!-- Flat 2D corner accent (top-right, clear of badges) -->
      <svg class="corner-doodle" style="top: -6mm; right: -4mm; width: 22mm; height: 22mm;" viewBox="0 0 90 90" fill="none">
        <circle cx="34" cy="34" r="18" stroke="#1F6E66" stroke-width="7"/>
        <circle cx="56" cy="56" r="16" stroke="#C85A17" stroke-width="7"/>
      </svg>
    </div>

    <div class="challenge-solution-grid">
      <div class="soft-panel">
        <h3>The Real-World Challenge</h3>
        <p>
          Across Nigeria, millions of driven young adults finish school with paper certificates that rarely translate straight into a paid workshop bench or digital team. At the same time, capable market traders, tailors, and artisans run healthy neighborhood shops yet struggle to expand because conventional loans carry steep interest rates and rigid collateral rules.
        </p>
      </div>
      <div class="soft-panel warm">
        <h3>Our Flagship Solution</h3>
        <p>
          We attack both barriers together. <strong>Skills to Work</strong> co-designs short, hands-on digital and trade cohorts directly with hiring employers—covering tuition, starter toolkits, and transport stipends. <strong>Capital Access</strong> backs vetted local microfinance and cooperative lenders with first-loss credit guarantees so women-led shops access fair working capital.
        </p>
      </div>
    </div>

    <div class="journey-band">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <div>
          <p class="eyebrow" style="color:var(--teal);">How It Works</p>
          <h3 style="font-family:'Manrope',sans-serif; font-size:13pt; font-weight:800; color:var(--indigo); margin-top:1mm;">Three Practical Steps to Lasting Livelihoods</h3>
        </div>
        <span class="sdg-pill">50%+ Reserved for Women &amp; Girls</span>
      </div>

      <div class="steps-3">
        <div class="step-box">
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <span class="step-num" style="background: var(--teal);">01</span>
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
              <rect x="4" y="6" width="20" height="14" rx="3" fill="#E7F2EF" stroke="#1F6E66" stroke-width="2"/>
              <path d="M10 23 H18" stroke="#1F6E66" stroke-width="2.2" stroke-linecap="round"/>
            </svg>
          </div>
          <h4>Practical Training &amp; Fair Capital</h4>
          <p>Short, employer-designed digital, solar, and trade cohorts—paired with fair-term credit guarantees for active small shops.</p>
        </div>

        <div class="step-box">
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <span class="step-num" style="background: var(--gold); color: var(--indigo);">02</span>
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="9" fill="#FAF1DC" stroke="#9A6C13" stroke-width="2"/>
              <path d="M10 14 L13 17 L19 11" stroke="#9A6C13" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h4>Mentorship &amp; Starter Tools</h4>
          <p>Every learner receives real starter toolkits and safe transport stipends; shop owners gain practical bookkeeping and digital payment habits.</p>
        </div>

        <div class="step-box">
          <div style="display:flex; align-items:center; justify-content:space-between;">
            <span class="step-num" style="background: var(--terracotta);">03</span>
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
              <path d="M6 20 L12 14 L16 17 L23 9" stroke="#C85A17" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M18 9 H23 V14" stroke="#C85A17" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </div>
          <h4>Paid Work &amp; Recycling Growth</h4>
          <p>Graduates step into paid apprenticeships or enterprise launches, while repaid guarantee funds stay inside the pool to back the next business.</p>
        </div>
      </div>

      <p style="font-size:9.2pt; color:var(--slate); margin-top:3mm;">
        <strong style="color:var(--indigo);">Target Capital Architecture:</strong> Anchored by our Year-One goal of a <strong>$5M founding credit-guarantee pool</strong> inside Kismet Capital, ensuring every gift multiplies locally.
      </p>
    </div>
  </div>
  {footer(5)}
</section>

<!-- ==================== PAGE 6: SIX CORE PILLARS ==================== -->
<section class="page">
  {watermarks}
  <div class="inner">
    <h2 class="page-title">Six Connected Pillars</h2>
    <p class="page-subtitle">Solving everyday barriers side by side—backed by open learning.</p>

    <div class="banner-photo-wide">
      <img src="{p_classroom}" alt="Nigerian youth learning technology and hardware skills together" />
      <span class="photo-tag">PRACTICAL CAPACITY BUILDING · NIGERIA &amp; AFRICA</span>
    </div>

    <div class="pillars-grid">
      <div class="pillar-card c1">
        <div>
          <div class="pillar-head">
            <span class="pillar-num">PILLAR 01</span>
            <span class="sdg-pill">SDG 4 · 5 · 8</span>
          </div>
          <h3>Skills to Work</h3>
          <p>Free digital and vocational training, starter toolkits, and pathways into paid apprenticeships co-designed with local employers.</p>
        </div>
      </div>

      <div class="pillar-card c2">
        <div>
          <div class="pillar-head">
            <span class="pillar-num">PILLAR 02</span>
            <span class="sdg-pill">SDG 1 · 5 · 8 · 10</span>
          </div>
          <h3>Capital Access</h3>
          <p>First-loss credit guarantees and recyclable local capital helping market traders, makers, and women-led shops grow on fair terms.</p>
        </div>
      </div>

      <div class="pillar-card c3">
        <div>
          <div class="pillar-head">
            <span class="pillar-num">PILLAR 03</span>
            <span class="sdg-pill">SDG 3 · 6</span>
          </div>
          <h3>Healthy Communities</h3>
          <p>Stronger neighborhood primary clinics, maternal and newborn care essentials, community health workers, and solar-powered clean water.</p>
        </div>
      </div>

      <div class="pillar-card c4">
        <div>
          <div class="pillar-head">
            <span class="pillar-num">PILLAR 04</span>
            <span class="sdg-pill">SDG 7 · 13</span>
          </div>
          <h3>Clean Energy &amp; Resilience</h3>
          <p>Decentralized solar power replacing costly petrol generators for clinics, cold rooms, schools, and workshops—with local youth green jobs.</p>
        </div>
      </div>

      <div class="pillar-card c5">
        <div>
          <div class="pillar-head">
            <span class="pillar-num">PILLAR 05</span>
            <span class="sdg-pill">SDG 2 · 12</span>
          </div>
          <h3>Food &amp; Nutrition</h3>
          <p>Buying fresh produce directly from nearby smallholder farmers for school and family meals, paired with solar-cooled produce storage.</p>
        </div>
      </div>

      <div class="pillar-card c6">
        <div>
          <div class="pillar-head">
            <span class="pillar-num">PILLAR 06</span>
            <span class="sdg-pill">SDG 1 · 2 · 17</span>
          </div>
          <h3>Community Relief &amp; Giveaways</h3>
          <p>Respectful, direct distribution of staple food and household essentials alongside local institutions during moments of immediate need.</p>
        </div>
      </div>
    </div>

    <div class="arms-bar">
      <div>
        <h4>07 Kismet Lab &amp; 08 Open Window (Capped ≤ 15% of Annual Spend)</h4>
        <p><strong>Kismet Lab</strong> evaluates what works and shares open guides so communities save years of trial and error. <strong>Open Window</strong> provides fast seed grants for promising neighborhood-led ideas.</p>
      </div>
      <span class="sdg-pill" style="background:rgba(216,166,59,0.16); color:var(--gold); border-color:rgba(216,166,59,0.4); white-space:nowrap;">SDG 9 · 16 · 17</span>
    </div>
  </div>
  {footer(6)}
</section>

<!-- ==================== PAGE 7: INAUGURAL OUTREACH & IMPACT DASHBOARD ==================== -->
<section class="page">
  {watermarks}
  <div class="inner">
    <div style="display:flex; justify-content:space-between; align-items:flex-end; gap:4mm;">
      <div>
        <span class="live-badge"><span class="live-dot"></span> Verified Outreach Ledger · Live Record</span>
        <h2 class="page-title" style="margin-top:2mm; font-size:26pt;">Inaugural Action &amp; Impact</h2>
      </div>
      <span class="sdg-pill">SDG 1 · SDG 2 · SDG 17</span>
    </div>

    <div class="dec23-photos">
      <div class="dec23-frame">
        <img src="{p_dec23_out}" alt="Founder Obinna Ezeala, KGF team, and residents beneath the orphanage banner" style="object-position: 50% 12%;" />
        <div class="dec23-cap">Dec 23, 2026 · Sri Sathya Sai Global Council Orphanage, Lekki, Lagos</div>
      </div>
      <div class="dec23-frame">
        <img src="{p_dec23_in}" alt="Obinna Ezeala with orphanage residents and donated food supplies" style="object-position: 50% 30%;" />
        <div class="dec23-cap">Handover of rice, Indomie cartons, vegetable oil &amp; essentials with residents</div>
      </div>
    </div>

    <div class="verified-stats-4">
      <div class="v-stat">
        <div class="num">1</div>
        <div class="lbl">Verified Outreach</div>
      </div>
      <div class="v-stat">
        <div class="num">~10 + Staff</div>
        <div class="lbl">Residents &amp; Staff</div>
      </div>
      <div class="v-stat">
        <div class="num">~4 Bags</div>
        <div class="lbl">Rice Provided</div>
      </div>
      <div class="v-stat">
        <div class="num">~8 Cartons</div>
        <div class="lbl">Indomie, Oil &amp; More</div>
      </div>
    </div>

    <div class="dec23-note">
      <strong style="color:var(--indigo);">December 23, 2026 — Inaugural Lekki Charity Outreach:</strong>
      Led by Founder Obinna Ezeala and the Kismet outreach team at <em>Sri Sathya Sai Global Council National Headquarters &amp; Orphanage</em> (1-3 Sathya Sai Close, Lekki Expressway, Lekki, Lagos). Provisions delivered directly to orphanage staff and approximately 10 residents included approximately 4 bags of rice, 8 cartons of Indomie instant noodles, vegetable oil, and other everyday essentials.
    </div>

    <!-- Strictly Separated Year-One Targets -->
    <div class="targets-divider">
      <span>Year-One Founding Targets</span>
      <span>Kept strictly separate from verified outreach above</span>
    </div>
    <div class="targets-grid">
      <div class="t-block" style="background: var(--teal); color: var(--parchment);">
        <div class="big">133,000+</div>
        <div class="tag">Year-One Reach Target</div>
        <div class="desc">Target learners, traders, and families reached across core pillars.</div>
      </div>
      <div class="t-block" style="background: var(--gold); color: var(--indigo);">
        <div class="big">$5M–$25M</div>
        <div class="tag">Founding Fund Target</div>
        <div class="desc">Multi-year grants and recyclable capital pool commitments.</div>
      </div>
      <div class="t-block" style="background: var(--indigo); color: var(--parchment);">
        <div class="big">50%+</div>
        <div class="tag">Women &amp; Girls</div>
        <div class="desc">Minimum share of training seats and business backing for women.</div>
      </div>
      <div class="t-block" style="background: #EFEAE0; color: var(--indigo);">
        <div class="big">60%+</div>
        <div class="tag">Local Board Charter</div>
        <div class="desc">Global South Board majority with 20% single-donor cap.</div>
      </div>
    </div>

    <div class="alloc-bar-wrap">
      <div style="display:flex; justify-content:space-between; align-items:center;">
        <span class="eyebrow" style="color:var(--teal);">Target Fund Architecture (100% Accounted For)</span>
        <span style="font-size:7.6pt; color:var(--slate);">Annual external audits published openly</span>
      </div>
      <div class="alloc-bar">
        <div style="width:60%; background:var(--teal);"></div>
        <div style="width:25%; background:var(--indigo);"></div>
        <div style="width:15%; background:var(--gold);"></div>
      </div>
      <div class="alloc-legend">
        <span>60% Core Program Pillars</span>
        <span>25% Core Endowment Bedrock</span>
        <span>15% Kismet Lab &amp; Open Window</span>
      </div>
    </div>
  </div>
  {footer(7)}
</section>

<!-- ==================== PAGE 8: COMMITMENT, LEADERSHIP & GOVERNANCE ==================== -->
<section class="page">
  {watermarks}
  <div class="inner">
    <h2 class="page-title">Commitment &amp; Leadership</h2>
    <p class="page-subtitle">Accountable to communities first—built as an enduring institution.</p>

    <!-- Ref Page 11 Signature Layered Photo Commitment Spread -->
    <div class="commit-spread">
      <div class="commit-card-top">
        <h3>To Partner Communities</h3>
        <ol>
          <li>Work alongside communities—never above them.</li>
          <li>Safeguard the dignity and consent of every person we serve.</li>
          <li>Back practical local ideas and trusted neighborhood partners.</li>
        </ol>
      </div>

      <div class="commit-photo">
        <img src="{p_lagos_bridge}" alt="Vibrant daily life on a busy Lagos pedestrian bridge" />
      </div>

      <div class="commit-card-bot">
        <h3>To Supporters &amp; Open Accountability</h3>
        <ol>
          <li>Strict 20% cap on any single donor to protect independence.</li>
          <li>Verified records kept strictly separate from Year-One targets.</li>
          <li>Open annual audits and honest updates—wins and lessons alike.</li>
        </ol>
      </div>
    </div>

    <!-- Founding Leadership (Chude & Ego organic terracotta portrait rings — zero placeholder trustees) -->
    <div class="leadership-section">
      <div>
        <p class="eyebrow" style="color:var(--teal);">Founding Leadership · Lagos Headquarters</p>
        <div class="leaders-grid">
          <div class="leader-card">
            <div class="organic-ring">
              <img src="{p_obinna_suit}" alt="Obinna Ezeala, Founder" style="object-position: 50% 8%;" />
            </div>
            <div>
              <div class="leader-name">Obinna Ezeala</div>
              <div class="leader-role">Founder · Strategy &amp; Governance</div>
              <p class="leader-bio">
                Philanthropist, researcher, and Founder &amp; Lead Researcher at Renalytica specializing in finance, AI, fintech, and corporate governance. Former NYSC President with years of hands-on Nigerian community health and outreach leadership.
              </p>
            </div>
          </div>

          <div class="leader-card">
            <div class="organic-ring">
              <img src="{p_alfred}" alt="Alfred Williams, CTO" style="object-position: 50% 10%;" />
            </div>
            <div>
              <div class="leader-name">Alfred Williams</div>
              <div class="leader-role">Chief Technology Officer (CTO)</div>
              <p class="leader-bio">
                Digital strategist, technologist, writer, and CTO at Renalytica with 5+ years across education training, media, communications, and web architecture. Leads Kismet’s digital systems, open-records platform, and public storytelling.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div class="gov-strip">
        <div class="gov-pill-item">
          <strong>60%+ Global South Board</strong>
          <span>Chartered for local proximity with an Independent Chair structure.</span>
        </div>
        <div class="gov-pill-item">
          <strong>20% Single-Donor Cap</strong>
          <span>Guarantees mission independence across every funding cycle.</span>
        </div>
        <div class="gov-pill-item">
          <strong>Lagos Support Desk</strong>
          <span>Dedicated local team coordinating outreach, partners, and open records.</span>
        </div>
      </div>
    </div>
  </div>
  {footer(8)}
</section>

<!-- ==================== PAGE 9: COLLABORATE & VOLUNTEER CORPS ==================== -->
<section class="page">
  {watermarks}
  <div class="inner">
    <h2 class="page-title">Get Involved</h2>
    <p class="page-subtitle">Four direct ways to build fair starts alongside our communities.</p>

    <div class="collab-stack">
      <!-- Featured: The Kismet Volunteer Corps -->
      <div class="collab-card featured">
        <div class="collab-left">
          <svg width="42" height="42" viewBox="0 0 44 44" fill="none">
            <circle cx="15" cy="14" r="5" stroke="#C85A17" stroke-width="2.5"/>
            <circle cx="29" cy="14" r="5" stroke="#C85A17" stroke-width="2.5"/>
            <path d="M6 34 C6 26, 22 26, 22 34 M22 34 C22 26, 38 26, 38 34" stroke="#C85A17" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
          <a href="https://kismetglobalfoundation.org/join#volunteer-corps" class="collab-pill">Join Corps</a>
        </div>
        <div class="collab-right">
          <h3>The Kismet Volunteer Corps</h3>
          <p>
            Turning willingness to serve into organized, lasting community impact. Students, professionals, and community advocates serve in structured cohorts (starting from 4 hours/month) through a clear <strong>Learn · Serve · Lead</strong> progression with a verified <strong>Certificate of Service</strong>.
          </p>
          <div class="corps-mini-tags">
            <span>Community Outreach Teams</span>
            <span>Skill-Based Fellows</span>
            <span>Community Ambassadors</span>
          </div>
        </div>
      </div>

      <!-- Partner & Co-Fund -->
      <div class="collab-card">
        <div class="collab-left">
          <svg width="42" height="42" viewBox="0 0 44 44" fill="none">
            <circle cx="16" cy="22" r="9.5" stroke="#C85A17" stroke-width="2.5"/>
            <circle cx="28" cy="22" r="9.5" stroke="#1F6E66" stroke-width="2.5"/>
          </svg>
          <a href="https://kismetglobalfoundation.org/partner" class="collab-pill">Partner</a>
        </div>
        <div class="collab-right">
          <h3>Partner &amp; Co-Fund</h3>
          <p>
            We collaborate with Nigerian and African vocational schools, clinics, microfinance cooperatives, solar teams, corporate sponsors, and diaspora giving circles to co-design and scale high-trust local programs.
          </p>
        </div>
      </div>

      <!-- Support a Fair Start -->
      <div class="collab-card alt">
        <div class="collab-left">
          <svg width="40" height="40" viewBox="0 0 44 44" fill="none">
            <circle cx="22" cy="22" r="14" stroke="#C85A17" stroke-width="2.5"/>
            <path d="M17 26 V18 L27 26 V18 M15 21 H29 M15 24 H29" stroke="#C85A17" stroke-width="2.1" stroke-linecap="round"/>
          </svg>
          <a href="https://kismetglobalfoundation.org/donate" class="collab-pill">Donate</a>
        </div>
        <div class="collab-right">
          <h3>Support a Fair Start</h3>
          <p>
            Back direct community grants or recyclable fair-capital pools in NGN, USD, GBP, or EUR. Every founding supporter receives clear annual reporting—protected by our 20% single-donor independence cap.
          </p>
        </div>
      </div>

      <!-- Apply Free -->
      <div class="collab-card">
        <div class="collab-left">
          <svg width="40" height="40" viewBox="0 0 44 44" fill="none">
            <rect x="10" y="7" width="24" height="30" rx="4" stroke="#C85A17" stroke-width="2.5"/>
            <path d="M16 17 H28 M16 23 H28 M16 29 H23" stroke="#C85A17" stroke-width="2.4" stroke-linecap="round"/>
          </svg>
          <a href="https://kismetglobalfoundation.org/apply" class="collab-pill">Apply Free</a>
        </div>
        <div class="collab-right">
          <h3>Join Our First Cohorts (100% Free)</h3>
          <p>
            Kismet Global Foundation never charges application fees. Register early interest for Skills to Work cohorts, small-business Capital Access support, or Open Window neighborhood grants directly on our website.
          </p>
        </div>
      </div>
    </div>

    <div class="flat-corps-wrap">
      {flat_2d_corps_html}
    </div>
  </div>
  {footer(9)}
</section>

<!-- ==================== PAGE 10: BACK COVER ==================== -->
<section class="page page-back">
  <!-- Oversized bold flat 2D vector shapes bleeding off right edge (Ref p. 27) -->
  <svg class="back-shapes" viewBox="0 0 360 900" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <rect x="210" y="-40" width="180" height="190" rx="34" transform="rotate(14 210 -40)" stroke="#2E4788" stroke-width="24"/>
    <path d="M235 230 C 290 190, 355 210, 385 255 M245 268 C 295 250, 350 268, 388 308 M255 312 C 300 315, 345 340, 382 378"
          stroke="#C85A17" stroke-width="22" stroke-linecap="round"/>
    <path d="M166 376 L194 442 L266 448 L210 492 L228 562 L166 522 L104 562 L122 492 L66 448 L138 442 Z"
          stroke="#D8A63B" stroke-width="24" stroke-linejoin="round"/>
    <rect x="242" y="458" width="150" height="156" rx="32" transform="rotate(11 242 458)" stroke="#E3C7A6" stroke-width="22" stroke-opacity="0.82"/>
    <ellipse cx="220" cy="768" rx="115" ry="70" transform="rotate(-24 220 768)" stroke="#1F6E66" stroke-width="24"/>
    <ellipse cx="220" cy="768" rx="115" ry="70" transform="rotate(34 220 768)" stroke="#1F6E66" stroke-width="24"/>
  </svg>

  <div class="back-inner">
    <div>
      <img src="{logo_dark}" alt="Kismet Global Foundation" style="height: 14mm; width: auto;" />
      <div class="back-statement">
        <h2>Empowering lives,<br/><em>transforming communities.</em></h2>
        <p>
          Aligned with the United Nations Sustainable Development Goals for Africa and the Global South.
        </p>
      </div>
    </div>

    <div class="contact-block">
      <div>
        <div class="contact-lead">For Enquiries, Partnerships &amp; Volunteer Corps</div>
        <div class="contact-org">Kismet Global Foundation</div>
      </div>

      <div class="contact-list">
        <div class="contact-row">
          <svg viewBox="0 0 24 24" fill="none"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" stroke="#D8A63B" stroke-width="2"/><circle cx="12" cy="9.5" r="2.2" stroke="#D8A63B" stroke-width="2"/></svg>
          <span>Lagos, Nigeria — Serving Africa &amp; the Global South</span>
        </div>
        <div class="contact-row">
          <svg viewBox="0 0 24 24" fill="none"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" stroke="#D8A63B" stroke-width="2" stroke-linejoin="round"/></svg>
          <a href="tel:+2348137538723">+234 813 753 8723 (Phone &amp; WhatsApp)</a>
        </div>
        <div class="contact-row">
          <svg viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="14" rx="2" stroke="#D8A63B" stroke-width="2"/><path d="M3 7l9 6 9-6" stroke="#D8A63B" stroke-width="2"/></svg>
          <a href="mailto:hello@kismetglobalfoundation.org">hello@kismetglobalfoundation.org</a>
        </div>
        <div class="contact-row">
          <svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke="#D8A63B" stroke-width="2"/><path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" stroke="#D8A63B" stroke-width="1.8"/></svg>
          <a href="https://kismetglobalfoundation.org">www.kismetglobalfoundation.org</a>
        </div>
      </div>

      <div class="socials-list">
        <span>IG · @kismetglobalfoundation</span>
        <span>X  · @kismetglobalfdn</span>
        <span>IN · Kismet Global Foundation</span>
        <span>YT · @KismetGlobalFoundation</span>
      </div>
    </div>
  </div>
</section>

</body>
</html>
"""
    return html


def main() -> None:
    PREVIEW_DIR.mkdir(parents=True, exist_ok=True)
    OUT_PDF.parent.mkdir(parents=True, exist_ok=True)
    for old_png in PREVIEW_DIR.glob("page_*.png"):
        old_png.unlink()

    html = build_html()
    HTML_OUT.write_text(html, encoding="utf-8")
    print(f"Wrote HTML source: {HTML_OUT} ({HTML_OUT.stat().st_size:,} bytes)")

    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 794, "height": 1123})
        page.goto(HTML_OUT.as_uri(), wait_until="load")
        page.evaluate(
            """async () => {
                await document.fonts.ready;
                await Promise.all(
                    Array.from(document.images).map((img) =>
                        img.complete
                            ? img.decode().catch(() => {})
                            : new Promise((resolve) => {
                                  img.addEventListener('load', () => img.decode().catch(() => {}).finally(resolve), { once: true });
                                  img.addEventListener('error', resolve, { once: true });
                              })
                    )
                );
            }"""
        )
        page.wait_for_timeout(300)
        page.pdf(
            path=str(OUT_PDF),
            format="A4",
            print_background=True,
            prefer_css_page_size=True,
            margin={"top": "0", "right": "0", "bottom": "0", "left": "0"},
        )
        browser.close()

    size_mb = OUT_PDF.stat().st_size / (1024 * 1024)
    print(f"Generated PDF: {OUT_PDF} ({size_mb:.2f} MB)")

    doc = pymupdf.open(str(OUT_PDF))
    print(f"Total PDF pages: {len(doc)}")
    for idx, pdf_page in enumerate(doc, 1):
        pix = pdf_page.get_pixmap(dpi=150)
        png_path = PREVIEW_DIR / f"page_{idx:02d}.png"
        pix.save(str(png_path))
    doc.close()
    print(f"Rendered {idx} PNG previews in {PREVIEW_DIR}")


if __name__ == "__main__":
    main()
