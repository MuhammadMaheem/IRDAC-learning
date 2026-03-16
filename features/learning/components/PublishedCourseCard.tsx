import Image from 'next/image';
import Link from 'next/link';
import { CourseCardItem } from '../types/course-management.types';

interface PublishedCourseCardProps {
  item: CourseCardItem;
}

export function PublishedCourseCard({ item }: PublishedCourseCardProps) {
  return (
    <article className="rounded-lg border border-[#e2e2e2] bg-[#f7f7f7] p-4">
      <div className="relative h-28 w-full overflow-hidden rounded-md">
        <Image src={item.image} alt={item.title} fill className="object-cover" sizes="320px" />
      </div>

      <div className="mt-3 flex items-center gap-2 text-[12px] text-[#5f6065]">
        <span className="inline-flex items-center gap-1">
          <Image src="/Icons/calendar.svg" alt="Date" width={12} height={12} />
          {item.date}
        </span>
        <span className="text-[#e8442c]">({item.durationLabel})</span>
      </div>

      <h3 className="mt-2 text-[15px] font-semibold text-[#1a1a1a]">{item.title}</h3>
      <p className="mt-1 text-[12px] text-[#5f6065]">{item.instructorName}</p>
      <p className="mt-3 text-[14px] leading-6 text-[#303239]">{item.description}</p>

      <Link
        href="/dashboard/research/course"
        className="mt-4 inline-flex h-8 min-w-18 items-center justify-center rounded-sm bg-[#2d2e3a] px-5 text-[10px] font-semibold uppercase tracking-[0.04em] !text-white transition-colors hover:bg-[#1f2029]"
      >
        View
      </Link>
    </article>
  );
}
