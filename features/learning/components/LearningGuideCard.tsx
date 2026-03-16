import { Button, Card, CardContent } from '@/components/ui';
import { LearningGuideItem } from '../types/learning.types';

interface LearningGuideCardProps {
  item: LearningGuideItem;
}

export function LearningGuideCard({ item }: LearningGuideCardProps) {
  return (
    <Card className="rounded-lg border border-[#d9d9d9] bg-[#f4ecef] shadow-none">
      <CardContent className="p-4 md:p-5">
        <h3 className="m-0 text-[20px] font-semibold uppercase text-[#212229]">{item.title}</h3>
        <div className="mt-3 h-px w-full bg-[#d0ccd0]" />
        <p className="mt-3 text-[24px] leading-[1.45] text-[#5d5f66]">{item.description}</p>
        <Button
          size="sm"
          className="mt-5 h-9 rounded-sm bg-primary px-8 text-[11px] font-semibold uppercase tracking-[0.04em] text-white hover:bg-primary-dark"
        >
          {item.buttonLabel}
        </Button>
      </CardContent>
    </Card>
  );
}
