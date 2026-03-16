import Image from 'next/image';
import Link from 'next/link';
import { CourseCatalogItem } from '../types/learning.types';

interface CatalogCourseCardProps {
  item: CourseCatalogItem;
  viewHref: string;
  enrollHref: string;
}

export function CatalogCourseCard({ item, viewHref, enrollHref }: CatalogCourseCardProps) {
  return (
    <article className="rounded-lg border border-[#e2e2e2] bg-[#ececec] p-4 shadow-none h-full flex flex-col">
      <div className="relative h-36 w-full overflow-hidden rounded-md shrink-0">
        <Image
          src={item.image}
          alt="Course thumbnail"
          fill
          className="object-cover"
          sizes="360px"
        />
      </div>

      <div className="mt-3 flex items-center gap-5 text-[13px] text-[#5f6065]">
        <span className="inline-flex items-center gap-1.5">
          <Image src="/Icons/calendar.svg" alt="Date" width={11} height={11} />
          {item.date}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Image src="/Icons/message.svg" alt="Comments" width={11} height={11} />
          {item.comments}
        </span>
      </div>

      <p className="mt-3 min-h-16 text-[14px] leading-7 text-[#303239]">{item.description}</p>

      <div className="mt-auto pt-4 flex items-center gap-2 shrink-0">
        <Link
          href={viewHref}
          className="inline-flex h-8 min-w-18 items-center justify-center rounded-sm bg-[#2d2e3a] px-5 text-[10px] font-semibold uppercase tracking-[0.04em] !text-white transition-colors hover:bg-[#1f2029]"
        >
          View
        </Link>
        <Link
          href={enrollHref}
          className="inline-flex h-8 min-w-18 items-center justify-center rounded-sm bg-[#E8442C] px-5 text-[10px] font-semibold uppercase tracking-[0.04em] !text-white transition-colors hover:bg-[#c93522]"
        >
          Enroll
        </Link>
      </div>
    </article>
  );
}
