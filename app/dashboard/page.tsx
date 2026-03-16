'use client';

import DashboardHeader from '@/features/dashboard/components/DashboardHeader';
import HeroCTA from '@/features/dashboard/components/HeroCTA';
import AdvisoryCard from '@/features/dashboard/components/AdvisoryCard';
import ActivityCard from '@/features/dashboard/components/ActivityCard';
import LearningsCard from '@/features/dashboard/components/LearningsCard';
import ResearchCard from '@/features/dashboard/components/ResearchCard';
import AnnouncementBanner from '@/features/dashboard/components/AnnouncementBanner';
import FooterCTA from '@/features/dashboard/components/FooterCTA';
import { useDashboard } from '@/features/dashboard/queries/use-dashboard';
import type {
  ActivityItem,
  Announcement,
  LearningItem,
  ResearchItem,
} from '@/features/dashboard/types/dashboard.types';
import styles from '@/features/dashboard/styles/dashboard.module.css';

export default function DashboardPage() {
  const { data, isLoading, isError } = useDashboard();

  const activities = (data?.data.activities ?? []) as ActivityItem[];
  const learnings = (data?.data.learnings ?? []) as LearningItem[];
  const researchItems: ResearchItem[] = (data?.data.researchItems ?? []).map((item) => ({
    id: item.id,
    label: item.policyInsight ? 'Policy Insight:' : 'New Report:',
    title: item.title,
  }));
  const announcements = (data?.data.announcements ?? []) as Announcement[];

  return (
    <main className={styles.main}>
      <DashboardHeader />
      <HeroCTA />
      
      {/* Advisory card - left-aligned, one-third width */}
      <div className={styles.advisoryRow}>
        <AdvisoryCard />
      </div>

      {/* 3-column activity/learnings/research row */}
      <div className={styles.tripleCardRow}>
        {isLoading ? (
          <div className="rounded-[10px] border border-[var(--border-light)] bg-white p-[24px] text-sm text-[#5f6065]">
            Loading dashboard data...
          </div>
        ) : isError ? (
          <div className="rounded-[10px] border border-[#f0c7c2] bg-[#fff5f3] p-[24px] text-sm text-[#a53c2f]">
            Unable to load dashboard data right now.
          </div>
        ) : (
          <>
            <ActivityCard items={activities} />
            <LearningsCard items={learnings} />
            <ResearchCard items={researchItems} />
          </>
        )}
      </div>

      <AnnouncementBanner items={announcements} />
      <FooterCTA />
    </main>
  );
}
