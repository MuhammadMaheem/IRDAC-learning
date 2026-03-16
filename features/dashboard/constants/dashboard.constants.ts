import {
  NavItem,
  ActivityItem,
  LearningItem,
  ResearchItem,
  Announcement,
} from '../types/dashboard.types';

export const QUICK_ACCESS_NAV: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    icon: '/Icons/Sidemenu/Icons/Home/Fill.svg',
    isActive: true,
    isGrouped: false,
  },
  { id: 'our-work', label: 'Our Work', href: '/our-work', isGrouped: false },
  { id: 'learning', label: 'Learning Programs', href: '/dashboard/research', isGrouped: true },
  { id: 'research', label: 'Research and Insights', href: '/research', isGrouped: true },
  { id: 'advisory', label: 'Advisory work', href: '/advisory', isGrouped: true },
  { id: 'saved', label: 'Saved Content', href: '/saved', isGrouped: true },
];

export const ACCOUNT_NAV: NavItem[] = [
  { id: 'notifications', label: 'Notifications', href: '/notifications' },
  { id: 'saved-account', label: 'Saved', href: '/saved' },
  { id: 'profile', label: 'My Profile', href: '/profile' },
];

export const ACTIVITY_ITEMS: ActivityItem[] = [
  {
    id: '1',
    type: 'viewed',
    label: 'Recently Viewed',
    title: 'Policy Insight No. 01/2026',
    iconPath: '/Icons/clock 1.svg',
  },
  {
    id: '2',
    type: 'downloaded',
    label: 'Downloaded',
    title: 'Sustainable Tourism',
    iconPath: '/Icons/download 1.svg',
  },
  {
    id: '3',
    type: 'enrolled',
    label: 'Enrolled',
    title: 'Workforce Skills Course',
    iconPath: '/Icons/add-user 1.svg',
  },
  {
    id: '4',
    type: 'saved',
    label: 'Saved',
    title: 'Tourism levy Study',
    iconPath: '/Icons/save-instagram 1.svg',
  },
];

export const LEARNING_ITEMS: LearningItem[] = [
  {
    id: '1',
    type: 'course',
    label: 'Current Course:',
    title: 'Workforce skills Course',
    progress: 50,
  },
  {
    id: '2',
    type: 'webinar',
    label: 'Upcoming Webinar:',
    title: 'Tourism Financing Strategies',
    iconPath: '/Icons/check-in 1.svg',
  },
  {
    id: '3',
    type: 'completed',
    label: 'Completed:',
    title: 'Stakeholder Engagement Training',
    iconPath: '/Icons/verified 1.svg',
  },
];

export const RESEARCH_ITEMS: ResearchItem[] = [
  { id: '1', label: 'New Report:', title: "Cultivating Tommorrow's Workforce" },
  { id: '2', label: 'Policy Insight:', title: 'Optimizing Tourism Levies' },
  { id: '3', label: 'Research Update:', title: 'Skills Development Trends' },
];

export const ANNOUNCEMENTS: Announcement[] = [
  { type: 'New Course', content: 'Designing planning 101' },
  { type: 'Webinar Reminder', content: 'April 28- tourism Financing Strategies' },
];
