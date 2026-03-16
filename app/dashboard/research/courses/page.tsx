import type { Metadata } from 'next';
import { CoursesScreen } from '@/features/learning/components/CoursesScreen';

export const metadata: Metadata = {
  title: 'Courses',
};

export default function CoursesPage() {
  return <CoursesScreen />;
}
