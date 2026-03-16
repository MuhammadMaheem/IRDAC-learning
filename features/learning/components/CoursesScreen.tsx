'use client';

import Image from 'next/image';
import Link from 'next/link';
import { CatalogCourseCard } from './CatalogCourseCard';
import { CourseCatalogItem } from '../types/learning.types';
import { useCourses } from '../queries/use-courses';

type CourseApiItem = {
  id: string;
  image?: string | null;
  schedule?: string | null;
  description: string;
};

export function CoursesScreen() {
  const { data, isLoading, isError } = useCourses({ page: 1, pageSize: 9 });

  const courseCards: CourseCatalogItem[] = ((data?.data as CourseApiItem[] | undefined) ?? []).map((course) => ({
    id: course.id,
    image: course.image || '/images/course 1.jpg',
    date: course.schedule || 'Schedule to be announced',
    comments: 'Comment (06)',
    description: course.description,
  }));

  return (
    <main className="min-h-full bg-[#f1f1f1] px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto w-full max-w-380">
        <div className="mb-3 flex items-center text-[13px] font-medium text-[#50525a]">
          <Image src="/Icons/Path 2-1.svg" alt="Arrow" width={6} height={6} />
          <span className="mx-2">Research and Insight</span>
          <Image src="/Icons/Path 2.svg" alt="Arrow" width={6} height={6} />
          <span className="mx-2 text-primary">Policy Insight no. 01/2026</span>
        </div>

        <div className="mb-7 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h1 className="text-[52px] font-bold uppercase leading-[1.03] text-[#12131a]">
              Course Title
            </h1>
            <p className="mt-2 text-[24px] leading-[1.4] text-[#303239]">
              Explore our courses, webinars, and learning resources to enhance your knowledge.
            </p>
          </div>
          <Link
            href="/dashboard/research/add-course"
            className="mt-2 inline-flex h-9 items-center gap-2 rounded-sm bg-[#f06052] px-4 text-[11px] font-semibold uppercase tracking-[0.04em] !text-white transition-colors hover:bg-[#d84f42]"
          >
            <span className="text-[14px] leading-none">+</span>
            Add Course
          </Link>
        </div>

        <section>
          {isLoading ? (
            <div className="rounded-lg border border-[#d8d8d8] bg-white p-6 text-sm text-[#5f6065]">
              Loading courses...
            </div>
          ) : isError ? (
            <div className="rounded-lg border border-[#f0c7c2] bg-[#fff5f3] p-6 text-sm text-[#a53c2f]">
              Unable to load courses right now.
            </div>
          ) : courseCards.length === 0 ? (
            <div className="rounded-lg border border-[#d8d8d8] bg-white p-6 text-sm text-[#5f6065]">
              No courses have been published yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {courseCards.map((course) => (
                <CatalogCourseCard
                  key={course.id}
                  item={course}
                  viewHref={`/dashboard/research/course-enrollment?courseId=${course.id}&mode=view`}
                  enrollHref={`/dashboard/research/course-enrollment?courseId=${course.id}&mode=enroll`}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
