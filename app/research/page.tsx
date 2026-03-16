'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { Pagination } from '@/components/composite';
import { ResearchPaperCard } from '@/features/research/components/ResearchPaperCard';
import { usePublicResearchPapers } from '@/features/research/queries/use-public-research-papers';
import type { ResearchPaperItem } from '@/features/research/types/research-paper.types';

const tabs = ['RESEARCH & INSIGHTS', 'RESEARCH PAPERS', 'TOURISM BRIEFS', 'ALL RESEARCH'] as const;

export default function ResearchAndInsightsPage() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>(tabs[0]);
  const [currentPage, setCurrentPage] = useState(1);
  const { data, isLoading, isError } = usePublicResearchPapers();
  const pageSize = 6;

  const filteredItems = useMemo(() => {
    const papers = data?.data ?? [];

    const filtered = papers.filter((paper) => {
      const contentTypes = paper.contentTypes?.map((item) => item.contentType) ?? [];

      if (activeTab === 'RESEARCH & INSIGHTS') {
        return contentTypes.includes('policy_insight');
      }

      if (activeTab === 'RESEARCH PAPERS') {
        return contentTypes.includes('research_paper');
      }

      if (activeTab === 'TOURISM BRIEFS') {
        return contentTypes.includes('brief');
      }

      return true;
    });

    return filtered.map<ResearchPaperItem>((paper) => ({
      id: paper.id,
      title: paper.title,
      policyInsight: paper.policyInsight || 'Research Paper',
      date: paper.date,
      comments: paper.comments || 'Comment (06)',
      description: paper.description || paper.summary || 'No description available yet.',
    }));
  }, [activeTab, data?.data]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const paginatedItems = filteredItems.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleTabChange = (tab: (typeof tabs)[number]) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  return (
    <div className="p-8 bg-[#F8F9FA] min-h-screen">
      {/* Breadcrumbs */}
      <div className="flex items-center text-[13px] font-medium text-black mb-4">
        <Image src="/Icons/Path 2-1.svg" alt="Arrow" width={6} height={6} />
        <span className="mx-2">Our work</span>
        <Image src="/Icons/Path 2.svg" alt="Arrow" width={6} height={6} />
        <span className="mx-2 text-[var(--primary-red)]">Research and Insights</span>
      </div>

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold uppercase tracking-tight text-black">
          RESEARCH AND INSIGHTS
        </h1>
        <div className="rounded-md border border-gray-200 bg-[#f0f0f0] px-4 py-2 text-sm font-medium text-black">
          Published research library
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-4 mb-8">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            onClick={() => handleTabChange(tab)}
            className={`px-6 py-2.5 rounded-md font-semibold text-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${activeTab === tab
              ? 'bg-[#E8442C] text-white'
              : 'bg-[#f0f0f0] text-gray-700 hover:bg-[#e0e0e0]'
              }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="bg-[#fcfcfc] rounded-xl border border-gray-200 p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xs font-bold text-gray-500 uppercase tracking-widest">
            Published Research
          </h2>
          <span className="text-xs font-bold text-gray-700 uppercase">
            {filteredItems.length} items
          </span>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[300px] rounded-xl bg-gray-200 animate-pulse" />
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-lg border border-[#f0c7c2] bg-[#fff5f3] p-6 text-sm text-[#a53c2f]">
            Unable to load published research right now.
          </div>
        ) : paginatedItems.length === 0 ? (
          <div className="rounded-lg border border-[#d8d8d8] bg-white p-6 text-sm text-[#5f6065]">
            No published research matches this category yet.
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
              {paginatedItems.map((item) => (
                <ResearchPaperCard key={item.id} item={item} />
              ))}
            </div>

            {totalPages > 1 ? (
              <Pagination
                className="mt-8"
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}
