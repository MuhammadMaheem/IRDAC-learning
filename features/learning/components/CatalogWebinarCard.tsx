import Image from 'next/image';
import { WebinarCatalogItem } from '../types/learning.types';

interface CatalogWebinarCardProps {
  item: WebinarCatalogItem;
  onWatchLive: (item: WebinarCatalogItem) => void;
}

export function CatalogWebinarCard({ item, onWatchLive }: CatalogWebinarCardProps) {
  return (
    <article className="grid grid-cols-[116px_1fr] gap-3 rounded-lg border border-[#dfe3e8] bg-[#f0f0f0] p-2.5">
      <div className="h-28 rounded-md bg-[#ebcfd7]" />

      <div className="min-w-0">
        <h3 className="truncate text-[38px] font-semibold leading-[1.02] text-[#24252f]">
          {item.title}
        </h3>

        <div className="mt-1.5 flex flex-wrap items-center gap-4 text-[16px] text-[#57595f]">
          <span className="inline-flex items-center gap-1.5">
            <Image src="/Icons/calendar.svg" alt="Date" width={12} height={12} />
            {item.date}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Image src="/Icons/message.svg" alt="Comments" width={12} height={12} />
            {item.comments}
          </span>
        </div>

        <div className="mt-3 flex items-end gap-3">
          <button
            type="button"
            onClick={() => onWatchLive(item)}
            className="inline-flex h-8 min-w-18 items-center justify-center rounded-sm bg-primary px-5 text-[10px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-primary-dark"
          >
            Watch Live
          </button>
          <div className="border-l border-[#cecece] pl-3 text-[11px] leading-[1.2] text-[#57595f]">
            <p>{item.part}</p>
            <p>{item.duration}</p>
          </div>
        </div>
      </div>
    </article>
  );
}
