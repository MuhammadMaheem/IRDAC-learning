import type { Metadata } from 'next';
import { AddCourseWebinarForm } from '@/features/learning/components/AddCourseWebinarForm';

export const metadata: Metadata = {
  title: 'Add Course/Webinar',
};

export default function AddCourseWebinarPage() {
  return <AddCourseWebinarForm />;
}
