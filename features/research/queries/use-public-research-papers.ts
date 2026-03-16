"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";

interface PublicResearchPaper {
  id: string;
  title: string;
  policyInsight?: string | null;
  date: string;
  comments?: string | null;
  description?: string | null;
  summary?: string | null;
  contentTypes?: Array<{ contentType: "policy_insight" | "research_paper" | "brief" }>;
}

interface PublicResearchResponse {
  data: PublicResearchPaper[];
  total: number;
}

export function usePublicResearchPapers(pageSize: number = 100) {
  return useQuery<PublicResearchResponse>({
    queryKey: ["public-research-papers", pageSize],
    queryFn: () => apiClient<PublicResearchResponse>(`/public/research?page=1&pageSize=${pageSize}`),
  });
}