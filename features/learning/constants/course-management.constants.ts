import { CourseCardItem, CourseModuleCardItem } from '../types/course-management.types';

export const DURATION_HOUR_OPTIONS = Array.from({ length: 13 }, (_, index) => ({
  value: String(index),
  label: String(index),
}));

export const DURATION_MINUTE_OPTIONS = [
  { value: '00', label: '00' },
  { value: '15', label: '15' },
  { value: '30', label: '30' },
  { value: '45', label: '45' },
];

export const COURSE_TYPE_SELECT_OPTIONS = [
  { value: 'course', label: 'Course' },
  { value: 'webinar', label: 'Webinar' },
  { value: 'workshop', label: 'Workshop' },
];

export const CATEGORY_SELECT_OPTIONS = [
  { value: 'insurance', label: 'Insurance' },
  { value: 'finance', label: 'Finance' },
  { value: 'policy', label: 'Policy' },
  { value: 'leadership', label: 'Leadership' },
];

export const COURSE_MODULES_PREVIEW: CourseModuleCardItem[] = [
  {
    id: 'module-1',
    image: '/images/course 1.jpg',
    date: '14 June 2023',
    duration: '30 mins',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
  },
  {
    id: 'module-2',
    image: '/images/course 2.jpg',
    date: '21 April 2024',
    duration: '30 mins',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
  },
  {
    id: 'module-3',
    image: '/images/course 2.jpg',
    date: '21 April 2024',
    duration: '30 mins',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
  },
];

export const DEFAULT_PUBLISHED_COURSES: CourseCardItem[] = [
  {
    id: 'default-course-1',
    title: 'Course Title',
    instructorName: 'Instructor Name',
    date: '14 June 2023',
    durationLabel: '30 mins',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    image: '/images/course 1.jpg',
    type: 'Course',
    category: 'Insurance',
  },
  {
    id: 'default-course-2',
    title: 'Course Title',
    instructorName: 'Instructor Name',
    date: '21 April 2024',
    durationLabel: '30 mins',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    image: '/images/course 2.jpg',
    type: 'Webinar',
    category: 'Finance',
  },
  {
    id: 'default-course-3',
    title: 'Course Title',
    instructorName: 'Instructor Name',
    date: '21 April 2024',
    durationLabel: '30 mins',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    image: '/images/course 2.jpg',
    type: 'Course',
    category: 'Policy',
  },
];
