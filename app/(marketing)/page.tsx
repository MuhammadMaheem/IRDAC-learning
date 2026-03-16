import type { Metadata } from 'next';
import {
  FeaturedResearchSection,
  HeroSection,
  ResearchToPracticeWave,
  ThreePillarsSection,
  WhatWeDoSection,
  WhoWeAreSection,
  WhoWeWorkWithSection,
} from '@/features/marketing/components/home';
import { PublicFooter } from '@/features/marketing/components/PublicFooter';

export const metadata: Metadata = {
  title: 'IRDAC Learning',
  description: 'Research, learning, and advisory platform for smarter decisions.',
};

export default function HomePage() {
  return (
    <div className="bg-white">
      <HeroSection />
      <WhoWeAreSection />
      <WhatWeDoSection />
      <ThreePillarsSection />
      <FeaturedResearchSection />
      <WhoWeWorkWithSection />
      <ResearchToPracticeWave />
      <PublicFooter />
    </div>
  );
}
