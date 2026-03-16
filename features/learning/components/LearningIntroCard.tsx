import Link from 'next/link';
import { Button, Card, CardContent } from '@/components/ui';
import { LearningIntroItem } from '../types/learning.types';

interface LearningIntroCardProps {
  item: LearningIntroItem;
}

export function LearningIntroCard({ item }: LearningIntroCardProps) {
  return (
    <Card className="rounded-lg border border-[#e0e0e0] bg-[#f4f4f4] shadow-none h-full">
      <CardContent className="p-4 md:p-5 flex flex-col h-full">
        <h3 className="m-0 text-[21px] font-semibold uppercase text-[#1f1f24]">{item.title}</h3>
        <div className="mt-3 h-px w-full bg-[#dddddd] shrink-0" />
        <p className="mt-4 max-w-110 text-[19px] leading-[1.65] text-[#26272d] flex-grow">
          {item.description}
        </p>
        <div className="mt-auto shrink-0 self-start">
          {item.actionHref ? (
            <Link
              href={item.actionHref}
              className="mt-4 inline-flex h-9 items-center justify-center rounded-sm bg-[#E8442C] px-6 text-[12px] font-bold uppercase tracking-[0.04em] !text-white transition-colors hover:bg-[#c93522]"
            >
              {item.buttonLabel}
            </Link>
          ) : (
            <Button
              size="sm"
              className="mt-4 h-9 rounded-sm bg-[#E8442C] px-6 text-[12px] font-bold uppercase tracking-[0.04em] !text-white hover:bg-[#c93522]"
            >
              {item.buttonLabel}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
