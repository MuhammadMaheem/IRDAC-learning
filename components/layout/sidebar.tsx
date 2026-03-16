'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { QUICK_ACCESS_NAV, ACCOUNT_NAV } from '@/features/dashboard/constants/dashboard.constants';
import { useUiStore } from '@/stores/ui-store';
import { FilterDropdown } from '@/components/ui/filter-dropdown';

export function Sidebar() {
  const pathname = usePathname();
  const isOpen = useUiStore((s) => s.isSidebarOpen);
  const [isOurWorkOpen, setIsOurWorkOpen] = useState(true);
  const [filterYear, setFilterYear] = useState<string[]>([]);
  const [filterTopic, setFilterTopic] = useState<string[]>([]);
  const [filterContentType, setFilterContentType] = useState<string[]>([]);

  const isResearchPage = pathname.startsWith('/research');
  const subMenu = QUICK_ACCESS_NAV.filter((item) => item.isGrouped);
  const dashboardItem = QUICK_ACCESS_NAV.find((item) => item.id === 'dashboard');
  const ourWorkItem = QUICK_ACCESS_NAV.find((item) => item.id === 'our-work');

  const handleCheckboxChange = (
    value: string,
    state: string[],
    setState: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    if (state.includes(value)) {
      setState(state.filter((item) => item !== value));
    } else {
      setState([...state, value]);
    }
  };

  return (
    <aside
      className={`w-72 min-h-screen bg-black text-white font-sans flex flex-col select-none border-r border-[#1a1a1a] fixed top-0 left-0 z-50 transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}
    >
      {/* 1. Logo Section */}
      <div className="py-8 px-6 border-b border-[#1a1a1a]">
        <div className="bg-[var(--primary-red)] rounded-[10px] w-auto inline-flex items-center justify-center overflow-hidden py-2 px-5">
          <Image
            src="/Icons/Logo.jpg"
            alt="Brand Logo"
            width={80}
            height={28}
            className="object-contain mix-blend-screen"
          />
        </div>
      </div>

      {/* 2. Quick Access Section */}
      <div className="pt-8  flex-1 ">
        {isResearchPage ? (
          <>
            <h2 className="px-6 mb-4 !text-[var(--primary-red)] text-lg font-medium tracking-wide">
              Quick Access
            </h2>

            <div className="flex flex-col">
              <div className="flex items-center px-6 py-3 bg-[#331c19] relative">
                <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-[var(--primary-red)]" />
                <span className="text-[15px] font-medium text-[var(--primary-red)]">Filter By</span>
              </div>
            </div>

            <FilterDropdown
              title="Year"
              options={['2026', '2025', '2024', '2023']}
              selectedOptions={filterYear}
              onOptionChange={handleCheckboxChange}
              setState={setFilterYear}
              layout="grid"
              showAllText={true}
            />
            <FilterDropdown
              title="Topic"
              options={['Sustainability', 'Workforce', 'Economics']}
              selectedOptions={filterTopic}
              onOptionChange={handleCheckboxChange}
              setState={setFilterTopic}
              layout="flex"
            />
            <FilterDropdown
              title="Content Type"
              options={['Policy Insight', 'Research Paper', 'Brief']}
              selectedOptions={filterContentType}
              onOptionChange={handleCheckboxChange}
              setState={setFilterContentType}
              layout="flex"
            />
          </>
        ) : (
          <>
            <h2 className="px-6 mb-4 !text-[var(--primary-red)] text-xl font-semibold tracking-wide">
              Quick Access
            </h2>

            <nav className="flex flex-col">
              {/* Dashboard Item */}
              {dashboardItem && (
                <Link
                  href={dashboardItem.href}
                  className={`flex items-center px-6 py-3 cursor-pointer transition-colors relative ${
                    pathname === dashboardItem.href || dashboardItem.isActive
                      ? 'bg-[#331c19]'
                      : 'hover:bg-[#1a1a1a]'
                  }`}
                >
                  {(pathname === dashboardItem.href || dashboardItem.isActive) && (
                    <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[var(--primary-red)]" />
                  )}
                  {dashboardItem.icon && (
                    <Image
                      src={dashboardItem.icon}
                      alt="Dashboard"
                      width={24}
                      height={24}
                      className="mr-4 rounded-sm"
                      style={{
                        filter:
                          pathname === dashboardItem.href || dashboardItem.isActive
                            ? 'brightness(0) invert(1)'
                            : 'brightness(0) invert(1) opacity(0.7)',
                      }}
                    />
                  )}
                  <span className="text-[15px] text-white font-medium">Dashboard</span>
                </Link>
              )}

              {/* Our Work Toggle */}
              <div
                onClick={() => setIsOurWorkOpen(!isOurWorkOpen)}
                className="flex items-center px-6 py-3 cursor-pointer hover:bg-[#1a1a1a] transition-colors"
              >
                <span className="text-[15px] ml-[40px]">Our Work</span>
              </div>

              <div className="w-full h-px bg-[#1a1a1a] my-1" />

              {/* Dynamic Nested Children (Root Design) */}
              {isOurWorkOpen && (
                <ul className="flex flex-col pb-2">
                  {subMenu.map((item, index) => {
                    const isLast = index === subMenu.length - 1;
                    const isActive = pathname === item.href;

                    return (
                      <li key={item.id} className="relative flex items-center h-[44px]">
                        {/* Curved Connection Branch */}
                        <div className="absolute left-[39px] top-0 w-4 h-1/2 border-l-[1.5px] border-b-[1.5px] border-slate-600 rounded-bl-[10px]"></div>

                        {/* Continuing Vertical Drop Line (Hidden on the last item) */}
                        {!isLast && (
                          <div className="absolute left-[39px] top-1/2 bottom-0 w-[1.5px] bg-slate-600"></div>
                        )}

                        {/* Text Item */}
                        <Link
                          href={item.href}
                          className={`ml-[64px] text-[14px] cursor-pointer transition-colors w-full h-full flex items-center ${
                            isActive
                              ? 'text-[var(--primary-red)] font-medium'
                              : '!text-gray-300 hover:text-white'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </nav>
          </>
        )}
      </div>

      <div className="w-full h-px bg-[#1a1a1a]" />

      {/* 3. Account Section */}
      <div className="pt-6 flex-1 flex flex-col relative overflow-hidden">
        <div className="relative z-10 pb-4">
          {!isResearchPage && (
            <>
              <h2 className="px-6 mb-4 !text-[var(--primary-red)] text-xl font-semibold tracking-wide">
                Account
              </h2>
              <ul className="flex flex-col gap-1">
                {ACCOUNT_NAV.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.id}>
                      <Link
                        href={item.href}
                        className={`px-6 py-3 ml-[16px] text-[14px] block cursor-pointer transition-colors ${
                          isActive
                            ? 'text-[var(--primary-red)] font-medium'
                            : '!text-gray-300 hover:text-white hover:bg-[#1a1a1a] rounded-l-md'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>

        <div className="absolute z-0 bottom-0 left-0 right-0 top-32 pointer-events-none flex items-end opacity-20">
          <div
            className="relative w-full h-full min-h-[150px] mix-blend-screen"
            style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, black 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 100%)',
            }}
          >
            <Image
              src="/images/abstract-background-design-rough-warm-middle- bottom-red-color 1.png"
              alt="Sidebar Background"
              fill
              className="object-cover object-bottom"
              priority
            />
          </div>
        </div>
      </div>

      {/* 4. Log Out Button */}
      <button className="bg-[var(--primary-red)] z-10 hover:bg-[var(--primary-red-dark)] w-full py-4 px-6 flex items-center mt-auto border-none cursor-pointer transition-colors">
        <Image
          src="/Icons/Power Off.svg"
          alt="Logout Icon"
          width={24}
          height={24}
          className="mr-3 rounded-sm"
        />
        <span className="text-white font-medium text-[15px]">Log Out</span>
      </button>
    </aside>
  );
}
