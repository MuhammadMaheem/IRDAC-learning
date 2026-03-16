import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { db } from '@/lib/db';

export const metadata: Metadata = {
  title: 'Case Study',
};

type CaseStudyDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function CaseStudyDetailPage({ params }: CaseStudyDetailPageProps) {
  const { id } = await params;
  const caseStudy = await db.caseStudy.findUnique({ where: { id } });

  if (!caseStudy) {
    notFound();
  }

  return (
    <main className="min-h-full bg-[#f1f1f1] px-4 py-8 md:px-8">
      <div className="mx-auto max-w-5xl rounded-lg border border-border bg-white p-6 md:p-8">
        <p className="text-[12px] font-semibold uppercase tracking-[0.04em] text-primary">{caseStudy.sector}</p>
        <h1 className="mt-2 text-[30px] font-bold text-[#1a1a1a]">{caseStudy.title}</h1>
        <p className="mt-4 whitespace-pre-wrap text-[15px] leading-8 text-[#303239]">{caseStudy.description}</p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={`/advisory/case-study/${caseStudy.id}/edit`}
            className="inline-flex min-h-[40px] items-center rounded-[6px] border border-[#d8d8d8] bg-white px-5 text-[12px] font-semibold uppercase tracking-[0.04em] text-[#1a1a1a] hover:bg-[#f8f8f8]"
          >
            Edit Case Study
          </Link>
        </div>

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
