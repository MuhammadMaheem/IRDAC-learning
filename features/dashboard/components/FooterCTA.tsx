import React from 'react';

export default function FooterCTA() {
  return (
    <div className="w-full py-[24px] flex items-center flex-wrap gap-[12px] md:gap-[20px] justify-start md:justify-start">
      <span className="text-[15px] text-[#333333] font-normal">
        Looking for something specific?{' '}
        <span className="text-[var(--primary-red)] font-medium underline cursor-pointer ml-1 hover:text-[var(--primary-red-dark)]">
          Contact
        </span>
      </span>
      <div className="flex gap-[12px] ml-0 md:ml-4">
        <button className="bg-[var(--primary-red)] text-white text-[13px] font-bold py-[10px] px-[20px] rounded-[6px] tracking-[0.04em] uppercase hover:bg-[var(--primary-red-dark)] transition-colors border-none cursor-pointer">
          IRDAC LEARNING
        </button>
        <button className="bg-[#3A3A3A] text-white text-[13px] font-bold py-[10px] px-[20px] rounded-[6px] tracking-[0.04em] uppercase hover:bg-[#222222] transition-colors border-none cursor-pointer">
          BROWSE ALL CONTENT
        </button>
      </div>
    </div>
  );
}
