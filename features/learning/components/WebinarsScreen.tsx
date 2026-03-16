'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { CatalogWebinarCard } from './CatalogWebinarCard';
import { WebinarPlayerModal } from './WebinarPlayerModal';
import { WebinarCatalogItem } from '../types/learning.types';
import { useWebinars } from '../queries/use-webinars';

type WebinarApiItem = {
  id: string;
  title: string;
  date: string;
  part?: string | null;
  duration: string;
  thumbnail?: string | null;
};

export function WebinarsScreen() {
  const [activeWebinar, setActiveWebinar] = useState<WebinarCatalogItem | null>(null);
  const { data, isLoading, isError } = useWebinars({ page: 1, pageSize: 16 });

  const [leftColumn, rightColumn] = useMemo(() => {
    const webinars = ((data?.data as WebinarApiItem[] | undefined) ?? []).map((item) => ({
      id: item.id,
      title: item.title,
      date: item.date,
      comments: 'Comment (06)',
      part: item.part || 'Upcoming session',
      duration: item.duration,
      thumbnail: item.thumbnail || '/images/course 2.jpg',
    }));

    const midpoint = Math.ceil(webinars.length / 2);
    return [webinars.slice(0, midpoint), webinars.slice(midpoint)];
  }, [data?.data]);

  return (
    <>
      <main className="min-h-full bg-[#f1f1f1] px-4 py-6 md:px-8 md:py-8">
        <div className="mx-auto w-full max-w-380">
          <div className="mb-3 flex items-center text-[13px] font-medium text-[#50525a]">
            <Image src="/Icons/Path 2-1.svg" alt="Arrow" width={6} height={6} />
            <span className="mx-2">Research and Insight</span>
            <Image src="/Icons/Path 2.svg" alt="Arrow" width={6} height={6} />
            <span className="mx-2 text-primary">Policy Insight no. 01/2026</span>
          </div>

          <div className="mb-6">
            <h1 className="text-[52px] font-bold uppercase leading-[1.03] text-[#12131a]">
              Course Title
            </h1>
            <p className="mt-2 text-[24px] leading-[1.4] text-[#303239]">
              Explore our courses, webinars, and learning resources to enhance your knowledge.
            </p>
          </div>

          {isLoading ? (
            <div className="rounded-lg border border-[#d8d8d8] bg-white p-6 text-sm text-[#5f6065]">
              Loading webinars...
            </div>
          ) : isError ? (
            <div className="rounded-lg border border-[#f0c7c2] bg-[#fff5f3] p-6 text-sm text-[#a53c2f]">
              Unable to load webinars right now.
            </div>
          ) : leftColumn.length === 0 && rightColumn.length === 0 ? (
            <div className="rounded-lg border border-[#d8d8d8] bg-white p-6 text-sm text-[#5f6065]">
              No webinars are available yet.
            </div>
          ) : (
            <section className="grid grid-cols-1 gap-8 xl:grid-cols-2">
              <div className="space-y-3">
                {leftColumn.map((item) => (
                  <CatalogWebinarCard key={item.id} item={item} onWatchLive={setActiveWebinar} />
                ))}
              </div>
              <div className="space-y-3">
                {rightColumn.map((item) => (
                  <CatalogWebinarCard key={item.id} item={item} onWatchLive={setActiveWebinar} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <WebinarPlayerModal
        isOpen={Boolean(activeWebinar)}
        title={activeWebinar?.title ?? 'Webinar Title'}
        thumbnail={activeWebinar?.thumbnail ?? '/images/course 2.jpg'}
        onClose={() => setActiveWebinar(null)}
      />
    </>
  );
}
