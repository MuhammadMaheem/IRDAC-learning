'use client';

import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardContainerProps {
  /** Card title */
  title: string;
  /** Optional icon/element to display next to title */
  icon?: ReactNode;
  /** Optional callback when header action button is clicked */
  onHeaderAction?: () => void;
  /** Main card content */
  children: ReactNode;
  /** Additional CSS classes */
  className?: string;
  /** Optional header action button label (default: '+') */
  headerActionLabel?: string;
}

/**
 * Generic card container component.
 * Replaces DashboardCard and ListCard.
 *
 * @example
 * ```tsx
 * // Simple card
 * <CardContainer title="Activities" icon={<Icon />}>
 *   <ActivityList />
 * </CardContainer>
 *
 * // With header action
 * <CardContainer
 *   title="My Items"
 *   onHeaderAction={() => navigate('/add')}
 * >
 *   <ItemRenderer />
 * </CardContainer>
 * ```
 */
export function CardContainer({
  title,
  icon,
  onHeaderAction,
  children,
  className = '',
  headerActionLabel = '+',
}: CardContainerProps) {
  return (
    <div
      className={cn(
        'bg-white border border-[var(--border-light)] rounded-[10px] p-[24px] shadow-[var(--card-shadow)]',
        className
      )}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-[10px]">
        <div className="flex items-center gap-[8px]">
          {icon || (
            <span className="w-[8px] h-[8px] rounded-full bg-[var(--primary-red)] inline-block" />
          )}
          <h2 className="text-[17px] font-bold text-[var(--text-primary)]">{title}</h2>
        </div>
        {onHeaderAction && (
          <button
            onClick={onHeaderAction}
            className="text-[#CCCCCC] hover:text-[var(--primary-red)] text-[18px] transition-colors cursor-pointer w-6 h-6 flex items-center justify-center bg-[#fdecea] rounded-md leading-none"
            aria-label={`${title} action`}
          >
            {headerActionLabel}
          </button>
        )}
      </div>

      {/* Divider */}
      <hr className="border-t border-[#F0F0F0] mb-[16px] w-full" />

      {/* Content */}
      {children}
    </div>
  );
}
