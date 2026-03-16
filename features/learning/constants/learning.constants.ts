import {
  LearningCourseItem,
  LearningGuideItem,
  LearningIntroItem,
  LearningWebinarItem,
} from '../types/learning.types';

export const LEARNING_INTRO_CARDS: LearningIntroItem[] = [
  {
    id: 'explore-courses',
    title: 'Explore Courses',
    description:
      'Browse our extensive catalog of professional courses designed to enhance your skills and practical knowledge.',
    buttonLabel: 'Explore Courses',
    actionHref: '/dashboard/research/courses',
  },
  {
    id: 'explore-webinars',
    title: 'Explore Webinars',
    description:
      'Discover and attend upcoming live sessions and expert-led webinars covering the latest research insights.',
    buttonLabel: 'View Webinars',
    actionHref: '/dashboard/research/papers',
  },
];

export const UPCOMING_WEBINARS: LearningWebinarItem[] = [
  {
    id: 'webinar-1',
    title: 'Webinar Title',
    date: '21 April 2024',
    comments: 'Comment (06)',
    part: 'Part 1',
    duration: 'Duration: 60 min',
  },
  {
    id: 'webinar-2',
    title: 'Webinar Title',
    date: '21 April 2024',
    comments: 'Comment (06)',
    part: 'Part 1',
    duration: 'Duration: 60 min',
  },
  {
    id: 'webinar-3',
    title: 'Webinar Title',
    date: '21 April 2024',
    comments: 'Comment (06)',
    part: 'Part 1',
    duration: 'Duration: 60 min',
  },
  {
    id: 'webinar-4',
    title: 'Webinar Title',
    date: '21 April 2024',
    comments: 'Comment (06)',
    part: 'Part 1',
    duration: 'Duration: 60 min',
  },
];

export const POPULAR_COURSES: LearningCourseItem[] = [
  {
    id: 'course-1',
    title: 'Course Title',
    date: '14 June 2023',
    comments: 'Comment (06)',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    image: '/images/course 1.jpg',
  },
  {
    id: 'course-2',
    title: 'Course Title',
    date: '21 April 2024',
    comments: 'Comment (06)',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    image: '/images/course 2.jpg',
  },
  {
    id: 'course-3',
    title: 'Course Title',
    date: '21 April 2024',
    comments: 'Comment (06)',
    description:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt',
    image: '/images/course 2.jpg',
  },
];

export const LEARNING_GUIDES: LearningGuideItem[] = [
  {
    id: 'guide-1',
    title: 'Guide Title',
    description: 'Quick description of the guides goes here',
    buttonLabel: 'Download',
  },
  {
    id: 'guide-2',
    title: 'Guide Title',
    description: 'Quick description of the guides goes here',
    buttonLabel: 'Download',
  },
  {
    id: 'guide-3',
    title: 'Guide Title',
    description: 'Quick description of the guides goes here',
    buttonLabel: 'Download',
  },
  {
    id: 'guide-4',
    title: 'Guide Title',
    description: 'Quick description of the guides goes here',
    buttonLabel: 'Download',
  },
];
