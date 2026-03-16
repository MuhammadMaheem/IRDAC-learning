import Image from 'next/image';
import { SectionHeading } from '@/components/ui/section-heading';
import { FEATURED_RESEARCH_IMAGES } from '@/features/marketing/constants/home.constants';

export function FeaturedResearchSection() {
  return (
    <section className="bg-white py-16 lg:py-20">
      <div className="mx-auto w-full max-w-300 space-y-9 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          title="Cultivating Tomorrow's Tourism Workforce"
          subtitle="This research examines how tourism levy revenues are mobilized and deployed, and what this reveals about workforce investment priorities, institutional capacity, and the long-term sustainability of the tourism sector."
          titleClassName="text-[34px] md:text-[46px]"
          subtitleClassName="max-w-4xl"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURED_RESEARCH_IMAGES.map((item, index) => (
            <div key={`${item.src}-${index}`} className="relative h-30 overflow-hidden rounded-xl">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes="(min-width: 1024px) 24vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
