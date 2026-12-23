export interface BoardSeat {
  id: string;
  seatLabel: string;
  regionTag: string;
  mandate: string;
  occupantName: string | null;
}

export interface AuditVaultItem {
  id: string;
  title: string;
  category: 'Governance' | 'Financial' | 'Safeguarding' | 'Privacy & Legal';
  status: 'Available Now' | 'Publishing Soon';
  updatedLabel: string;
  summary: string;
  href: string | null;
}

export const BOARD_SEATS: BoardSeat[] = [
  {
    id: 'seat-01',
    seatLabel: 'Independent Board Chair',
    regionTag: 'Independent Leadership',
    mandate: 'Guides strategy, ethics standards, annual budgets, and independent financial audits.',
    occupantName: null,
  },
  {
    id: 'seat-02',
    seatLabel: 'West Africa Community & Programs Trustee',
    regionTag: 'Global South Majority',
    mandate: 'Oversees local partner selection, community safeguarding, and fair program access.',
    occupantName: null,
  },
  {
    id: 'seat-03',
    seatLabel: 'Audit, Risk & Finance Chair',
    regionTag: 'Global South Majority',
    mandate: 'Chairs the Independent Audit Committee, dual-signatory controls, and confidential oversight.',
    occupantName: null,
  },
  {
    id: 'seat-04',
    seatLabel: 'Women & Youth Inclusion Trustee',
    regionTag: 'Global South Majority',
    mandate: 'Champions our 50%+ women prioritization across training, capital, and community health.',
    occupantName: null,
  },
  {
    id: 'seat-05',
    seatLabel: 'Global Diaspora & Partnerships Trustee',
    regionTag: 'Global Independent',
    mandate: 'Stewards cross-border coalitions, our 20% single-donor cap, and long-term endowment care.',
    occupantName: null,
  },
];

export const AUDIT_VAULT_DOCUMENTS: AuditVaultItem[] = [
  {
    id: 'doc-01',
    title: 'Donor Acceptance & Ethical Funding Policy',
    category: 'Governance',
    status: 'Available Now',
    updatedLabel: 'Founding Charter',
    summary: 'How we protect mission independence, enforce our 20% single-donor cap, and review major gifts.',
    href: '/governance/donor-acceptance-policy',
  },
  {
    id: 'doc-02',
    title: 'Privacy & Cookie Notice (NDPA 2023)',
    category: 'Privacy & Legal',
    status: 'Available Now',
    updatedLabel: 'Founding Charter',
    summary: 'Plain-English guide to how we protect your personal information and honor your cookie choices.',
    href: '/legal/ndpa-privacy',
  },
  {
    id: 'doc-03',
    title: 'Website Terms of Use',
    category: 'Privacy & Legal',
    status: 'Available Now',
    updatedLabel: 'Founding Charter',
    summary: 'Simple, clear guidelines for using kismetglobalfoundation.org and our open resources.',
    href: '/legal/terms',
  },
  {
    id: 'doc-04',
    title: 'CAC Incorporated Trustees Certificate',
    category: 'Governance',
    status: 'Publishing Soon',
    updatedLabel: 'Filing Underway',
    summary: 'Our official Nigerian Corporate Affairs Commission registration certificate will publish here as soon as issued.',
    href: null,
  },
  {
    id: 'doc-05',
    title: 'Community Dignity & Media Consent Charter',
    category: 'Safeguarding',
    status: 'Publishing Soon',
    updatedLabel: 'In Review',
    summary: 'Our binding standards for informed consent, protecting minors, and dignity-first storytelling.',
    href: null,
  },
  {
    id: 'doc-06',
    title: 'Year-One Independent Financial Audit',
    category: 'Financial',
    status: 'Publishing Soon',
    updatedLabel: 'Year-One Cycle',
    summary: 'Full external audit detailing operational stewardship, local grants, and recycled capital.',
    href: null,
  },
];

export const CORE_VALUES = [
  {
    index: '01',
    title: 'Dignity Before Charity',
    body: 'We treat every learner, business owner, family, and community leader as an equal partner.',
  },
  {
    index: '02',
    title: 'Radical Honesty',
    body: 'We share both wins and lessons openly—and never blur founding goals with audited results.',
  },
  {
    index: '03',
    title: 'Rooted in the Global South',
    body: 'At least 60% of our Board comes from Africa and the Global South so decisions stay close to reality.',
  },
  {
    index: '04',
    title: 'Built to Compound',
    body: 'By blending grants with credit guarantees and solar leases, generosity keeps multiplying.',
  },
];
