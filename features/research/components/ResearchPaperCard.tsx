import Image from 'next/image';
import Link from 'next/link';
import { ResearchPaperItem } from '../types/research-paper.types';

interface ResearchPaperCardProps {
  item: ResearchPaperItem;
}

export function ResearchPaperCard({ item }: ResearchPaperCardProps) {
  const downloadHref = `/api/public/research/${item.id}/download`;

  return (
    <article className="rounded-[10px] border border-[#e1e1e1] bg-[#f5f5f5] p-4 shadow-[0_2px_8px_rgba(26,26,26,0.07)] transition-shadow hover:shadow-[0_4px_14px_rgba(26,26,26,0.13)]">
      <div className="flex h-39.5 w-full flex-col items-center justify-center rounded-md bg-[#ececec] px-4 text-center">
        <h3 className="text-[40px] font-bold leading-[1.02] text-[#1a1a1a] line-clamp-2">{item.title}</h3>
        <p className="mt-1 text-[13px] font-semibold text-[#e8442c]">{item.policyInsight}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#6b6b6b]">
        <div className="flex items-center gap-1.5">
          <Image src="/Icons/calendar.svg" alt="Date" width={12} height={12} />
          <span>{item.date}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Image src="/Icons/message.svg" alt="Comments" width={12} height={12} />
          <span>{item.comments}</span>
        </div>
      </div>

      <p className="mt-3 line-clamp-3 min-h-16 text-[14px] leading-7 text-[#1a1a1a]">
        {item.description}
      </p>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <Link
          href={`/research/${item.id}`}
          className="inline-flex h-9 items-center justify-center rounded-sm bg-[#1a1a1a] px-3 text-[10px] font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-black"
        >
          View Research
        </Link>
        <a
          href={downloadHref}
          className="inline-flex h-9 items-center justify-center rounded-sm bg-[#e8442c] px-3 text-[10px] font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#c93522]"
        >
          Download PDF
        </a>
      </div>
    </article>
  );
}
