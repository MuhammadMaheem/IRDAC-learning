import type { Metadata } from 'next';
import { WebinarsScreen } from '@/features/learning/components/WebinarsScreen';

export const metadata: Metadata = {
  title: 'Webinars',
};

export default function WebinarsPage() {
  return <WebinarsScreen />;
}
