import { Button } from '@/components/ui/button';
import { TabSwitcher, type TabSwitcherItem } from '@/components/ui/tab-switcher';
import { PILLAR_TABS } from '@/features/marketing/constants/home.constants';

function PillarPanel({
  leftText,
  rightText,
  leftTags,
  rightTags,
}: {
  leftText: string;
  rightText: string;
  leftTags: readonly string[];
  rightTags: readonly string[];
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      {/* Left Card */}
      <article className="relative flex flex-col justify-between space-y-12 rounded-[24px] border border-[#2f2f2f] bg-[#1c1c1c] p-8 md:p-10">
        <div className="space-y-10">
          <p className="text-[17px] font-normal leading-[1.8] text-[#B8B8B8]">{leftText}</p>
          <div className="grid gap-4 sm:grid-cols-2">
            {leftTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#3E3E3E] bg-transparent px-6 text-center text-[13.5px] font-normal tracking-wide text-[#E6E6E6] transition-colors hover:bg-[#2A2A2A]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-between pt-8">
          <Button className="h-[46px] rounded-[6px] bg-[#FF5845] px-7 text-[12px] font-bold tracking-wider text-white hover:bg-[#e04d3c]">
            BROWSE COURSES
          </Button>
          <div className="flex items-center gap-2 pb-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#888888]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#444444]" />
          </div>
        </div>
      </article>

      {/* Right Card */}
      <article className="relative flex flex-col justify-between space-y-12 rounded-[24px] border border-[#2f2f2f] bg-[#1c1c1c] p-8 md:p-10">
        <div className="space-y-10">
          <p className="text-[17px] font-normal leading-[1.8] text-[#B8B8B8]">{rightText}</p>
          <div className="flex flex-col gap-4">
            {rightTags.map((tag) => (
              <span
                key={tag}
                className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full border border-[#3E3E3E] bg-transparent px-6 text-center text-[13.5px] font-normal tracking-wide text-[#E6E6E6] transition-colors hover:bg-[#2A2A2A]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-end justify-between pt-8">
          <Button className="h-[46px] rounded-[6px] bg-[#FF5845] px-7 text-[12px] font-bold tracking-wider text-white hover:bg-[#e04d3c]">
            BROWSE COURSES
          </Button>
          <div className="flex items-center gap-2 pb-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#888888]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#444444]" />
          </div>
        </div>
      </article>
    </div>
  );
}

export function ThreePillarsSection() {
  const tabs: TabSwitcherItem[] = PILLAR_TABS.map((tab) => ({
    id: tab.id,
    label: tab.label,
    content: (
      <PillarPanel
        leftText={tab.leftText}
        rightText={tab.rightText}
        leftTags={tab.leftTags}
        rightTags={tab.rightTags}
      />
    ),
  }));

  return (
    <section className="relative bg-black py-16 lg:py-24">
      {/* Top absolute orange bar */}
      <div className="absolute left-0 top-0 w-full">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-[8px] w-[500px] max-w-full bg-[#FF5845]" />
        </div>
      </div>

      <div className="mx-auto w-full max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-[22px] font-normal uppercase tracking-[0.04em] text-[#FF5845]">
          OUR WORK IS BUILT ON THREE PILLARS
        </h2>

        <TabSwitcher tabs={tabs} defaultTabId="research-insight" contentClassName="mt-10" />
      </div>

      {/* Bottom absolute orange bar */}
      <div className="absolute bottom-0 left-0 h-[8px] w-full bg-[#FF5845]" />
    </section>
  );
}
