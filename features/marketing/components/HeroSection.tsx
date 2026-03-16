'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ANNOUNCEMENT_GROUP_CARD_IMAGES, FannedCards } from '@/components/ui/fanned-cards';

export function HeroSection() {
  const [cardOrder, setCardOrder] = useState([
    ANNOUNCEMENT_GROUP_CARD_IMAGES.left,
    ANNOUNCEMENT_GROUP_CARD_IMAGES.center,
    ANNOUNCEMENT_GROUP_CARD_IMAGES.right,
  ]);

  const handleNext = () => {
    setCardOrder(([left, center, right]) => [center, right, left]);
  };

  const handlePrevious = () => {
    setCardOrder(([left, center, right]) => [right, left, center]);
  };

  const heroCardImages = {
    left: cardOrder[0],
    center: cardOrder[1],
    right: cardOrder[2],
  };

  return (
    <section className="relative overflow-hidden bg-black py-16 lg:py-20 lg:min-h-[650px] flex items-center">
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/online-travel-blog-website-provide-travel-information-social-media-snugly.jpg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>
      <div className="relative z-10 mx-auto grid w-full max-w-300 items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
        <div className="space-y-8 flex flex-col items-center ">
          <div className="relative h-86 w-full max-w-[320px] sm:max-w-130 sm:h-100 lg:h-110">
            <div className="absolute inset-0 flex items-center justify-center lg:justify-start">
              <FannedCards
                images={heroCardImages}
                cardWidth={150}
                cardHeight={260}
                className="h-full w-full scale-[0.7] sm:scale-[0.85] lg:scale-[1]"
              />
            </div>
          </div>

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous hero slide"
              onClick={handlePrevious}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-white/10"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              aria-label="Next hero slide"
              onClick={handleNext}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white text-white transition-colors hover:bg-white/10"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        <div className="space-y-6 flex flex-col justify-center">
          <h1 className="text-4xl font-bold uppercase leading-[1.1] text-white sm:text-5xl lg:text-[56px] text-balance">
            <span className="text-[#FC6B5B]">Turning Research</span>
            <br />
            <span className="inline-flex items-center gap-3 text-[#FC6B5B] whitespace-nowrap mt-2">
              <svg width="80" height="24" viewBox="0 0 60 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 12H58M58 12L46 0M58 12L46 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Into Action
            </span>
          </h1>

          <h2 className="max-w-140 text-xl font-bold uppercase leading-[1.3] !text-white md:text-[28px] text-balance tracking-wide">
            Research, Learning & Expert Advisory Platform for Smarter Decisions
          </h2>

          <p className="max-w-140 text-[18px] leading-[1.6] text-white/70">
            Start your journey with a leading research and online learning platform designed for
            growth, innovation, and informed decision-making.
          </p>

          <Button
            variant="default"
            className="rounded-md bg-[#FC6B5B] px-8 py-6 text-[13px] font-bold uppercase tracking-[0.04em] text-white hover:bg-[#E65545] w-fit"
          >
            GET STARTED NOW
          </Button>
        </div>
      </div>
    </section>
  );
}
