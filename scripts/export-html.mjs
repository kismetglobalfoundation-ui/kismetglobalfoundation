/**
 * Static HTML Export & Clickable Chrome Preview Builder
 * -----------------------------------------------------
 * 1. Runs `STATIC_EXPORT=true next build` -> produces clean static `out/`
 * 2. Copies `out/` into `html-preview/` and rewrites root-absolute CSS, SVG,
 *    image, and page links into depth-accurate relative paths so EVERY `.html`
 *    file can be double-clicked directly in Chrome (`file://`) with full styles,
 *    images, logos, and working page-to-page navigation.
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'out');
const PREVIEW_DIR = path.join(ROOT, 'html-preview');

const KNOWN_ROUTES = new Set([
  '/',
  '/about',
  '/programs',
  '/programs/skills-to-work',
  '/programs/capital-access',
  '/programs/healthy-communities',
  '/programs/clean-energy-resilience',
  '/programs/food-nutrition',
  '/programs/charity-giveaways',
  '/programs/kismet-lab',
  '/programs/open-window',
  '/impact',
  '/donate',
  '/partner',
  '/apply',
  '/join',
  '/contact',
  '/gallery',
  '/news',
  '/news/inaugural-charity-outreach-lekki-orphanage-dec-23',
  '/news/six-pillar-pan-african-fair-start-mandate',
  '/news/twenty-percent-donor-cap-open-audit-vault',
  '/news/capital-recycling-women-led-businesses',
  '/blog',
  '/blog/capital-that-works-twice',
  '/blog/majority-global-south',
  '/blog/apprenticeships-beat-certificates',
  '/blog/solar-kills-generator-tax',
  '/blog/dignity-not-spectacle',
  '/careers',
  '/events',
  '/knowledge',
  '/ebooks',
  '/seminars',
  '/faq',
  '/legal/ndpa-privacy',
  '/legal/terms',
  '/governance/donor-acceptance-policy',
]);

async function walkFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const e of entries) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      files.push(...(await walkFiles(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

function rewriteHref(rawHref, prefix) {
  if (!rawHref.startsWith('/') || rawHref.startsWith('//')) return rawHref;

  // Split path, query, and hash
  const hashIdx = rawHref.indexOf('#');
  const hash = hashIdx >= 0 ? rawHref.slice(hashIdx) : '';
  const withoutHash = hashIdx >= 0 ? rawHref.slice(0, hashIdx) : rawHref;

  const queryIdx = withoutHash.indexOf('?');
  const query = queryIdx >= 0 ? withoutHash.slice(queryIdx) : '';
  const pathname = (queryIdx >= 0 ? withoutHash.slice(0, queryIdx) : withoutHash).replace(/\/$/, '') || '/';

  // Static asset files (/brand/*, /_next/*, /illustrations/*, /textures/*, /favicon.ico)
  if (
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/brand/') ||
    pathname.startsWith('/docs/') ||
    pathname.startsWith('/illustrations/') ||
    pathname.startsWith('/textures/') ||
    pathname === '/favicon.ico' ||
    pathname === '/llms.txt'
  ) {
    return `${prefix}${pathname.slice(1)}${query}${hash}`;
  }

  // Known HTML page routes -> relative .html file
  if (KNOWN_ROUTES.has(pathname)) {
    const targetFile = pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`;
    return `${prefix}${targetFile}${query}${hash}`;
  }

  return `${prefix}${pathname.slice(1)}${query}${hash}`;
}

async function main() {
  console.log('1/3 Running Next.js static HTML export...');
  execSync('npx next build', {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, STATIC_EXPORT: 'true' },
  });

  console.log('2/3 Creating clickable file:// preview in html-preview/...');
  await fs.rm(PREVIEW_DIR, { recursive: true, force: true });
  await fs.cp(OUT_DIR, PREVIEW_DIR, { recursive: true });

  const allFiles = await walkFiles(PREVIEW_DIR);
  const cssFiles = allFiles.filter((f) => f.endsWith('.css'));
  for (const cssFile of cssFiles) {
    const rel = path.relative(PREVIEW_DIR, cssFile);
    const depth = rel.split(path.sep).length - 1;
    const prefix = depth === 0 ? './' : '../'.repeat(depth);
    let css = await fs.readFile(cssFile, 'utf8');
    css = css.replace(/url\((['"]?)\/(textures|brand|illustrations)\/([^)'"]+)\1\)/g, (_, q, dir, rest) => {
      return `url(${q}${prefix}${dir}/${rest}${q})`;
    });
    await fs.writeFile(cssFile, css, 'utf8');
  }

  const htmlFiles = allFiles.filter((f) => f.endsWith('.html'));

  for (const file of htmlFiles) {
    const rel = path.relative(PREVIEW_DIR, file);
    const depth = rel.split(path.sep).length - 1;
    const prefix = depth === 0 ? './' : '../'.repeat(depth);

    let html = await fs.readFile(file, 'utf8');

    // Rewrite href="..." and src="..."
    html = html.replace(/\b(href|src)="(\/[^"]*)"/g, (_, attr, val) => {
      return `${attr}="${rewriteHref(val, prefix)}"`;
    });

    // Rewrite srcset="..." entries starting with /
    html = html.replace(/\bsrcSet="([^"]*)"|\bsrcset="([^"]*)"/gi, (match, v1, v2) => {
      const val = v1 ?? v2 ?? '';
      const attrName = match.slice(0, match.indexOf('='));
      const rewritten = val
        .split(',')
        .map((part) => {
          const trimmed = part.trim();
          if (trimmed.startsWith('/')) {
            const spaceIdx = trimmed.indexOf(' ');
            const url = spaceIdx >= 0 ? trimmed.slice(0, spaceIdx) : trimmed;
            const desc = spaceIdx >= 0 ? trimmed.slice(spaceIdx) : '';
            return `${rewriteHref(url, prefix)}${desc}`;
          }
          return trimmed;
        })
        .join(', ');
      return `${attrName}="${rewritten}"`;
    });

    // Ensure Vision sweep text stays 100% readable in static file:// preview without JS scroll listener
    html = html.replace(
      '</head>',
      `<style>
        /* Ensure full readability & crisp display when opened directly via file:// in Chrome */
        .kgf-vision-sweep { --sweep-pct: 100%; }
      </style></head>`
    );

    await fs.writeFile(file, html, 'utf8');
  }

  console.log(`3/3 Done! Generated ${htmlFiles.length} clickable HTML pages in html-preview/.`);
  htmlFiles
    .map((f) => path.relative(PREVIEW_DIR, f).replace(/\\/g, '/'))
    .sort()
    .forEach((f) => console.log(`  - html-preview/${f}`));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
