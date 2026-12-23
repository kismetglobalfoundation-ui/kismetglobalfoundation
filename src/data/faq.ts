export interface FaqItem {
  id: string;
  category: 'About Kismet' | 'Giving & Pledges' | 'Programs & Applying' | 'Trust & Privacy';
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    category: 'About Kismet',
    question: 'What is Kismet Global Foundation and where are you based?',
    answer:
      'Kismet Global Foundation is a newly established philanthropic foundation headquartered in Lagos, Nigeria, serving communities across Africa and the Global South. We pool global generosity to give people a fair start in life through practical skills, fair capital, primary health, clean energy, and food security.',
  },
  {
    id: 'faq-02',
    category: 'About Kismet',
    question: 'Are your numbers already audited results or Year-One goals?',
    answer:
      'We are completely open about where we are today: Kismet is in its founding stage completing Nigerian CAC Incorporated Trustees registration, so the figures on our site ($5M–$25M founding fund goal and 133,000+ pilot reach) are our transparent Year-One goals. Our first independently audited results will publish openly at the end of Year One.',
  },
  {
    id: 'faq-03',
    category: 'Giving & Pledges',
    question: 'Can I donate online with a card today?',
    answer:
      'Online card donations open right after we complete final CAC registration and dual-signatory banking verification so every gift is fully protected. Today, you can register a non-binding Founding Pledge in NGN, USD, GBP, or EUR or connect directly with our Giving Desk on the Donate page.',
  },
  {
    id: 'faq-04',
    category: 'Giving & Pledges',
    question: 'Which currencies do you support?',
    answer:
      'We support Nigerian Naira (NGN) alongside US Dollars (USD), British Pounds (GBP), and Euros (EUR) via local payment rails, international cards, and verified bank transfers once live giving opens.',
  },
  {
    id: 'faq-05',
    category: 'Programs & Applying',
    question: 'How are Kismet’s programs organized?',
    answer:
      'We focus on six connected pillars—Skills to Work, Capital Access, Healthy Communities, Clean Energy & Resilience, Food & Nutrition, and Community Relief—supported by Kismet Lab (open research) and Open Window (grassroots ideas).',
  },
  {
    id: 'faq-06',
    category: 'Programs & Applying',
    question: 'How do I apply for training, business support, or a local partnership?',
    answer:
      'Visit our Apply page to review simple eligibility criteria first—Kismet never charges an application fee. You can register early interest today so we notify you the moment our first cohort windows open.',
  },
  {
    id: 'faq-07',
    category: 'Trust & Privacy',
    question: 'How do you protect my personal data?',
    answer:
      'We follow Nigeria’s Data Protection Act (NDPA 2023). Optional analytics never run unless you allow them, we never sell supporter details, and you can update your cookie preferences anytime on our Privacy page.',
  },
  {
    id: 'faq-08',
    category: 'Trust & Privacy',
    question: 'How can someone safely report misconduct or a safeguarding concern?',
    answer:
      'We are launching a dedicated, anonymous encrypted reporting vault overseen solely by our Independent Audit Committee. To protect your safety, never send confidential complaints through WhatsApp, chat widgets, or social media.',
  },
];
