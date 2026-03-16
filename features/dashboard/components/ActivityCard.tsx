'use client';

import { CardContainer, ItemList } from '@/components/composite';
import { AvatarCircle } from '@/components/ui';
import type { ActivityItem } from '../types/dashboard.types';

interface ActivityCardProps {
  items: ActivityItem[];
}

export default function ActivityCard({ items }: ActivityCardProps) {
  return (
    <CardContainer title="My activity">
      <ItemList
        items={items}
        emptyMessage="No activity recorded yet."
        renderItem={(item) => (
          <div className="flex justify-between items-center px-4 py-2 bg-[#FAFAFA] rounded-lg border border-[var(--border-subtle)]">
            <div className="flex flex-col">
              <span className="text-[13px] font-semibold text-[var(--primary-red)] mb-1">
                {item.label}
              </span>
              <span className="text-[13px] font-normal text-[#555555]">{item.title}</span>
            </div>
            <AvatarCircle iconPath={item.iconPath} alt={item.label} />
          </div>
        )}
      />
    </CardContainer>
  );
}
