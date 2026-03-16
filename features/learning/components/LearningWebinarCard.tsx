import Image from 'next/image';
import { Button, Card, CardContent } from '@/components/ui';
import { LearningWebinarItem } from '../types/learning.types';

interface LearningWebinarCardProps {
  item: LearningWebinarItem;
}

export function LearningWebinarCard({ item }: LearningWebinarCardProps) {
  return (
    <Card className="rounded-lg border border-[#e0e0e0] bg-[#f7f7f7] shadow-none h-full overflow-hidden">
      <CardContent className="p-3 h-full">
        <div className="flex flex-col sm:flex-row gap-4 h-full">
          <div className="w-full sm:w-[160px] h-[120px] sm:h-auto flex-shrink-0 rounded-md bg-[#edd2da]" />

          <div className="flex flex-col flex-1">
            <h3 className="m-0 text-[36px] font-semibold text-[#22222a] leading-none">{item.title}</h3>
            <div className="mt-2 flex flex-wrap items-center gap-5 text-[16px] text-[#57595f]">
              <span className="inline-flex items-center gap-2">
                <Image src="/Icons/calendar.svg" alt="Date" width={14} height={14} />
                {item.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Image src="/Icons/message.svg" alt="Comments" width={14} height={14} />
                {item.comments}
              </span>
            </div>

            <div className="mt-auto pt-4 flex items-end gap-4">
              <Button
                size="sm"
                className="h-8.5 rounded-sm bg-[#E8442C] px-7 text-[11px] font-semibold uppercase tracking-[0.04em] text-white hover:bg-[#c93522]"
              >
                Watch Live
              </Button>
              <div className="border-l border-[#d4d4d4] pl-3 text-[12px] text-[#5f6065]">
                <p className="m-0 leading-[1.2]">{item.part}</p>
                <p className="m-0 leading-[1.2]">{item.duration}</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
