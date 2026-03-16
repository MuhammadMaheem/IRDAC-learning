import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'Course Enrollment',
};

type CourseEnrollmentPageProps = {
  searchParams: Promise<{
    courseId?: string;
    mode?: string;
    status?: string;
    message?: string;
  }>;
};

async function enrollCourse(formData: FormData) {
  'use server';

  const courseId = String(formData.get('courseId') ?? '');
  if (!courseId) {
    redirect('/dashboard/research/course-enrollment?status=error&message=Missing%20course%20id');
  }

  const user = await getCurrentUser();
  if (!user) {
    redirect('/login');
  }

  const course = await db.course.findUnique({ where: { id: courseId }, select: { id: true } });
  if (!course) {
    redirect('/dashboard/research/course-enrollment?status=error&message=Course%20not%20found');
  }

  const existingEnrollment = await db.enrollment.findUnique({
    where: { userId_courseId: { userId: user.sub, courseId } },
  });

  if (existingEnrollment) {
    redirect(
      `/dashboard/research/course-enrollment?courseId=${courseId}&mode=view&status=info&message=You%20are%20already%20enrolled`
    );
  }

  await db.enrollment.create({
    data: {
      userId: user.sub,
      courseId,
    },
  });

  redirect(
    `/dashboard/research/course-enrollment?courseId=${courseId}&mode=view&status=success&message=Enrollment%20completed`
  );
}

export default async function CourseEnrollmentPage({ searchParams }: CourseEnrollmentPageProps) {
  const params = await searchParams;
  const courseId = params.courseId;
  const mode = params.mode === 'enroll' ? 'enroll' : 'view';
  const status = params.status;
  const message = params.message;

  const course = courseId
    ? await db.course.findUnique({
        where: { id: courseId },
        include: {
          modules: { orderBy: { sortOrder: 'asc' } },
          materials: true,
        },
      })
    : null;

  return (
    <main className="min-h-full bg-[#f1f1f1] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-6xl rounded-lg border border-[#d8d8d8] bg-white p-6 md:p-8">
        <h1 className="text-[32px] font-bold text-[#1a1a1a]">Course Enrollment</h1>

        {status && message ? (
          <p
            className={`mt-3 rounded-md border px-3 py-2 text-sm ${
              status === 'success'
                ? 'border-[#b9e8bf] bg-[#f1fbf2] text-[#2f6a36]'
                : status === 'info'
                  ? 'border-[#d8d8d8] bg-[#f7f7f7] text-[#50525a]'
                  : 'border-[#f0c7c2] bg-[#fff5f3] text-[#a53c2f]'
            }`}
          >
            {message}
          </p>
        ) : null}

        {!courseId ? (
          <p className="mt-2 text-[#6b6b6b]">
            Choose a course from the courses page to view details or enroll.
          </p>
        ) : !course ? (
          <p className="mt-2 text-[#a53c2f]">Course not found.</p>
        ) : (
          <>
            <p className="mt-2 text-[18px] font-semibold text-[#303239]">{course.title}</p>
            <p className="mt-2 text-[#6b6b6b]">
              {course.instructorName} • {course.durationLabel} • {course.courseType.toUpperCase()}
            </p>
            <p className="mt-4 max-w-4xl text-[14px] leading-7 text-[#303239]">{course.description}</p>

            {course.schedule ? (
              <p className="mt-3 text-[13px] text-[#50525a]">
                <span className="font-semibold text-[#1a1a1a]">Schedule:</span> {course.schedule}
              </p>
            ) : null}

            {course.targetAudience ? (
              <p className="mt-2 text-[13px] text-[#50525a]">
                <span className="font-semibold text-[#1a1a1a]">Target Audience:</span>{' '}
                {course.targetAudience}
              </p>
            ) : null}

            {course.learningObjectives ? (
              <p className="mt-2 text-[13px] text-[#50525a]">
                <span className="font-semibold text-[#1a1a1a]">Learning Objectives:</span>{' '}
                {course.learningObjectives}
              </p>
            ) : null}

            <section className="mt-6">
              <h2 className="text-[18px] font-semibold text-[#1a1a1a]">Modules</h2>
              {course.modules.length === 0 ? (
                <p className="mt-2 text-sm text-[#6b6b6b]">No modules available yet.</p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {course.modules.map((module) => (
                    <li key={module.id} className="rounded-md border border-[#e2e2e2] bg-[#fafafa] px-3 py-2">
                      <p className="text-[14px] font-medium text-[#1a1a1a]">{module.description}</p>
                      <p className="mt-1 text-[12px] text-[#6b6b6b]">
                        {module.date} • {module.duration}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section className="mt-6">
              <h2 className="text-[18px] font-semibold text-[#1a1a1a]">Materials</h2>
              {course.materials.length === 0 ? (
                <p className="mt-2 text-sm text-[#6b6b6b]">No materials uploaded yet.</p>
              ) : (
                <ul className="mt-3 space-y-2">
                  {course.materials.map((material) => (
                    <li key={material.id}>
                      <Link
                        href={material.fileUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-medium text-primary hover:text-primary-dark"
                      >
                        {material.fileName}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            {mode === 'enroll' ? (
              <form action={enrollCourse} className="mt-8">
                <input type="hidden" name="courseId" value={course.id} />
                <button
                  type="submit"
                  className="inline-flex h-10 items-center rounded-sm bg-primary px-5 text-[12px] font-semibold uppercase tracking-[0.04em] text-white transition-colors hover:bg-primary-dark"
                >
                  Confirm Enrollment
                </button>
              </form>
            ) : null}
          </>
        )}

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
