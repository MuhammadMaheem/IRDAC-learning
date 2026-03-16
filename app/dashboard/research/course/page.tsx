import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Course Details',
};

export default function CourseDetailsPage() {
  return (
    <main className="min-h-full bg-[#f1f1f1] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl rounded-lg border border-[#d8d8d8] bg-white p-6 md:p-8">
        <h1 className="text-[32px] font-bold text-[#1a1a1a]">Course Details</h1>
        <p className="mt-2 text-[#6b6b6b]">
          This screen is prepared as the target for module and course card View actions.
        </p>
        <Link
          href="/dashboard/research/courses"
          className="mt-6 inline-flex h-10 items-center rounded-sm bg-[#2d2e3a] px-5 text-[12px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-[#1f2029]"
        >
          Back To Courses
        </Link>
      </div>
    </main>
  );
}
