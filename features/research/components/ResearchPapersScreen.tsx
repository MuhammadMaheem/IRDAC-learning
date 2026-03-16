'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Pagination } from '@/components/composite';
import { useResearchPapers } from '@/features/research/queries/use-research-papers';
import { ResearchPaperCard } from './ResearchPaperCard';
import type { ResearchPaperItem } from '@/features/research/types/research-paper.types';

type ResearchPaperApiItem = {
  id: string;
  title: string;
  policyInsight?: string | null;
  date: string;
  comments?: string | null;
  description?: string | null;
  summary?: string | null;
};

export function ResearchPapersScreen() {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 9;
  const { data, isLoading, isError } = useResearchPapers({ page: currentPage, pageSize });

  const totalPages = Math.max(1, Math.ceil((data?.total ?? 0) / (data?.pageSize ?? pageSize)));
  const visiblePapers: ResearchPaperItem[] = ((data?.data as ResearchPaperApiItem[] | undefined) ?? []).map(
    (paper) => ({
      id: paper.id,
      title: paper.title,
      policyInsight: paper.policyInsight || 'Research Paper',
      date: paper.date,
      comments: paper.comments || 'Comment (06)',
      description: paper.description || paper.summary || 'No description available yet.',
    })
  );

  return (
    <main className="min-h-full bg-[#f3f3f3] px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto w-full max-w-7xl">
        <div className="mb-5 flex items-center text-[13px] font-medium text-[#5a5c64]">
          <Image src="/Icons/Path 2-1.svg" alt="Arrow" width={6} height={6} />
          <span className="mx-2">Research and Insight</span>
          <Image src="/Icons/Path 2.svg" alt="Arrow" width={6} height={6} />
          <span className="mx-2 text-[#e8442c]">Research papers</span>
        </div>

        <section className="mb-6 flex justify-end">
          <Link
            href="/research/upload"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-[#dddddd] bg-[#f6f6f6] px-5 text-[12px] font-bold uppercase tracking-[0.03em] text-[#1a1a1a] transition-colors hover:bg-[#ececec]"
          >
            <Image src="/Icons/add-square.svg" alt="Add" width={16} height={16} />
            Add Research
          </Link>
        </section>

        {isLoading ? (
          <section className="rounded-lg border border-[#d8d8d8] bg-white p-6 text-sm text-[#5f6065]">
            Loading research papers...
          </section>
        ) : isError ? (
          <section className="rounded-lg border border-[#f0c7c2] bg-[#fff5f3] p-6 text-sm text-[#a53c2f]">
            Unable to load research papers right now.
          </section>
        ) : visiblePapers.length === 0 ? (
          <section className="rounded-lg border border-[#d8d8d8] bg-white p-6 text-sm text-[#5f6065]">
            No research papers are available yet.
          </section>
        ) : (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visiblePapers.map((paper) => (
              <ResearchPaperCard key={paper.id} item={paper} />
            ))}
          </section>
        )}

        {!isLoading && !isError && totalPages > 1 ? (
          <Pagination
            className="mt-8"
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        ) : null}
      </div>
    </main>
  );
}
