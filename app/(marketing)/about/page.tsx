import type { Metadata } from 'next';
import Image from 'next/image';
import { PublicFooter } from '@/features/marketing/components/PublicFooter';
import {
  AdvisoryBoardCard,
  ExpertiseCard,
  SectionLabel,
} from '@/features/marketing/components/about';
import {
  ADVISORY_BOARD_MEMBERS,
  EXPERTISE_AREAS,
  HOW_WE_WORK_POINTS,
} from '@/features/marketing/constants/about.constants';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about IRDAC Learning leadership, governance, and advisory network.',
};

export default function AboutPage() {
  return (
    <div className="bg-neutral-100">
      <main className="mx-auto w-full max-w-[1200px] space-y-24 px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <section className="space-y-7">
          <SectionLabel label="People & Governance" withDivider />
          <h1 className="max-w-3xl text-4xl font-bold uppercase leading-[1.06] text-neutral-900 md:text-5xl lg:text-[56px]">
            OUR LEADERSHIP AND
            <br />
            GOVERNANCE APPROACH
          </h1>
          <p className="max-w-2xl text-[14px] leading-7 text-neutral-600">
            IRDAC Learning is built on the belief that strong ideas require intellectual
            accountability, collaboration, and perspective. Our work is guided by a small leadership
            core, supported by an independent Advisory Board and a flexible network of associate
            experts to ensure relevant, high-quality insight.
          </p>
        </section>

        <section className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="overflow-hidden rounded-xl shadow-sm">
            <Image
              src="/images/portrait-business-person-work.jpg"
              alt="Steve Biko"
              width={620}
              height={760}
              className="h-full min-h-[420px] w-full object-cover lg:min-h-[520px]"
            />
          </div>

          <div className="space-y-5">
            <SectionLabel label="Founder & Principal" withDivider />
            <h2 className="text-4xl font-bold uppercase leading-none text-neutral-900 md:text-5xl lg:text-[54px]">
              STEVE BIKO
            </h2>
            <p className="text-lg font-medium uppercase tracking-wide text-neutral-600 md:text-2xl">
              Founder, IRDAC Learning
            </p>
            <p className="max-w-xl text-[14px] leading-7 text-neutral-600">
              Biko Gwendo is a researcher, educator, and advisor working at the intersection of
              sustainable tourism, workforce development, and skills policy. His work focuses on
              practical financing mechanisms and governance models that support long-term learning
              ecosystems. IRDAC Learning was founded to bridge the gap between research, learning,
              and applied advisory, ensuring evidence informs both policy and practice.
            </p>
          </div>
        </section>

        <section className="space-y-12">
          <div className="space-y-4 text-center">
            <SectionLabel label="Advisory Board" centered withDivider />
            <p className="mx-auto max-w-3xl text-[14px] leading-7 text-neutral-600">
              IRDAC Learning is supported by an independent Advisory Board that provides strategic
              guidance, intellectual oversight, and sector insight. Advisors contribute their
              expertise on a non-executive basis and are not involved in day-to-day operations.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ADVISORY_BOARD_MEMBERS.map((advisor) => (
              <AdvisoryBoardCard
                key={`${advisor.name}-${advisor.role}`}
                name={advisor.name}
                role={advisor.role}
                description={advisor.description}
              />
            ))}
          </div>

          <p className="text-center text-[13px] italic text-neutral-600">
            Each Advisor brings experience in one or more of the following areas:
          </p>
        </section>

        <section className="space-y-12">
          <div className="space-y-4 text-center">
            <SectionLabel label="Associate Experts & Consulting Network" centered withDivider />
            <p className="mx-auto max-w-3xl text-[14px] leading-7 text-neutral-600">
              Depending on the scope, geography, and thematic focus of our work, IRDAC Learning
              collaborates with a network of associate experts and practitioners. This model allows
              us to assemble agile teams tailored to specific research, learning, or advisory
              questions while maintaining quality and relevance.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {EXPERTISE_AREAS.map((area) => (
              <ExpertiseCard key={area} title={area} />
            ))}
          </div>
        </section>
      </main>

      <section className="bg-primary py-20 text-white">
        <div className="mx-auto w-full max-w-[1200px] space-y-14 px-4 sm:px-6 lg:px-8">
          <div className="space-y-5">
            <SectionLabel label="How We Work" tone="light" />
            <p className="max-w-5xl text-[20px] leading-relaxed text-white md:text-[24px] lg:text-[28px]">
              IRDAC Learning operates through focused, evidence-driven engagements. We combine
              rigorous research, applied learning, and advisory services to support institutions
              seeking practical, sustainable solutions. Our approach is collaborative,
              context-aware, and grounded in real-world constraints.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_WE_WORK_POINTS.map((point, index) => (
              <article key={`${point}-${index}`} className="space-y-5">
                <div className="flex items-center gap-3">
                  <span
                    className="inline-flex h-7 w-7 rounded-full border border-white"
                    aria-hidden="true"
                  />
                  <span
                    className="h-px flex-1 border-t border-dashed border-white/60"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-[14px] leading-7 text-white">{point}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PublicFooter />
    </div>
  );
}
