import { CourseCatalogItem, WebinarCatalogItem } from '../types/learning.types';

const COURSE_DESCRIPTION =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt';

export const COURSE_CATALOG_ITEMS: CourseCatalogItem[] = [
  {
    id: 'catalog-course-1',
    image: '/images/course 1.jpg',
    date: '14 June 2023',
    comments: 'Comment (06)',
    description: COURSE_DESCRIPTION,
  },
  {
    id: 'catalog-course-2',
    image: '/images/course 2.jpg',
    date: '21 April 2024',
    comments: 'Comment (06)',
    description: COURSE_DESCRIPTION,
  },
  {
    id: 'catalog-course-3',
    image: '/images/course 2.jpg',
    date: '21 April 2024',
    comments: 'Comment (06)',
    description: COURSE_DESCRIPTION,
  },
  {
    id: 'catalog-course-4',
    image: '/images/course 1.jpg',
    date: '14 June 2023',
    comments: 'Comment (06)',
    description: COURSE_DESCRIPTION,
  },
  {
    id: 'catalog-course-5',
    image: '/images/course 2.jpg',
    date: '21 April 2024',
    comments: 'Comment (06)',
    description: COURSE_DESCRIPTION,
  },
  {
    id: 'catalog-course-6',
    image: '/images/course 2.jpg',
    date: '21 April 2024',
    comments: 'Comment (06)',
    description: COURSE_DESCRIPTION,
  },
  {
    id: 'catalog-course-7',
    image: '/images/course 1.jpg',
    date: '14 June 2023',
    comments: 'Comment (06)',
    description: COURSE_DESCRIPTION,
  },
  {
    id: 'catalog-course-8',
    image: '/images/course 2.jpg',
    date: '21 April 2024',
    comments: 'Comment (06)',
    description: COURSE_DESCRIPTION,
  },
  {
    id: 'catalog-course-9',
    image: '/images/course 2.jpg',
    date: '21 April 2024',
    comments: 'Comment (06)',
    description: COURSE_DESCRIPTION,
  },
];

const WEBINAR_BASE: Omit<WebinarCatalogItem, 'id' | 'comments'> = {
  title: 'Webinar Title',
  date: '21 April 2024',
  part: 'Part 1',
  duration: 'Duration: 60 min',
  thumbnail: '/images/course 2.jpg',
};

const WEBINAR_COMMENT_SEQUENCE = [
  'Comment (06)',
  'Comment (06)',
  'Comment (06)',
  'Comment (06)',
  'Comment (06)',
  'Comment (06)',
  'Comment (05)',
  'Comment (05)',
];

function createWebinarColumn(prefix: 'left' | 'right'): WebinarCatalogItem[] {
  return WEBINAR_COMMENT_SEQUENCE.map((comments, index) => ({
    ...WEBINAR_BASE,
    id: `${prefix}-webinar-${index + 1}`,
    comments,
  }));
}

export const WEBINAR_CATALOG_COLUMNS: WebinarCatalogItem[][] = [
  createWebinarColumn('left'),
  createWebinarColumn('right'),
];
