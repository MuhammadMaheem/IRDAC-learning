import type { HubSpokeNode } from '@/components/ui/hub-spoke';

type HeroCollageImage = {
  src: string;
  alt: string;
  className: string;
  caption?: string;
};

export const NAV_LINKS = [
  { label: 'HOME', href: '/' },
  { label: 'ABOUT', href: '/about' },
  { label: 'SERVICES', href: '/services' },
  { label: 'CONTACT', href: '/contact' },
  { label: 'BOOK AN APPOINTMENT', href: '/book' },
] as const;

export const HERO_COLLAGE_IMAGES: HeroCollageImage[] = [
  {
    src: '/images/Rectangle 22.png',
    alt: 'Research notebook and desk setup',
    className: 'left-0 top-8 -rotate-[14deg] opacity-70',
  },
  {
    src: '/images/library-handsome-african-male-student-with-laptop-books-working-high-school-university-library-shallow-depth-field.jpg',
    alt: 'Learning and capacity building portrait',
    className: 'left-[18%] top-0 z-10 rotate-0',
    caption: 'LEARNING & CAPACITY-BUILDING',
  },
  {
    src: '/images/Rectangle 24.png',
    alt: 'Analytics workspace',
    className: 'left-[45%] top-8 rotate-[10deg] opacity-85',
  },
] as const;

export const WHO_WE_ARE_IMAGES = [
  {
    src: '/images/virtual-brain-inside-lightbulb-open-book-two-hand-creative-thinking-idea-solve-problem-from-learning-knowledge-innovation-concept.jpg',
    alt: 'Innovation and learning graphic',
  },
  {
    src: '/images/office-desktop-with-laptop-analytics.jpg',
    alt: 'Analytics workstation',
  },
  {
    src: '/images/portrait-business-person-work.jpg',
    alt: 'Executive strategy meeting',
  },
] as const;

export const WHAT_WE_DO_CARDS = [
  {
    title: 'Applied Research',
    description: 'Structured, data-backed knowledge for policy, strategy, and innovation.',
    icon: '/Icons/search1.svg',
  },
  {
    title: 'Learning & Capacity-Building',
    description: 'Courses and webinars designed for real-world impact.',
    icon: '/Icons/machine-learning 1.svg',
  },
  {
    title: 'Advisory & Applied Work',
    description: 'One-on-one expert guidance for personalized solutions.',
    icon: '/Icons/online-course 1.svg',
  },
] as const;

export const PILLAR_TABS = [
  {
    id: 'research-insight',
    label: 'RESEARCH & INSIGHT',
    leftText:
      'We examine how tourism financing mechanisms such as levies and funds are governed, allocated, and reinvested, particularly through workforce and skills pipelines.',
    rightText:
      'We translate research into practical learning products that build skills and inform real-world decision-making.',
    leftTags: [
      'Research papers & summaries',
      'Policy Insight Series',
      'Works in progress',
      'Talks & conference outputs',
    ],
    rightTags: ['Short courses', 'Webinars & masterclasses'],
  },
  {
    id: 'learning-capacity',
    label: 'LEARNING & CAPACITY-BUILDING',
    leftText:
      'Our learning experiences convert complex evidence into practical capabilities for teams and institutions.',
    rightText:
      'From workshops to credentialed pathways, we support implementation and measurable performance improvement.',
    leftTags: ['Learning pathways', 'Instructor-led workshops', 'Case-based modules'],
    rightTags: ['Blended delivery', 'Custom institutional cohorts'],
  },
  {
    id: 'advisory-applied',
    label: 'ADVISORY & APPLIED WORK',
    leftText:
      'We provide advisory support for institutions navigating policy reform, program execution, and systems design.',
    rightText:
      'Every engagement combines rigorous analysis with context-aware implementation guidance.',
    leftTags: ['Strategic diagnostics', 'Implementation roadmaps', 'Governance advisory'],
    rightTags: ['Technical assistance', 'Monitoring & outcomes tracking'],
  },
] as const;

export const FEATURED_RESEARCH_IMAGES = [
  {
    src: '/images/view-from-rooftop-china-town-middle-city-bangkok-thailand.jpg',
    alt: 'City skyline and tourism infrastructure',
  },
  {
    src: '/images/online-travel-blog-website-provide-travel-information-social-media-snugly.jpg',
    alt: 'Tourism data systems landscape',
  },
  {
    src: '/images/view-from-rooftop-china-town-middle-city-bangkok-thailand.jpg',
    alt: 'Urban mobility and tourism corridor',
  },
  {
    src: '/images/online-travel-blog-website-provide-travel-information-social-media-snugly.jpg',
    alt: 'Regional development and tourism growth',
  },
] as const;

export const HUB_SPOKE_NODES: HubSpokeNode[] = [
  {
    id: 'dev',
    label: 'Development partners and donors',
    nodeClassName: '-translate-x-[210px] -translate-y-[78px]',
    lineClassName: 'w-44 -rotate-[160deg]',
  },
  {
    id: 'tourism',
    label: 'Tourism boards and authorities',
    nodeClassName: 'translate-x-[195px] -translate-y-[88px]',
    lineClassName: 'w-44 -rotate-[28deg]',
  },
  {
    id: 'gov',
    label: 'Government ministries',
    nodeClassName: 'translate-x-[220px] translate-y-[36px]',
    lineClassName: 'w-52 rotate-[12deg]',
  },
  {
    id: 'ngo',
    label: 'NGOs and industry bodies',
    nodeClassName: 'translate-x-[30px] translate-y-[186px]',
    lineClassName: 'w-44 rotate-[82deg]',
  },
  {
    id: 'tvet',
    label: 'TVET and training institutions',
    nodeClassName: '-translate-x-[210px] translate-y-[58px]',
    lineClassName: 'w-44 rotate-[166deg]',
  },
];

export const FOOTER_LINKS = [
  'About IRDAC Learning',
  'Research & Insights',
  'Learning Programs',
  'Advisory Work',
  'Contact',
] as const;

export const FOOTER_OTHER_PAGES = ['Terms', 'Privacy Policy', 'Latest News'] as const;
