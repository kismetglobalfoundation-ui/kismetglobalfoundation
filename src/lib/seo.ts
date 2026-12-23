import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/data/site-config';

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const url = `${SITE_CONFIG.siteUrl.replace(/\/$/, '')}${path === '/' ? '' : path}`;
  const ogTitle = path === '/' ? title : `${title} | ${SITE_CONFIG.officialName}`;

  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type: 'website',
      url,
      siteName: SITE_CONFIG.officialName,
      title: ogTitle,
      description,
      images: [
        {
          url: '/brand/png/social/youtube-channel-cover-2560x1440.png',
          width: 1280,
          height: 720,
          alt: `${SITE_CONFIG.officialName} — ${SITE_CONFIG.primaryTagline}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@kismetglobalfdn',
      title: ogTitle,
      description,
      images: ['/brand/png/social/youtube-channel-cover-2560x1440.png'],
    },
  };
}

export function getOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    name: SITE_CONFIG.officialName,
    alternateName: ['Kismet', 'KGF'],
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/brand/png/kismet-global-foundation-logo.png`,
    slogan: SITE_CONFIG.primaryTagline,
    description: SITE_CONFIG.mission,
    email: SITE_CONFIG.contactEmail,
    areaServed: ['NG', 'Africa', 'Global South'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Lagos',
      addressCountry: 'NG',
    },
    sameAs: SITE_CONFIG.socialProfiles.map((s) => s.href),
  };
}
