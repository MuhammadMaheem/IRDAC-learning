import Image from 'next/image';
import { Button, Card, CardContent } from '@/components/ui';
import { LearningCourseItem } from '../types/learning.types';

interface LearningCourseCardProps {
  item: LearningCourseItem;
}

export function LearningCourseCard({ item }: LearningCourseCardProps) {
  return (
    <Card className="rounded-lg border border-[#e0e0e0] bg-[#f6f6f6] shadow-none h-full">
      <CardContent className="p-5 h-full flex flex-col">
        <div className="relative h-50 w-full overflow-hidden rounded-md shrink-0">
          <Image
            src={item.image}
            alt={item.title}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 33vw"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-5 text-[16px] text-[#5f6065]">
          <span className="inline-flex items-center gap-2">
            <Image src="/Icons/calendar.svg" alt="Date" width={14} height={14} />
            {item.date}
          </span>
          <span className="inline-flex items-center gap-2">
            <Image src="/Icons/message.svg" alt="Comments" width={14} height={14} />
            {item.comments}
          </span>
        </div>

        <p className="mt-4 text-[24px] leading-[1.65] text-[#26272d]">{item.description}</p>

        <div className="mt-auto pt-5 flex items-center gap-2 shrink-0">
          <Button
            size="sm"
            variant="secondary"
            className="h-9 min-w-26 rounded-sm bg-[#2d2e3a] px-7 text-[11px] font-semibold uppercase tracking-[0.04em] !text-white hover:bg-[#1f2029]"
          >
            View
          </Button>
          <Button
            size="sm"
            className="h-9 min-w-26 rounded-sm bg-[#E8442C] px-7 text-[11px] font-semibold uppercase tracking-[0.04em] !text-white hover:bg-[#c93522]"
          >
            Enroll
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
