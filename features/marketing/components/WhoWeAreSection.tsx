import Image from 'next/image';
import { WHO_WE_ARE_IMAGES } from '@/features/marketing/constants/home.constants';
import { CircularBadge } from '@/components/ui/circular-badge';

export function WhoWeAreSection() {
  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.3fr] lg:gap-14 lg:px-8">
        <div className="space-y-6 lg:max-w-md">
          <div className="space-y-3">
            <div className="h-[6px] w-[50px] bg-[#FF5845]" />
            <p className="text-[16px] font-normal uppercase tracking-[0.1em] text-[#FF5845]">
              About
            </p>
          </div>

          <h2 className="text-[40px] font-medium leading-tight text-[#111111] md:text-[46px]">
            WHO WE ARE?
          </h2>

          <div className="space-y-5 pt-2">
            <p className="max-w-[500px] text-[15px] font-light leading-[1.8] text-[#555555]">
              We are a knowledge-driven platform dedicated to empowering individuals and
              organizations through reliable research, practical learning, and expert advisory
              services.
            </p>
            <p className="max-w-[500px] text-[15px] font-light leading-[1.8] text-[#555555]">
              Our mission is to make high-quality insights, professional development, and strategic
              guidance accessible in one unified digital ecosystem.
            </p>
            <p className="max-w-[500px] text-[15px] font-light leading-[1.8] text-[#555555]">
              By combining industry research, skill-based learning programs, and personalized
              advisory support, we help professionals make informed decisions, solve real-world
              challenges, and achieve sustainable growth.
            </p>
          </div>
        </div>

        <div className="relative grid grid-cols-3 gap-3 md:gap-4 lg:gap-5">
          <CircularBadge className="absolute left-[0%] top-[25%] z-20 h-32 w-32 -translate-x-1/2 -translate-y-1/2 md:h-40 md:w-40" />

          {WHO_WE_ARE_IMAGES.map((image) => (
            <div
              key={image.src}
              className="relative h-[340px] w-full overflow-hidden rounded-[32px] sm:h-[420px] lg:h-[480px]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(min-width: 1024px) 20vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
