'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { CTACard, type CTACardItem } from '@/components/composite';

export default function AdvisoryCard() {
  const router = useRouter();

  const advisoryCta: CTACardItem[] = [
    {
      title: 'Advisory Inquires',
      description: 'Submit or check',
      btnText: 'EXPLORE ADVISORY',
      onBtnClick: () => {
        router.push('/advisory');
      },
    },
  ];

  return <CTACard items={advisoryCta} />;
}
