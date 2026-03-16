import type { Metadata } from 'next';
import { AdvisoryServicesScreen } from '@/features/advisory/components';

export const metadata: Metadata = {
  title: 'Advisory Services',
};

export default function AdvisoryServicesPage() {
  return <AdvisoryServicesScreen />;
}
