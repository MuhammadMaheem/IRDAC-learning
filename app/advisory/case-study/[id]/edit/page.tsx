import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { z } from 'zod';
import { db } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';

export const metadata: Metadata = {
  title: 'Edit Case Study',
};

type EditCaseStudyPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ status?: string; message?: string }>;
};

const editCaseStudySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1).max(140),
  description: z.string().min(1),
  sector: z.enum(['Financial', 'Healthcare', 'Technology', 'Manufacturing']),
  image: z.string().min(1),
});

async function updateCaseStudy(formData: FormData) {
  'use server';

  const user = await getCurrentUser();
  if (!user || user.role !== 'admin') {
    redirect('/advisory?status=error&message=Admin%20access%20required');
  }

  const parsed = editCaseStudySchema.safeParse({
    id: formData.get('id'),
    title: formData.get('title'),
    description: formData.get('description'),
    sector: formData.get('sector'),
    image: formData.get('image'),
  });

  if (!parsed.success) {
    const message = encodeURIComponent(parsed.error.issues[0]?.message ?? 'Invalid input');
    redirect(`/advisory/case-study/${String(formData.get('id') ?? '')}/edit?status=error&message=${message}`);
  }

  const existing = await db.caseStudy.findUnique({ where: { id: parsed.data.id } });
  if (!existing) {
    redirect('/advisory?status=error&message=Case%20study%20not%20found');
  }

  await db.caseStudy.update({
    where: { id: parsed.data.id },
    data: {
      title: parsed.data.title,
      description: parsed.data.description,
      sector: parsed.data.sector,
      image: parsed.data.image,
    },
  });

  redirect(`/advisory/case-study/${parsed.data.id}?status=success&message=Case%20study%20updated`);
}

export default async function EditCaseStudyPage({ params, searchParams }: EditCaseStudyPageProps) {
  const { id } = await params;
  const query = await searchParams;
  const user = await getCurrentUser();

  if (!user || user.role !== 'admin') {
    return (
      <main className="min-h-full bg-[#f1f1f1] px-4 py-8 md:px-8">
        <div className="mx-auto max-w-5xl rounded-lg border border-border bg-white p-6 md:p-8">
          <h1 className="text-[30px] font-bold text-[#1a1a1a]">Edit Case Study</h1>
          <p className="mt-3 text-sm text-[#a53c2f]">Only administrators can edit case studies.</p>
          <Link
            href="/advisory"
            className="mt-6 inline-flex min-h-[40px] items-center rounded-[6px] bg-[#1a1a1a] px-5 text-[12px] font-semibold uppercase tracking-[0.04em] text-white hover:bg-black"
          >
            Back To Advisory
          </Link>
        </div>
      </main>
    );
  }

  const caseStudy = await db.caseStudy.findUnique({ where: { id } });
  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="min-h-full bg-[#f1f1f1] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-5xl rounded-lg border border-border bg-white p-6 md:p-8">
        <h1 className="text-[30px] font-bold text-[#1a1a1a]">Edit Case Study</h1>

        {query.status && query.message ? (
          <p
            className={`mt-3 rounded-md border px-3 py-2 text-sm ${
              query.status === 'success'
                ? 'border-[#b9e8bf] bg-[#f1fbf2] text-[#2f6a36]'
                : 'border-[#f0c7c2] bg-[#fff5f3] text-[#a53c2f]'
            }`}
          >
            {query.message}
          </p>
        ) : null}

        <form action={updateCaseStudy} className="mt-5 space-y-4">
          <input type="hidden" name="id" value={caseStudy.id} />

          <div>
            <label htmlFor="title" className="block text-[12px] font-semibold uppercase tracking-[0.04em] text-[#303239]">
              Title
            </label>
            <input
              id="title"
              name="title"
              defaultValue={caseStudy.title}
              className="mt-1 h-11 w-full rounded-md border border-[#d8d8d8] px-3 text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#f06052]"
              required
            />
          </div>

          <div>
            <label htmlFor="sector" className="block text-[12px] font-semibold uppercase tracking-[0.04em] text-[#303239]">
              Sector
            </label>
            <select
              id="sector"
              name="sector"
              defaultValue={caseStudy.sector}
              className="mt-1 h-11 w-full rounded-md border border-[#d8d8d8] px-3 text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#f06052]"
            >
              <option value="Financial">Financial</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Technology">Technology</option>
              <option value="Manufacturing">Manufacturing</option>
            </select>
          </div>

          <div>
            <label htmlFor="image" className="block text-[12px] font-semibold uppercase tracking-[0.04em] text-[#303239]">
              Image URL
            </label>
            <input
              id="image"
              name="image"
              defaultValue={caseStudy.image}
              className="mt-1 h-11 w-full rounded-md border border-[#d8d8d8] px-3 text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#f06052]"
              required
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-[12px] font-semibold uppercase tracking-[0.04em] text-[#303239]">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              defaultValue={caseStudy.description}
              rows={8}
              className="mt-1 w-full rounded-md border border-[#d8d8d8] px-3 py-2 text-sm text-[#1a1a1a] focus:outline-none focus:ring-2 focus:ring-[#f06052]"
              required
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[40px] items-center rounded-[6px] bg-primary px-5 text-[12px] font-semibold uppercase tracking-[0.04em] text-white hover:bg-primary-dark"
          >
            Save Changes
          </button>
        </form>

        <Link
          href="/advisory"
          className="mt-6 inline-flex min-h-[40px] items-center rounded-[6px] bg-[#1a1a1a] px-5 text-[12px] font-semibold uppercase tracking-[0.04em] text-white hover:bg-black"
        >
          Back To Advisory
        </Link>
      </div>
    </main>
  );
}
