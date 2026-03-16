'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui';
import { CaseStudyCard, FilterBar, Pagination } from '@/components/composite';
import {
  ADVISORY_BREADCRUMB_ITEMS,
  ADVISORY_FILTER_TABS,
  ADVISORY_PAGE_SIZE,
} from '../constants/advisory.constants';
import { AdvisoryInquiryForm } from '@/features/advisory/components/AdvisoryInquiryForm';
import { useAdvisoryServices } from '@/features/advisory/queries/use-advisory-services';
import { useCaseStudies } from '@/features/advisory/queries/use-case-studies';
import type { AdvisorySector, CaseStudyItem } from '../types/advisory.types';
import { AdvisoryBreadcrumb } from './AdvisoryBreadcrumb';

type AdvisoryServiceItem = {
  id: string;
  title: string;
  description: string;
  focusAreas?: string | null;
  methodology?: string | null;
};

export function AdvisoryServicesScreen() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSector, setSelectedSector] = useState('Sector');
  const [activeTab, setActiveTab] = useState<string>(ADVISORY_FILTER_TABS[0]);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);

  const effectiveSector = (selectedSector === 'Sector' ? activeTab : selectedSector) as AdvisorySector;
  const caseStudiesQuery = useCaseStudies({
    sector: effectiveSector,
    page: currentPage,
    pageSize: ADVISORY_PAGE_SIZE,
  });
  const servicesQuery = useAdvisoryServices({ page: 1, pageSize: 3 });

  const paginatedItems = ((caseStudiesQuery.data?.data as CaseStudyItem[] | undefined) ?? []);
  const totalPages = Math.max(1, Math.ceil((caseStudiesQuery.data?.total ?? 0) / ADVISORY_PAGE_SIZE));
  const serviceHighlights = ((servicesQuery.data?.data as AdvisoryServiceItem[] | undefined) ?? []).slice(0, 3);

  return (
    <main className="min-h-full bg-[#f1f1f1] px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto w-full max-w-[1400px]">
        <AdvisoryBreadcrumb items={[ADVISORY_BREADCRUMB_ITEMS[0], ADVISORY_BREADCRUMB_ITEMS[1]]} />

        <section className="mb-5 flex flex-wrap items-start justify-between gap-4">
          <h1 className="text-[42px] font-bold uppercase leading-none text-[#1a1a1a] sm:text-[32px]">
            Advisory Services
          </h1>

          <Link href="/advisory/apply">
            <Button
              variant="outline"
              size="sm"
              className="min-h-[38px] rounded-[4px] border-[#e0e0e0] bg-white px-4 text-[12px] font-semibold uppercase tracking-[0.03em] text-[#1a1a1a] hover:bg-[#f8f8f8]"
            >
              Apply as Advisor
            </Button>
          </Link>
        </section>

        <section className="mb-8 rounded-lg border border-border bg-surface p-5 md:p-6">
          <h2 className="text-[28px] font-bold text-[#1a1a1a]">Expert Advisory & Consulting</h2>
          <p className="mt-3 max-w-[980px] text-[14px] leading-[1.75] text-[#1a1a1a]">
            Explore sector-specific case studies and advisory services backed by IRDAC research,
            implementation support, and applied expertise. Submit an inquiry to connect your needs
            to the right service area.
          </p>

          {serviceHighlights.length > 0 ? (
            <div className="mt-6 grid grid-cols-1 gap-3 lg:grid-cols-3">
              {serviceHighlights.map((service) => (
                <div key={service.id} className="rounded-md border border-[#e2e2e2] bg-white p-4">
                  <h3 className="text-[16px] font-bold text-[#1a1a1a]">{service.title}</h3>
                  <p className="mt-2 line-clamp-3 text-[13px] leading-6 text-[#50525a]">
                    {service.description}
                  </p>
                  {service.focusAreas ? (
                    <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.04em] text-primary">
                      {service.focusAreas}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          ) : servicesQuery.isLoading ? (
            <p className="mt-4 text-sm text-[#5f6065]">Loading advisory services...</p>
          ) : null}

          <Button
            type="button"
            className="mt-7 min-h-[36px] rounded-[4px] bg-primary px-5 text-[10px] font-bold uppercase tracking-[0.04em] text-white hover:bg-primary-dark"
            size="sm"
            onClick={() => setIsInquiryOpen((current) => !current)}
          >
            {isInquiryOpen ? 'Hide Inquiry Form' : 'Request Advisory'}
          </Button>
        </section>

        {isInquiryOpen ? (
          <section className="mb-8">
            <AdvisoryInquiryForm />
          </section>
        ) : null}

        <section>
          <FilterBar
            dropdownLabel="Sector"
            dropdownValue={selectedSector}
            dropdownOptions={['Sector', ...ADVISORY_FILTER_TABS]}
            tabs={[...ADVISORY_FILTER_TABS]}
            activeTab={activeTab}
            onDropdownChange={(value) => {
              setSelectedSector(value);
              setCurrentPage(1);
            }}
            onTabChange={(tab) => {
              setActiveTab(tab);
              setSelectedSector('Sector');
              setCurrentPage(1);
            }}
          />

          <div className="mt-6 grid grid-cols-1 gap-4 xl:grid-cols-3">
            {caseStudiesQuery.isLoading ? (
              <div className="rounded-lg border border-[#d8d8d8] bg-white p-6 text-sm text-[#5f6065] xl:col-span-3">
                Loading case studies...
              </div>
            ) : caseStudiesQuery.isError ? (
              <div className="rounded-lg border border-[#f0c7c2] bg-[#fff5f3] p-6 text-sm text-[#a53c2f] xl:col-span-3">
                Unable to load case studies right now.
              </div>
            ) : paginatedItems.length === 0 ? (
              <div className="rounded-lg border border-[#d8d8d8] bg-white p-6 text-sm text-[#5f6065] xl:col-span-3">
                No case studies are available for this sector yet.
              </div>
            ) : (
              paginatedItems.map((item) => (
                <CaseStudyCard
                  key={item.id}
                  id={item.id}
                  title={item.title}
                  description={item.description}
                  sector={item.sector}
                  image={item.image}
                />
              ))
            )}
          </div>

          {!caseStudiesQuery.isLoading && !caseStudiesQuery.isError && totalPages > 1 ? (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              className="mt-6"
            />
          ) : null}
        </section>
      </div>
    </main>
  );
}
