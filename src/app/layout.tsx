import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SITE_CONFIG } from '@/data/site-config';
import { getOrganizationJsonLd } from '@/lib/seo';
import { CurrencyProvider } from '@/components/layout/CurrencyProvider';
import { ThemeProvider } from '@/components/layout/ThemeProvider';
import { ScrolltideProvider } from '@/components/layout/ScrolltideProvider';
import { GlobalHeader } from '@/components/layout/GlobalHeader';
import { GlobalFooter } from '@/components/layout/GlobalFooter';
import { CookieBanner } from '@/components/layout/CookieBanner';
import { ElfsightChatWidget } from '@/components/embeds/ElfsightChatWidget';
import { KismetPreloader } from '@/components/motion/KismetPreloader';
import { CreativeTransitionsEngine } from '@/components/motion/CreativeTransitionsEngine';

export const viewport: Viewport = {
  themeColor: '#18244B',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: `${SITE_CONFIG.officialName} — ${SITE_CONFIG.primaryTagline}`,
    template: `%s | ${SITE_CONFIG.officialName}`,
  },
  description: SITE_CONFIG.mission,
  icons: {
    icon: [
      { url: '/brand/kismet-symbol.svg', type: 'image/svg+xml' },
      { url: '/brand/png/kismet-spark-favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/brand/png/kismet-spark-favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/brand/png/kismet-spark-apple-touch-icon-180x180.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

const cormorantGaramond = localFont({
  src: [
    { path: '../assets/fonts/cormorant-garamond-latin-normal.woff2', weight: '600 700', style: 'normal' },
    { path: '../assets/fonts/cormorant-garamond-latin-italic.woff2', weight: '600', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-cormorant',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

const manrope = localFont({
  src: '../assets/fonts/manrope-latin-variable.woff2',
  weight: '500 800',
  style: 'normal',
  display: 'swap',
  variable: '--font-manrope',
  fallback: ['Avenir Next', 'Segoe UI', 'sans-serif'],
});

const sourceSans3 = localFont({
  src: '../assets/fonts/source-sans-3-latin-variable.woff2',
  weight: '400 600',
  style: 'normal',
  display: 'swap',
  variable: '--font-source-sans',
  fallback: ['Segoe UI', 'Arial', 'sans-serif'],
});

const ibmPlexMono = localFont({
  src: [
    { path: '../assets/fonts/ibm-plex-mono-latin-500.woff2', weight: '500', style: 'normal' },
    { path: '../assets/fonts/ibm-plex-mono-latin-600.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-ibm-mono',
  fallback: ['Consolas', 'monospace'],
});

const FONT_CLASS_NAMES = `${cormorantGaramond.variable} ${manrope.variable} ${sourceSans3.variable} ${ibmPlexMono.variable}`;

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('kgf_theme_v1');if(t==='dark'){document.documentElement.classList.add('dark');document.documentElement.setAttribute('data-theme','dark');}var rm=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;if(!rm&&sessionStorage.getItem('kgf_session_entered_v2')!=='1'){document.documentElement.classList.add('kgf-entry-pending');window.setTimeout(function(){document.documentElement.classList.remove('kgf-entry-pending');},6000);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = getOrganizationJsonLd();

  return (
    <html lang="en" data-fade-transition className={FONT_CLASS_NAMES} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F6F2EA] text-[#18244B] antialiased transition-colors duration-300">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />

        <a href="#main-content" className="kgf-skip-link">
          Skip to main content
        </a>

        <KismetPreloader />

        <ThemeProvider>
          <CurrencyProvider>
            <ScrolltideProvider>
              <CreativeTransitionsEngine />
              <GlobalHeader />
              <main id="main-content" data-fade-page tabIndex={-1} className="relative flex-1 pt-20 outline-none">
                {children}
              </main>
              <GlobalFooter />
              <CookieBanner />
              <ElfsightChatWidget />
            </ScrolltideProvider>
          </CurrencyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
