import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface CaseStudyCardProps {
  id: string;
  title: string;
  description: string;
  sector: string;
  image: string;
  className?: string;
}

export function CaseStudyCard({
  id,
  title,
  description,
  sector,
  image,
  className,
}: CaseStudyCardProps) {
  return (
    <article
      className={cn(
        'rounded-lg border border-[#e0e0e0] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]',
        className
      )}
    >
      <div className="relative overflow-hidden rounded-md">
        <Image
          src={image}
          alt={title}
          width={600}
          height={360}
          className="h-[170px] w-full object-cover"
          sizes="(max-width: 1024px) 100vw, 33vw"
        />
        <span className="absolute bottom-2 left-2 inline-flex rounded-[4px] bg-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.04em] text-white">
          {sector}
        </span>
      </div>

      <h3 className="mt-4 text-[22px] font-bold leading-[1.25] text-[#1a1a1a]">{title}</h3>
      <p className="mt-2 line-clamp-3 text-[14px] leading-[1.65] text-[#1a1a1a]">{description}</p>

      <div className="mt-5 flex items-center gap-2">
        <Link
          href={`/advisory/case-study/${id}`}
          className="inline-flex min-h-[36px] min-w-[102px] items-center justify-center rounded-[4px] bg-[#1a1a1a] px-4 text-[10px] font-bold uppercase tracking-[0.04em] !text-white transition-colors hover:bg-black"
        >
          Read More
        </Link>
        <Link
          href={`/advisory/case-study/${id}/edit`}
          className="inline-flex min-h-[36px] min-w-[78px] items-center justify-center rounded-[4px] bg-primary px-4 text-[10px] font-bold uppercase tracking-[0.04em] !text-white transition-colors hover:bg-primary-dark"
        >
          Edit
        </Link>
      </div>
    </article>
  );
}
