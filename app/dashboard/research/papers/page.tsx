import type { Metadata } from 'next';
import { ResearchPapersScreen } from '@/features/research/components';

export const metadata: Metadata = {
  title: 'Research Papers',
};

export default function ResearchPapersPage() {
  return <ResearchPapersScreen />;
}
