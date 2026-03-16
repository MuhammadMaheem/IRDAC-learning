'use client';

import React, { ReactNode } from 'react';

export interface ItemListProps<T> {
  /** Array of items to render */
  items: T[];
  /** Render function for each item */
  renderItem: (item: T, index: number) => ReactNode;
  /** Container class name */
  className?: string;
  /** Gap between items (Tailwind class) */
  gap?: string;
  /** Whether to show empty state */
  emptyMessage?: string;
}

/**
 * Generic list renderer component.
 * Powers cards like ActivityCard, LearningsCard, ResearchCard.
 *
 * @example
 * ```tsx
 * <ItemList<Activity>
 *   items={activities}
 *   renderItem={(activity) => (
 *     <div className="p-4">
 *       <h3>{activity.title}</h3>
 *       <p>{activity.description}</p>
 *     </div>
 *   )}
 * />
 * ```
 */
export function ItemList<T>({
  items,
  renderItem,
  className = 'flex flex-col',
  gap = 'gap-[12px]',
  emptyMessage = 'No items to display',
}: ItemListProps<T>) {
  if (items.length === 0) {
    return (
      <div className={cn('text-center text-[var(--text-secondary)]', className)}>
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className={`${className} ${gap}`}>
      {items.map((item, index) => (
        <React.Fragment key={index}>{renderItem(item, index)}</React.Fragment>
      ))}
    </div>
  );
}

// Helper for conditional classes
function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
