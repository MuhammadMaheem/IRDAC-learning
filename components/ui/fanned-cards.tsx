import React from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export interface FannedCardImages {
  left: string;
  center: string;
  right: string;
}

interface FannedCardsProps {
  images: FannedCardImages;
  className?: string;
  cardWidth?: string | number;
  cardHeight?: string | number;
}

export const ANNOUNCEMENT_GROUP_CARD_IMAGES: FannedCardImages = {
  left: '/images/aerial-view-business-data-analysis-graph.jpg',
  center:
    '/images/library-handsome-african-male-student-with-laptop-books-working-high-school-university-library-shallow-depth-field.jpg',
  right: '/images/business-brainstorming-graph-chart-report-data-concept.jpg',
};

export function FannedCards({
  images,
  className,
  cardWidth = 140,
  cardHeight = 200,
}: FannedCardsProps) {
  const cards = [
    { src: images.left, position: 'left' },
    { src: images.center, position: 'center' },
    { src: images.right, position: 'right' },
  ];

  return (
    <div
      className={cn('flex justify-center items-center relative', className)}
      style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
    >
      {cards.map((card) => {
        const isCenter = card.position === 'center';
        const isLeft = card.position === 'left';
        const isRight = card.position === 'right';

        let transform = '';
        let width = isCenter && typeof cardWidth === 'number' ? cardWidth * 1.1 : cardWidth;
        let height = cardHeight;

        if (isLeft) {
          transform =
            'translateX(-75%) translateY(10%) translateZ(-50px) rotateZ(-12deg) rotateY(15deg)';
        } else if (isRight) {
          transform =
            'translateX(75%) translateY(10%) translateZ(-50px) rotateZ(12deg) rotateY(-15deg)';
        } else {
          transform = 'translateX(0%) translateY(-5%) translateZ(50px) rotateZ(0deg) rotateY(0deg)';
        }

        return (
          <div
            key={card.src}
            className="absolute rounded-[16px] border-[1.5px] border-white/80 bg-[#333] transition-all duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.8)] origin-bottom"
            style={{
              width,
              height,
              transform,
            }}
          >
            <Image
              src={card.src}
              alt={`${card.position} Card`}
              fill
              className="object-cover transition-opacity duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
            />

            {/* Dark overlay for left/right cards */}
            <div
              className={cn(
                'absolute inset-0 bg-black/40 transition-opacity duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)]',
                isCenter ? 'opacity-0' : 'opacity-100'
              )}
            />

            {/* Bottom Fade for center card */}
            <div
              className={cn(
                'absolute bottom-[-1px] left-0 w-full h-[40%] bg-gradient-to-b from-transparent to-black pointer-events-none transition-opacity duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)]',
                isCenter ? 'opacity-100' : 'opacity-0'
              )}
            />
          </div>
        );
      })}
    </div>
  );
}
