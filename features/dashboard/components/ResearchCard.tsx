'use client';

import { CardContainer, ItemList } from '@/components/composite';
import type { ResearchItem } from '../types/dashboard.types';

interface ResearchCardProps {
  items: ResearchItem[];
}

export default function ResearchCard({ items }: ResearchCardProps) {
  return (
    <CardContainer title="Latest Research & Insights">
      <ItemList
        items={items}
        emptyMessage="No published research available yet."
        renderItem={(item) => (
          <div className="bg-[#FAFAFA] rounded-lg border border-[var(--border-subtle)] p-4 flex flex-col">
            <span className="text-[13px] font-semibold text-[var(--primary-red)] mb-1">
              {item.label}
            </span>
            <span className="text-[13px] font-normal text-[#444444]">{item.title}</span>
          </div>
        )}
      />
    </CardContainer>
  );
}
