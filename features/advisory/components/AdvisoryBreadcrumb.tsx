import Image from 'next/image';
import { cn } from '@/lib/utils';

interface AdvisoryBreadcrumbProps {
  items: [string, string];
  className?: string;
}

export function AdvisoryBreadcrumb({ items, className }: AdvisoryBreadcrumbProps) {
  return (
    <div className={cn('mb-3 flex items-center text-[13px] font-medium text-[#6b6b6b]', className)}>
      <Image src="/Icons/Path 2-1.svg" alt="Arrow" width={6} height={6} />
      <span className="mx-2">{items[0]}</span>
      <Image src="/Icons/Path 2.svg" alt="Arrow" width={6} height={6} />
      <span className="mx-2 text-primary">{items[1]}</span>
    </div>
  );
}
