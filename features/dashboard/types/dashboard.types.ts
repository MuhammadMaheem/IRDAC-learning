export type ActivityType = 'viewed' | 'downloaded' | 'enrolled' | 'saved';
export type LearningType = 'course' | 'webinar' | 'completed';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: string; // path to SVG icon
  isActive?: boolean;
  isGrouped?: boolean; // true for the 4 sub-items under the bracket
}

export interface ActivityItem {
  id: string;
  type: ActivityType;
  label: string; // "Recently Viewed", "Downloaded", etc.
  title: string; // The actual content title
  iconPath: string; // Path to SVG icon
  timestamp?: string;
}

export interface LearningItem {
  id: string;
  type: LearningType;
  label: string; // "Current Course:", "Upcoming Webinar:", "Completed:"
  title: string;
  progress?: number; // 0-100, only for type='course'
  iconPath?: string; // not needed for 'course' type (has progress bar instead)
}

export interface ResearchItem {
  id: string;
  label: string; // "New Report:", "Policy Insight:", etc.
  title: string;
}

export interface Announcement {
  type: string; // "New Course", "Webinar Reminder"
  content: string;
}

export interface SidebarGroupBracketProps {
  itemCount: number;
  itemHeight: number; // in px
  lineColor?: string;
  notchBackgroundColor?: string;
}
