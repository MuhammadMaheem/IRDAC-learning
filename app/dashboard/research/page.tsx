import type { Metadata } from 'next';
import { LearningDashboardScreen } from '@/features/learning/components/LearningDashboardScreen';

export const metadata: Metadata = {
  title: 'Learning',
};

export default function LearningScreenPage() {
  return <LearningDashboardScreen />;
}
