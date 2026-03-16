import type { Metadata } from 'next';
import { ApplyAdvisorScreen } from '@/features/advisory/components';

export const metadata: Metadata = {
  title: 'Apply As An Advisor',
};

export default function ApplyAdvisorPage() {
  return <ApplyAdvisorScreen />;
}
