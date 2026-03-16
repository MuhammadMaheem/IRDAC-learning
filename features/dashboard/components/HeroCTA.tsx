'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { CTACard, type CTACardItem } from '@/components/composite';

export default function HeroCTA() {
  const router = useRouter();

  const ctaItems: CTACardItem[] = [
    {
      title: 'Explore research',
      description: 'Browse papers and insights',
      btnText: 'VIEW RESEARCH',
      onBtnClick: () => {
        router.push('/research');
      },
    },
    {
      title: 'My learning',
      description: 'View course and webinars',
      btnText: 'GO TO LEARNING',
      onBtnClick: () => {
        router.push('/dashboard/research/courses');
      },
    },
    {
      title: 'Saved Content',
      description: 'Access your saved materials',
      btnText: 'VIEW SAVED',
      onBtnClick: () => {
        router.push('/dashboard');
      },
    },
  ];

  return <CTACard items={ctaItems} />;
}
