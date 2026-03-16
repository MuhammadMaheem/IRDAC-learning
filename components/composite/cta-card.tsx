'use client';

import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface CTACardItem {
  /** Card title */
  title: string;
  /** Card description */
  description: string;
  /** CTA button text */
  btnText: string;
  /** Optional: CTA button click handler */
  onBtnClick?: () => void;
  /** Optional: Button link href (if no onClick) */
  btnHref?: string;
}

interface CTACardProps {
  /** Array of CTA items to render */
  items: CTACardItem[];
  /** Container grid class (Tailwind grid classes) */
  gridClassName?: string;
  /** Individual card class name */
  cardClassName?: string;
  /** Title class name */
  titleClassName?: string;
  /** Description class name */
  descriptionClassName?: string;
}

/**
 * Generic CTA card component rendered in a grid.
 * Replaces HeroCTA, AdvisoryCard, and FooterCTA patterns.
 *
 * @example
 * ```tsx
 * <CTACard
 *   items={[
 *     {
 *       title: 'Explore Research',
 *       description: 'Browse papers and insights',
 *       btnText: 'VIEW RESEARCH',
 *       onBtnClick: () => navigate('/research'),
 *     },
 *     // ... more items
 *   ]}
 * />
 * ```
 */
export function CTACard({
  items,
  gridClassName = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  cardClassName = '',
  titleClassName = '',
  descriptionClassName = '',
}: CTACardProps) {
  return (
    <div className={`grid ${gridClassName} gap-[20px]`}>
      {items.map((item, i) => (
        <div
          key={i}
          className={cn(
            'bg-white border border-[var(--border-light)] rounded-[10px] shadow-[var(--card-shadow)] p-[24px] min-h-[190px] flex flex-col justify-between',
            cardClassName
          )}
        >
          <div>
            <h2
              className={cn(
                'text-[20px] font-bold text-[var(--text-primary)] mb-[6px]',
                titleClassName
              )}
            >
              {item.title}
            </h2>
            <p className={cn('text-[14px] text-[#888888] mb-[24px]', descriptionClassName)}>
              {item.description}
            </p>
          </div>
          <button
            onClick={item.onBtnClick}
            className="bg-[var(--primary-red)] self-start mt-auto text-white text-[13px] font-bold tracking-[0.06em] py-[10px] px-[20px] rounded-[6px] hover:bg-[var(--primary-red-dark)] transition-colors w-fit uppercase border-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label={item.btnText}
          >
            {item.btnText}
          </button>
        </div>
      ))}
    </div>
  );
}
