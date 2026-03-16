import React from 'react';
import Image from 'next/image';
import { ANNOUNCEMENT_GROUP_CARD_IMAGES, FannedCards } from '@/components/ui/fanned-cards';
import type { Announcement } from '../types/dashboard.types';

interface AnnouncementBannerProps {
  items: Announcement[];
}

export default function AnnouncementBanner({ items }: AnnouncementBannerProps) {
  return (
    <div className="w-full bg-[#0F0F0F] rounded-[12px] min-h-[200px] p-[32px_36px] mt-[28px] overflow-hidden relative flex items-center shadow-xl">
      {/* Background shape on the right */}
      <div className="absolute right-0 top-0 bottom-0 w-[406px] h-full z-0 opacity-100 mix-blend-screen overflow-hidden">
        <Image
          src="/images/abstract-background-design-rough-warm-middle-red-color 1-1.png"
          alt="bg-shape"
          fill
          className="object-cover object-right"
        />
      </div>

      <div className="w-full md:w-[60%] z-10 relative">
        <h2 className="text-[22px] font-bold !text-white mb-[16px]">Updates and Announcements</h2>
        <hr className="border-t border-white/10 w-full mb-[20px]" />

        {items.length > 0 ? (
          <div className="flex flex-col gap-[14px]">
            {items.map((item, i) => (
              <div key={`${item.type}-${i}`} className="flex flex-wrap items-center gap-2">
                <span className="text-[var(--primary-red)] font-bold text-[15px]">
                  {item.type} {item.type.includes(':') ? '' : ':'}
                </span>
                <span className="text-[#EEEEEE] font-normal text-[15px]">{item.content}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-[15px] text-white/70">No announcements available right now.</p>
        )}
      </div>

      <div className="hidden md:flex w-[40%] absolute right-0 top-0 bottom-0 items-center justify-end pr-[200px]">
        <FannedCards
          images={ANNOUNCEMENT_GROUP_CARD_IMAGES}
          cardWidth={100}
          cardHeight={140}
          className="z-[2] mr-8 mt-2"
        />
      </div>
    </div>
  );
}
