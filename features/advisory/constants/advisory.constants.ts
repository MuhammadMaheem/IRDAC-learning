import { ApplyAdvisorFormData, CaseStudyItem } from '../types/advisory.types';

export const ADVISORY_BREADCRUMB_ITEMS = [
  'Reserch and Insight',
  'Policy Insight no. 01/2026',
] as const;
export const APPLY_BREADCRUMB_ITEMS = ['Our Work', 'Advisory Services'] as const;

export const ADVISORY_FILTER_TABS = [
  'Financial',
  'Healthcare',
  'Technology',
  'Manufacturing',
] as const;

export const ADVISORY_CASE_STUDIES: CaseStudyItem[] = [
  {
    id: '1',
    title: 'Case Study Title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    sector: 'Financial',
    image: '/images/business-brainstorming-graph-chart-report-data-concept.jpg',
  },
  {
    id: '2',
    title: 'Case Study Title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    sector: 'Financial',
    image: '/images/aerial-view-business-data-analysis-graph.jpg',
  },
  {
    id: '3',
    title: 'Case Study Title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    sector: 'Healthcare',
    image: '/images/Image.png',
  },
  {
    id: '4',
    title: 'Case Study Title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    sector: 'Healthcare',
    image:
      '/images/library-handsome-african-male-student-with-laptop-books-working-high-school-university-library-shallow-depth-field.jpg',
  },
  {
    id: '5',
    title: 'Case Study Title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    sector: 'Technology',
    image: '/images/course 2.jpg',
  },
  {
    id: '6',
    title: 'Case Study Title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    sector: 'Technology',
    image: '/images/course 1.jpg',
  },
  {
    id: '7',
    title: 'Case Study Title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    sector: 'Manufacturing',
    image: '/images/business-brainstorming-graph-chart-report-data-concept.jpg',
  },
  {
    id: '8',
    title: 'Case Study Title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    sector: 'Manufacturing',
    image: '/images/aerial-view-business-data-analysis-graph.jpg',
  },
  {
    id: '9',
    title: 'Case Study Title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    sector: 'Financial',
    image: '/images/Image.png',
  },
  {
    id: '10',
    title: 'Case Study Title',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    sector: 'Healthcare',
    image:
      '/images/library-handsome-african-male-student-with-laptop-books-working-high-school-university-library-shallow-depth-field.jpg',
  },
];

export const ADVISORY_PAGE_SIZE = 6;
export const ADVISORY_TOTAL_PAGES = 5;

export const APPLY_ADVISOR_INITIAL_DATA: ApplyAdvisorFormData = {
  fullName: '',
  email: '',
  phoneNumber: '',
  linkedInUrl: '',
  websiteUrl: '',
  currentJobTitle: '',
  companyName: '',
  industry: '',
  areasOfExpertise: '',
  professionalBio: '',
  education: '',
  certifications: '',
  credentialsBio: '',
  hourlyRate: '',
  availabilityWeek: '',
  availabilityTime: '',
  timeZone: '',
};

export const APPLY_ADVISOR_DRAFT_KEY = 'advisory-apply-draft-v1';
