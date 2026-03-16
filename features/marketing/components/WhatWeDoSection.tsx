import Image from 'next/image';
import { WHAT_WE_DO_CARDS } from '@/features/marketing/constants/home.constants';

export function WhatWeDoSection() {
  return (
    <section className="bg-[#F4F5F7] py-16 lg:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-14 flex flex-col items-center text-center">
          <div className="mb-5 h-[8px] w-[100px] bg-[#FF6455]" />
          <h2 className="mb-3 text-[32px] font-medium leading-tight tracking-wide text-black md:text-[40px] uppercase">
            WHAT WE DO AT IRDAC LEARNING
          </h2>
          <p className="text-[15px] font-light text-[#777777]">
            We bring together three powerful pillars:
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3 lg:gap-6">
          {WHAT_WE_DO_CARDS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col rounded-[12px] border border-[#d6d6d6] bg-[#F4F5F7] p-8 pb-12 transition-colors hover:shadow-sm"
            >
              <div className="mb-14 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border border-[#777777] bg-transparent">
                <Image
                  src={item.icon}
                  alt={`${item.title} icon`}
                  width={24}
                  height={24}
                  className="object-contain"
                />
              </div>
              <div className="space-y-4">
                <h3 className="text-[20px] font-bold text-[#FF6455]">{item.title}</h3>
                <p className="text-[14px] font-normal leading-[1.6] text-[#6b6b6b]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
