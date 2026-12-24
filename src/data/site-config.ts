export type SupportedCurrency = 'NGN' | 'USD' | 'GBP' | 'EUR';

export interface SocialProfile {
  id: 'x' | 'instagram' | 'linkedin' | 'youtube' | 'pinterest' | 'telegram';
  label: string;
  handle: string;
  href: string;
}

export const SITE_CONFIG = {
  officialName: 'Kismet Global Foundation',
  shortName: 'Kismet',
  acronym: 'KGF',
  canonicalDomain: 'kismetglobalfoundation.org',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://kismetglobalfoundation.org',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'hello@kismetglobalfoundation.org',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+2348137538723',
  whatsappDisplay: '+234 813 753 8723',
  whatsappHref: `https://wa.me/${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+2348137538723').replace(/[^\d]/g, '')}`,
  phoneHref: `tel:${(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+2348137538723').replace(/\s+/g, '')}`,
  calcomUrl: process.env.NEXT_PUBLIC_CALCOM_URL || 'https://cal.com/kismet-global-foundation-son9of',
  r2PublicUrl: process.env.NEXT_PUBLIC_R2_PUBLIC_URL || 'https://media.kismetglobalfoundation.org',
  organizationalProfilePdf: '/docs/Kismet-Global-Foundation-Organizational-Profile-2026.pdf',
  isLiveCheckoutEnabled: process.env.NEXT_PUBLIC_LIVE_CHECKOUT_ENABLED === 'true',

  vision: 'Where you were born should never decide what you can become.',
  mission: 'We give people a fair start: real skills, fair funding, good clinics, and clean power.',
  primaryTagline: 'Empowering lives, transforming communities',
  supportingTagline: 'Fortune, made fair.',

  headquartersLabel: 'Lagos, Nigeria',
  registeredAddressCopy: 'Lagos, Nigeria — Serving Africa & the Global South',
  cacStatusCopy:
    'We are completing Nigerian CAC Incorporated Trustees registration. Every filing and annual audit will publish openly here.',
  executiveDirectorCopy:
    'Our founding Board and Executive Director are being finalized.',

  elfsight: {
    scriptSrc: 'https://elfsightcdn.com/platform.js',
    socialFeedId: '5c271115-2509-41ea-be01-df78471bbb9e',
    aiChatId: '6914818f-1ada-4205-b970-17193cabb678',
    chatExcludedPrefixes: ['/about', '/legal'] as readonly string[],
  },

  socialProfiles: [
    { id: 'instagram', label: 'Instagram', handle: '@kismetglobalfoundation', href: 'https://www.instagram.com/kismetglobalfoundation/' },
    { id: 'x', label: 'X', handle: '@kismetglobalfdn', href: 'https://x.com/kismetglobalfdn' },
    { id: 'linkedin', label: 'LinkedIn', handle: 'Kismet Global Foundation', href: 'https://www.linkedin.com/company/kismet-global-foundation' },
    { id: 'youtube', label: 'YouTube', handle: '@KismetGlobalFoundation', href: 'https://www.youtube.com/@KismetGlobalFoundation' },
    { id: 'pinterest', label: 'Pinterest', handle: '@kismetglobalfoundation', href: 'https://www.pinterest.com/kismetglobalfoundation/_profile/' },
    { id: 'telegram', label: 'Telegram', handle: 'Community', href: 'https://t.me/+AV-wyC3EcxM5YzBk' },
  ] satisfies SocialProfile[],
} as const;
