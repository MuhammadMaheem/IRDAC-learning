'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export interface TabSwitcherItem {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabSwitcherProps {
  tabs: TabSwitcherItem[];
  defaultTabId?: string;
  className?: string;
  tabListClassName?: string;
  tabClassName?: string;
  contentClassName?: string;
}

export function TabSwitcher({
  tabs,
  defaultTabId,
  className,
  tabListClassName,
  tabClassName,
  contentClassName,
}: TabSwitcherProps) {
  const firstTabId = tabs[0]?.id;
  const [activeTabId, setActiveTabId] = useState(defaultTabId ?? firstTabId);

  const activeTab = tabs.find((tab) => tab.id === activeTabId) ?? tabs[0];

  if (!activeTab) {
    return null;
  }

  return (
    <div className={cn('space-y-8', className)}>
      <div className={cn('flex flex-wrap gap-4', tabListClassName)} aria-label="Section tabs">
        {tabs.map((tab) => {
          const isActive = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTabId(tab.id)}
              className={cn(
                'min-h-[46px] rounded-md border px-6 py-2.5 text-[12px] font-medium uppercase tracking-wider transition-colors',
                isActive
                  ? 'border-[#3a3a3a] bg-[#2b2b2b] text-white'
                  : 'border-[#2a2a2a] bg-transparent text-[#888888] hover:border-[#3a3a3a] hover:text-white',
                tabClassName
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className={cn('w-full', contentClassName)}>{activeTab.content}</div>
    </div>
  );
}
