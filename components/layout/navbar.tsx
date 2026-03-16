'use client';

import React from 'react';
import Image from 'next/image';
import { useUiStore } from '@/stores/ui-store';

export function Navbar() {
  const toggleSidebar = useUiStore((s) => s.toggleSidebar);

  return (
    <header className="h-[80px] bg-white border-b border-[#EAEAEA] flex items-center justify-between px-[32px] w-full">
      {/* Left: Hamburger & Search Bar */}
      <div className="flex items-center gap-[40px] flex-1">
        {/* Hamburger (Visible on all sizes) */}
        <button
          onClick={toggleSidebar}
          className="cursor-pointer bg-transparent border-none flex items-center justify-center hover:opacity-75 transition-opacity"
        >
          <Image src="/Icons/Header/New/burger.svg" alt="Menu" width={28} height={28} />
        </button>

        {/* Search Bar aligned to the left */}
        <div className="relative w-full max-w-[600px] h-[48px] hidden md:block w-[45vw]">
          <input
            type="text"
            className="block w-full h-full pl-6 pr-[52px] bg-[#F9F9FB] rounded-full text-[14px] text-[#333333] placeholder-[#A0A0A0] focus:outline-none focus:ring-1 focus:ring-[var(--primary-red)] transition-all border-none"
            placeholder="Type any course here..."
          />
          <button className="absolute inset-y-0 right-0 pr-[20px] pl-3 flex items-center cursor-pointer bg-transparent border-none opacity-80 hover:opacity-100 transition-opacity">
            <Image src="/Icons/Header/New/search.svg" alt="Search" width={18} height={18} />
          </button>
        </div>
      </div>

      {/* Right: Icon Group */}
      <div className="flex items-center gap-[28px] shrink-0">
        {/* IRDAC Main Action Avatar / Button (Features Drop Shadow) */}
        <div className="w-[48px] h-[48px] rounded-lg  flex items-center justify-center  cursor-pointer  hover:scale-110 transition-transform duration-200">
          <Image
            src="/Icons/IRDAC-ICON-Fin.png"
            alt="IRDAC"
            width={50}
            height={50}
            className="object-contain"
          />
        </div>

        {/* Settings */}
        <button className="bg-transparent border-none cursor-pointer flex items-center justify-center relative hover:opacity-75 transition-opacity shrink-0">
          <Image
            src="/Icons/Header/New/Setting.svg"
            alt="Settings"
            width={24}
            height={24}
            className="opacity-70"
          />
        </button>

        {/* Notifications */}
        <button className="bg-transparent border-none cursor-pointer flex items-center justify-center relative hover:opacity-75 transition-opacity shrink-0">
          <Image
            src="/Icons/Header/New/Icon/Bell.svg"
            alt="Notifications"
            width={24}
            height={24}
            className="opacity-70"
          />
          <span className="absolute -top-[8px] -right-[8px] w-[20px] h-[20px] bg-[#ff745c] text-white text-[11px] font-bold flex items-center justify-center rounded-full border-[2px] border-white shadow-md">
            3
          </span>
        </button>

        {/* Flag */}
        <div className="w-[36px] h-[36px] rounded-full overflow-hidden cursor-pointer shrink-0 border-[2px] border-gray-200 hover:scale-105 transition-transform duration-200">
          <Image
            src="/Icons/Header/New/Icons/Flags/US.svg"
            alt="Language"
            width={36}
            height={36}
            className="object-cover"
          />
        </div>
      </div>
    </header>
  );
}
