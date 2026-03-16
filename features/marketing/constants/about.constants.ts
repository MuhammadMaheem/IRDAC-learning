export const PUBLIC_NAV_LINKS = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/about' },
  { label: 'SERVICES', href: '/services', hasDropdown: true },
  { label: 'CONTACT', href: '/contact' },
  { label: 'BOOK AN APPOINTMENT', href: '/book' },
] as const;

export const ADVISORY_BOARD_MEMBERS = [
  {
    name: 'STEVE BIKO',
    role: 'Board Chair',
    description:
      'Provides strategic direction and governance oversight for long-term institutional impact.',
  },
  {
    name: 'STEVE BIKO',
    role: 'Policy Advisor',
    description:
      'Brings deep experience in tourism policy, partnerships, and cross-sector alignment.',
  },
  {
    name: 'STEVE BIKO',
    role: 'Learning Strategist',
    description: 'Guides program quality, curriculum relevance, and implementation effectiveness.',
  },
  {
    name: 'STEVE BIKO',
    role: 'Impact Specialist',
    description:
      'Supports evidence frameworks and measurable outcomes across projects and programs.',
  },
  {
    name: 'STEVE BIKO',
    role: 'Industry Expert',
    description:
      'Contributes practical insight from private sector operations and workforce systems.',
  },
  {
    name: 'STEVE BIKO',
    role: 'Research Fellow',
    description:
      'Strengthens analytical rigor through independent review and technical peer input.',
  },
] as const;

export const EXPERTISE_AREAS = [
  'Tourism policy and governance',
  'Workforce and skills strategy',
  'Education and training systems',
  'Monitoring, evaluation, and learning',
  'Sustainability and Impact assessment',
  'Institutional strategy and transformation',
] as const;

export const HOW_WE_WORK_POINTS = [
  'Diagnostics and context analysis tailored to institutional priorities.',
  'Co-design of practical solutions with local partners and stakeholders.',
  'Delivery through research, learning, and advisory workstreams.',
  'Iterative monitoring, refinement, and measurable impact tracking.',
] as const;

export const FOOTER_LINKS = [
  'About IRDAC Learning',
  'Research & Insights',
  'Learning Programs',
  'Advisory Work',
  'Contact',
] as const;

export const FOOTER_OTHER_PAGES = ['Terms', 'Privacy Policy', 'Latest News'] as const;
