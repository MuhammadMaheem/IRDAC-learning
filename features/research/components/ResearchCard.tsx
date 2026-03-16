import React from 'react';
import Link from 'next/link';

interface ResearchCardProps {
  id?: string;
  type: 'recently-viewed' | 'tourism-recover';
  title: string;
  description: string;
  date: string;
}

export const ResearchCard: React.FC<ResearchCardProps> = ({ id, type, title, description, date }) => {
  const handleDownload = () => {
    if (id) {
      window.open(`/api/public/research/${id}/download`, '_blank');
    }
  };

  if (type === 'recently-viewed') {
    return (
      <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
        <div>
          <h3 className="text-(--primary-red) font-semibold text-sm mb-3">
            RECENTLY VIEWED : {title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">{description}</p>
        </div>
        <div className="flex justify-between items-center mt-auto">
          <div className="flex items-center text-gray-500 text-sm">
            <span className="mr-2 p-1 bg-gray-100 rounded">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
            </span>
            {date}
          </div>
          <Link
            href="/dashboard/research/papers"
            className="inline-flex items-center justify-center bg-[#ff6b62] hover:bg-(--primary-red) text-white text-xs font-semibold px-4 py-2 rounded transition-colors"
          >
            VIEW DETAILS
          </Link>
        </div>
      </div>
    );
  }

  // default: tourism-recover
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md transition-shadow">
      <div>
        <h3 className="text-(--primary-red) font-bold text-sm mb-4">
          TOURISM <span className="text-black">RECOVER STRATEGIES</span>
        </h3>
        <div className="flex items-center text-gray-500 text-sm mb-3">
          <span className="mr-2 p-1 bg-gray-100 rounded">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
          </span>
          {date}
        </div>
        <p className="text-gray-600 text-sm leading-relaxed mb-6">{description}</p>
      </div>
      <div className="flex gap-3 mt-auto">
        <Link
          href="/dashboard/research/papers"
          className="flex-1 inline-flex items-center justify-center bg-[#2c2e3e] hover:bg-black text-white text-xs font-semibold py-2.5 rounded transition-colors"
        >
          VIEW
        </Link>
        <button
          onClick={handleDownload}
          className="flex-1 bg-[#ff6b62] hover:bg-(--primary-red) text-white text-xs font-semibold py-2.5 rounded transition-colors"
        >
          DOWNLOAD
        </button>
      </div>
    </div>
  );
};
