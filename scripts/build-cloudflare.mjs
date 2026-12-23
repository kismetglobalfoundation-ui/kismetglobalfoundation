/**
 * Cloudflare Workers Build Output Builder (`cf deploy --prebuilt`)
 * ----------------------------------------------------------------
 * 1. Builds the Next.js 15 static export (`STATIC_EXPORT=true npx next build` -> `out/`)
 *    without touching `netlify.toml` or Netlify's `npm run build` pipeline.
 * 2. Writes Cloudflare Workers Static Assets `_redirects` and `_headers` into `out/`
 *    with 100% parity to `netlify.toml` (7 canonical 301 aliases + security/cache headers).
 * 3. Assembles the Cloudflare Build Output Specification v0 tree in `.cloudflare/output/v0/`:
 *    - `config.json` (accountId + buildContext)
 *    - `workers/default/worker.config.json` (Workers Logs + Traces, R2 `kgf`, Resend secret)
 *    - `workers/default/bundle/index.mjs` (Edge Worker script from `worker/index.mjs`)
 *    - `workers/default/assets/` (Static Next.js build + `_redirects` + `_headers`)
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'out');
const WORKER_SRC = path.join(ROOT, 'worker', 'index.mjs');
const CF_OUTPUT_ROOT = path.join(ROOT, '.cloudflare', 'output');
const CF_V0_DIR = path.join(CF_OUTPUT_ROOT, 'v0');
const DEFAULT_WORKER_DIR = path.join(CF_V0_DIR, 'workers', 'default');
const BUNDLE_DIR = path.join(DEFAULT_WORKER_DIR, 'bundle');
const ASSETS_DIR = path.join(DEFAULT_WORKER_DIR, 'assets');

const CLOUDFLARE_ACCOUNT_ID =
  process.env.CLOUDFLARE_ACCOUNT_ID || '340e47220869acfdb40db6b4b9918049';
const WORKER_NAME = process.env.CLOUDFLARE_WORKER_NAME || 'kismet-global-foundation';
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://kismetglobalfoundation.org';
const RESEND_FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || 'Kismet Global Foundation <hello@kismetglobalfoundation.org>';
const CONTACT_TO_EMAIL =
  process.env.CONTACT_TO_EMAIL || 'hello@kismetglobalfoundation.org';
const RESEND_SEGMENT_ID =
  process.env.RESEND_SEGMENT_ID || 'c71b0959-555d-409e-a6c1-5a75fdeba511';
const CUSTOM_DOMAINS = (
  process.env.CLOUDFLARE_CUSTOM_DOMAINS ?? 'kismetglobalfoundation.org,www.kismetglobalfoundation.org'
)
  .split(',')
  .map((d) => d.trim())
  .filter(Boolean);

const REDIRECTS_CONTENT = `# Canonical 301 Aliases (parity with netlify.toml)
/give /donate 301
/resources /ebooks 301
/projects /programs 301
/get-involved /join 301
/privacy /legal/ndpa-privacy 301
/cookies /legal/ndpa-privacy#cookies 301
/terms /legal/terms 301
`;

const HEADERS_CONTENT = `# Security & Caching Headers (parity with netlify.toml)
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Cross-Origin-Opener-Policy: same-origin-allow-popups

/_next/static/*
  Cache-Control: public, max-age=31536000, immutable

/brand/*
  Cache-Control: public, max-age=31536000, immutable

/illustrations/*
  Cache-Control: public, max-age=31536000, immutable

/textures/*
  Cache-Control: public, max-age=31536000, immutable

/about
  Cache-Control: public, max-age=0, must-revalidate
`;

async function main() {
  console.log('1/4 Building Next.js static export for Cloudflare Workers...');
  execSync('npx next build', {
    cwd: ROOT,
    stdio: 'inherit',
    env: {
      ...process.env,
      STATIC_EXPORT: 'true',
      NEXT_PUBLIC_SITE_URL: SITE_URL,
    },
  });

  console.log('2/4 Writing Cloudflare edge _redirects and _headers into out/...');
  await fs.writeFile(path.join(OUT_DIR, '_redirects'), REDIRECTS_CONTENT, 'utf8');
  await fs.writeFile(path.join(OUT_DIR, '_headers'), HEADERS_CONTENT, 'utf8');

  console.log('3/4 Assembling Cloudflare Build Output Specification (.cloudflare/output/v0)...');
  await fs.rm(CF_OUTPUT_ROOT, { recursive: true, force: true });
  await fs.mkdir(BUNDLE_DIR, { recursive: true });
  await fs.mkdir(ASSETS_DIR, { recursive: true });

  await fs.copyFile(WORKER_SRC, path.join(BUNDLE_DIR, 'index.mjs'));
  await fs.cp(OUT_DIR, ASSETS_DIR, { recursive: true });

  const rootConfig = {
    accountId: CLOUDFLARE_ACCOUNT_ID,
    buildContext: {
      isPreview: process.env.CLOUDFLARE_PREVIEW_BUILD === 'true',
    },
  };

  const workerConfig = {
    name: WORKER_NAME,
    compatibilityDate: '2026-12-23',
    compatibilityFlags: ['nodejs_compat'],
    workersDev: true,
    previewUrls: true,
    ...(CUSTOM_DOMAINS.length > 0 ? { domains: CUSTOM_DOMAINS } : {}),
    observability: {
      enabled: true,
      headSamplingRate: 1,
      logs: {
        enabled: true,
        headSamplingRate: 1,
        invocationLogs: true,
      },
      traces: {
        enabled: true,
        headSamplingRate: 0.1,
      },
    },
    assets: {
      htmlHandling: 'auto-trailing-slash',
      notFoundHandling: '404-page',
      runWorkerFirst: ['/api/*', '/media/*'],
    },
    env: {
      ASSETS: { type: 'assets' },
      KGF_MEDIA: { type: 'r2', name: 'kgf' },
      RESEND_API_KEY: { type: 'secret' },
      RESEND_FROM_EMAIL: { type: 'text', value: RESEND_FROM_EMAIL },
      CONTACT_TO_EMAIL: { type: 'text', value: CONTACT_TO_EMAIL },
      RESEND_SEGMENT_ID: { type: 'text', value: RESEND_SEGMENT_ID },
      SITE_URL: { type: 'text', value: SITE_URL },
    },
    manifest: {
      type: 'partial',
      mainModule: 'index.mjs',
      modules: {},
    },
  };

  await fs.writeFile(
    path.join(CF_V0_DIR, 'config.json'),
    JSON.stringify(rootConfig, null, 2),
    'utf8'
  );
  await fs.writeFile(
    path.join(DEFAULT_WORKER_DIR, 'worker.config.json'),
    JSON.stringify(workerConfig, null, 2),
    'utf8'
  );

  console.log('4/4 Cloudflare Workers build output ready at .cloudflare/output/v0.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
