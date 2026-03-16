import type { Metadata } from 'next';
import { ResearchUploadForm } from '@/features/research/components/ResearchUploadForm';

export const metadata: Metadata = {
  title: 'Research Upload Form',
  description: 'Upload new research documents and policy insights.',
};

export default function ResearchUploadPage() {
  return <ResearchUploadForm />;
}
