'use client';

import { CardContainer, ItemList } from '@/components/composite';
import { AvatarCircle, ProgressBar } from '@/components/ui';
import type { LearningItem } from '../types/dashboard.types';

interface LearningsCardProps {
  items: LearningItem[];
}

export default function LearningsCard({ items }: LearningsCardProps) {
  return (
    <CardContainer title="My Learnings">
      <ItemList
        items={items}
        emptyMessage="No learning activity available yet."
        renderItem={(item) => (
          <div className="bg-[#FAFAFA] rounded-lg border border-[var(--border-subtle)] p-4">
            {item.type === 'course' ? (
              <div className="flex flex-col">
                <div className="flex mb-2">
                  <span className="text-[13px] font-semibold text-[var(--primary-red)] mr-1">
                    {item.label}
                  </span>
                  <span className="text-[13px] text-[#333333]">{item.title}</span>
                </div>
                <ProgressBar value={item.progress ?? 0} showPercentage />
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <div className="flex flex-col">
                  <span className="text-[13px] font-semibold text-[var(--primary-red)] mb-1">
                    {item.label}
                  </span>
                  <span className="text-[13px] text-[#333333]">{item.title}</span>
                </div>
                {item.iconPath && <AvatarCircle iconPath={item.iconPath} alt={item.label} />}
              </div>
            )}
          </div>
        )}
      />
    </CardContainer>
  );
}
