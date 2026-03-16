'use client';

import React, { ReactNode } from 'react';

interface ListCardProps {
  title: string;
  icon?: ReactNode;
  items: Array<any>;
  renderItem: (item: any, index: number) => ReactNode;
  onHeaderAction?: () => void;
  className?: string;
}

export function ListCard({
  title,
  icon,
  items,
  renderItem,
  onHeaderAction,
  className = '',
}: ListCardProps) {
  return (
    <div
      className={`bg-white border border-[var(--border-light)] rounded-[10px] p-[24px] shadow-[var(--card-shadow)] ${className}`}
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-[10px]">
        <div className="flex items-center gap-[8px]">
          {icon || (
            <span className="w-[8px] h-[8px] rounded-full bg-[var(--primary-red)] inline-block"></span>
          )}
          <h2 className="text-[17px] font-bold text-[var(--text-primary)]">{title}</h2>
        </div>
        {onHeaderAction && (
          <button
            onClick={onHeaderAction}
            className="text-[#CCCCCC] hover:text-[var(--primary-red)] text-[18px] transition-colors cursor-pointer w-6 h-6 flex items-center justify-center bg-[#fdecea] rounded-md leading-none"
            aria-label={`${title} action`}
          >
            +
          </button>
        )}
      </div>

      {/* Divider */}
      <hr className="border-t border-[#F0F0F0] mb-[16px] w-full" />

      {/* Items Container */}
      <div className="flex flex-col gap-[12px]">
        {items.map((item, index) => (
          <React.Fragment key={item.id || index}>{renderItem(item, index)}</React.Fragment>
        ))}
      </div>
    </div>
  );
}
