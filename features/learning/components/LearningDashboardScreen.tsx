'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PageHeader } from '@/components/composite';
import {
  LearningCourseCard,
  LearningGuideCard,
  LearningIntroCard,
  LearningSectionHeader,
  LearningWebinarCard,
} from '@/features/learning/components';
import { LEARNING_INTRO_CARDS } from '@/features/learning/constants/learning.constants';
import { useCourses } from '@/features/learning/queries/use-courses';
import { useLearningGuides } from '@/features/learning/queries/use-learning-guides';
import { useWebinars } from '@/features/learning/queries/use-webinars';
import type {
  LearningCourseItem,
  LearningGuideItem,
  LearningWebinarItem,
} from '@/features/learning/types/learning.types';

type CourseApiItem = {
  id: string;
  title: string;
  description: string;
  image?: string | null;
  schedule?: string | null;
};

type WebinarApiItem = {
  id: string;
  title: string;
  date: string;
  part?: string | null;
  duration: string;
};

type GuideApiItem = {
  id: string;
  title: string;
  description: string;
  buttonLabel: string;
};

function SectionState({ message, tone = 'default' }: { message: string; tone?: 'default' | 'error' }) {
  return (
    <div
      className={
        tone === 'error'
          ? 'rounded-lg border border-[#f0c7c2] bg-[#fff5f3] p-5 text-sm text-[#a53c2f]'
          : 'rounded-lg border border-[#d8d8d8] bg-white p-5 text-sm text-[#5f6065]'
      }
    >
      {message}
    </div>
  );
}

export function LearningDashboardScreen() {
  const webinarsQuery = useWebinars({ page: 1, pageSize: 4 });
  const coursesQuery = useCourses({ page: 1, pageSize: 3 });
  const guidesQuery = useLearningGuides();

  const webinars: LearningWebinarItem[] = ((webinarsQuery.data?.data as WebinarApiItem[] | undefined) ?? []).map(
    (item) => ({
      id: item.id,
      title: item.title,
      date: item.date,
      comments: 'Comment (06)',
      part: item.part || 'Upcoming session',
      duration: item.duration,
    })
  );

  const courses: LearningCourseItem[] = ((coursesQuery.data?.data as CourseApiItem[] | undefined) ?? []).map(
    (item) => ({
      id: item.id,
      title: item.title,
      date: item.schedule || 'Schedule to be announced',
      comments: 'Comment (06)',
      description: item.description,
      image: item.image || '/images/course 1.jpg',
    })
  );

  const guides: LearningGuideItem[] = ((guidesQuery.data?.data as GuideApiItem[] | undefined) ?? []).map(
    (item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      buttonLabel: item.buttonLabel,
    })
  );

  return (
    <main className="min-h-full bg-[#f1f1f1] px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto w-full max-w-380">
        <div className="mb-4 flex items-center text-[13px] font-medium text-[#50525a]">
          <Image src="/Icons/Path 2-1.svg" alt="Arrow" width={6} height={6} />
          <span className="mx-2">Research and Insight</span>
          <Image src="/Icons/Path 2.svg" alt="Arrow" width={6} height={6} />
          <span className="mx-2 text-primary">Policy Insight no. 01/2026</span>
        </div>

        <PageHeader
          title="Welcome To Learning"
          description="Explore our courses, webinars, and learning resources to enhance your knowledge."
          titleClassName="text-[52px] md:text-[56px]"
          descriptionClassName="max-w-[980px] text-[24px] md:text-[26px] text-[#303239]"
        />

        <section className="rounded-lg border border-[#d8d8d8] bg-[#f1f1f1] p-3 md:p-4">
          <div className="grid grid-cols-1 !text-white gap-3 md:grid-cols-2">
            {LEARNING_INTRO_CARDS.map((item) => (
              <LearningIntroCard key={item.id} item={item} />
            ))}
          </div>
        </section>

        <section className="mt-7">
          <LearningSectionHeader
            title="Upcoming Webinars"
          />
          {webinarsQuery.isLoading ? (
            <SectionState message="Loading webinars..." />
          ) : webinarsQuery.isError ? (
            <SectionState message="Unable to load webinars right now." tone="error" />
          ) : webinars.length === 0 ? (
            <SectionState message="No webinars are available yet." />
          ) : (
            <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
              {webinars.map((item) => (
                <LearningWebinarCard key={item.id} item={item} />
              ))}
            </div>
          )}
          <div className="mt-6 flex justify-center">
            <Link
              href="/dashboard/research/papers"
              className="inline-flex h-10 min-w-30 items-center justify-center rounded-sm bg-[#2d2e3a] px-8 text-[11px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#1f2029]"
              style={{ color: 'white' }}
            >
              View
            </Link>
          </div>
        </section>

        <section className="mt-8">
          <LearningSectionHeader
            title="Popular Courses"
            actionLabel="Add Course"
            actionHref="/dashboard/research/add-course"
          />
          {coursesQuery.isLoading ? (
            <SectionState message="Loading courses..." />
          ) : coursesQuery.isError ? (
            <SectionState message="Unable to load courses right now." tone="error" />
          ) : courses.length === 0 ? (
            <SectionState message="No courses are available yet." />
          ) : (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
              {courses.map((item) => (
                <LearningCourseCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>

        <section className="mt-8 pb-2">
          <LearningSectionHeader title="Resources and Guides" actionLabel="Guide" isTextOnly />
          {guidesQuery.isLoading ? (
            <SectionState message="Loading guides..." />
          ) : guidesQuery.isError ? (
            <SectionState message="Unable to load guides right now." tone="error" />
          ) : guides.length === 0 ? (
            <SectionState message="No learning guides are available yet." />
          ) : (
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
              {guides.map((item) => (
                <LearningGuideCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}