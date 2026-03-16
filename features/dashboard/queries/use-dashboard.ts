"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type {
  ActivityItem,
  Announcement,
  LearningItem,
  ResearchItem,
} from "@/features/dashboard/types/dashboard.types";

export interface DashboardData {
  data: {
    activities: ActivityItem[];
    learnings: LearningItem[];
    researchItems: Array<ResearchItem & { policyInsight?: string | null; summary?: string | null }>;
    announcements: Announcement[];
  };
}

export function useDashboard() {
  return useQuery<DashboardData>({
    queryKey: ["dashboard"],
    queryFn: () => apiClient<DashboardData>("/dashboard"),
  });
}
