'use client';

import Image from 'next/image';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  dropdownLabel: string;
  dropdownValue: string;
  dropdownOptions: string[];
  tabs: string[];
  activeTab: string;
  onDropdownChange: (value: string) => void;
  onTabChange: (value: string) => void;
  className?: string;
}

export function FilterBar({
  dropdownLabel,
  dropdownValue,
  dropdownOptions,
  tabs,
  activeTab,
  onDropdownChange,
  onTabChange,
  className,
}: FilterBarProps) {
  return (
    <div className={cn('flex flex-wrap items-center gap-4', className)}>
      <p className="text-[16px] font-semibold text-[#1a1a1a]">Filter by:</p>

      <label className="relative inline-flex">
        <span className="sr-only">{dropdownLabel}</span>
        <select
          value={dropdownValue}
          onChange={(event) => onDropdownChange(event.target.value)}
          className="h-11 min-w-[132px] appearance-none rounded-[6px] border-none bg-primary px-4 pr-8 text-[14px] font-semibold text-white focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={dropdownLabel}
        >
          {dropdownOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
          <Image
            src="Icons/XMLID_467_.svg"
            alt="dropdown icon"
            width={12}
            height={12}
            className="text-white"
          />
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => onTabChange(tab)}
            className={cn(
              'bg-transparent p-0 text-[14px] transition-colors',
              activeTab === tab ? 'font-semibold text-[#1a1a1a]' : 'font-medium text-[#4f4f4f]'
            )}
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
}
