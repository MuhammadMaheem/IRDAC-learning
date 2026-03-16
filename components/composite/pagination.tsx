'use client';

import { cn } from '@/lib/utils';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export function Pagination({ currentPage, totalPages, onPageChange, className }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav aria-label="Pagination" className={cn('flex justify-center', className)}>
      <ul className="inline-flex items-center gap-1 rounded-[4px] bg-[#ededed] px-2 py-1">
        <li>
          <button
            type="button"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            className="inline-flex h-6 min-w-6 items-center justify-center rounded-[3px] px-1 text-[12px] text-[#6b6b6b] transition-colors hover:bg-[#e0e0e0]"
            aria-label="Previous page"
          >
            {'<'}
          </button>
        </li>
        {pages.map((page) => (
          <li key={page}>
            <button
              type="button"
              onClick={() => onPageChange(page)}
              className={cn(
                'inline-flex h-6 min-w-6 items-center justify-center rounded-[3px] px-1 text-[12px] font-medium transition-colors',
                page === currentPage ? 'bg-primary text-white' : 'text-[#6b6b6b] hover:bg-[#e0e0e0]'
              )}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            className="inline-flex h-6 min-w-6 items-center justify-center rounded-[3px] px-1 text-[12px] text-[#6b6b6b] transition-colors hover:bg-[#e0e0e0]"
            aria-label="Next page"
          >
            {'>'}
          </button>
        </li>
      </ul>
    </nav>
  );
}
