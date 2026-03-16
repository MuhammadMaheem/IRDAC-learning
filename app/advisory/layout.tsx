import type { Metadata } from 'next';
import { Navbar } from '@/components/layout';

export const metadata: Metadata = {
  title: { default: 'Advisory', template: '%s | Advisory' },
};

export default function AdvisoryLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Navbar />
      <div>{children}</div>
    </div>
  );
}
