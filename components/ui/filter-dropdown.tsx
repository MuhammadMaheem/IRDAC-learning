'use client';

import React, { useState } from 'react';
import Image from 'next/image';

interface FilterDropdownProps {
  title: string;
  options: string[];
  selectedOptions: string[];
  onOptionChange: (
    value: string,
    state: string[],
    setState: React.Dispatch<React.SetStateAction<string[]>>
  ) => void;
  setState: React.Dispatch<React.SetStateAction<string[]>>;
  layout?: 'grid' | 'flex';
  showAllText?: boolean;
}

export function FilterDropdown({
  title,
  options,
  selectedOptions,
  onOptionChange,
  setState,
  layout = 'flex',
  showAllText = false,
}: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(true);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleCheckboxChange = (value: string) => {
    onOptionChange(value, selectedOptions, setState);
  };

  return (
    <div className="flex flex-col border-b border-[#1a1a1a]">
      <button
        onClick={toggleDropdown}
        className="flex justify-between items-center py-3 px-6 cursor-pointer bg-[#111111] border-b border-[#191919] hover:bg-[#1a1a1a] transition-colors w-full"
      >
        <span className="text-[14px] font-medium text-gray-300">{title}</span>
        <span
          className={`text-gray-400 text-xs transition-transform duration-300 ${isOpen ? 'rotate-180' : 'rotate-0'
            }`}
        >
          <Image
            src="/Icons/XMLID_467_-1.svg"
            alt="Drop"
            width={10}
            height={10}
            className="opacity-50 inline-block"
          />
        </span>
      </button>

      {isOpen && (
        <div
          className={
            (layout === 'grid' ? 'grid grid-cols-2 gap-y-3 gap-x-2' : 'flex flex-col gap-3.5') +
            ' mt-2 px-6 pt-2 pb-4 w-full'
          }
        >
          {options.map((option) => (
            <label
              key={option}
              className="flex items-center space-x-3 text-[13px] !text-gray-400 cursor-pointer !hover:text-gray-300 transition-colors py-1 pl-1 w-full"
            >
              <input
                type="checkbox"
                className="form-checkbox bg-transparent border border-gray-600 rounded-sm w-[16px] h-[16px] text-[var(--primary-red)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                checked={selectedOptions.includes(option)}
                onChange={() => handleCheckboxChange(option)}
              />
              <span className="leading-none">{option}</span>
            </label>
          ))}
          {showAllText && (
            <span className="text-[12px] text-[var(--primary-red)] mt-3 cursor-pointer hover:underline col-span-2">
              Show all
            </span>
          )}
        </div>
      )}
    </div>
  );
}
