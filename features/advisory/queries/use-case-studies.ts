"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";

interface CaseStudiesResponse {
  data: unknown[];
  total: number;
}

export function useCaseStudies(params?: { sector?: string; page?: number; pageSize?: number }) {
  const searchParams = new URLSearchParams();
  if (params?.sector) searchParams.set("sector", params.sector);
  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.pageSize) searchParams.set("pageSize", String(params.pageSize));
  const qs = searchParams.toString();
  const path = `/advisory/case-studies${qs ? `?${qs}` : ""}`;

  return useQuery<CaseStudiesResponse>({
    queryKey: ["case-studies", params],
    queryFn: () => apiClient<CaseStudiesResponse>(path),
  });
}
