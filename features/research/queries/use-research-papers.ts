"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";

interface PapersResponse {
  data: unknown[];
  total: number;
  page: number;
  pageSize: number;
}

export function useResearchPapers(params?: { page?: number; pageSize?: number }) {
  const searchParams = new URLSearchParams();
  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.pageSize) searchParams.set("pageSize", String(params.pageSize));

  const qs = searchParams.toString();
  const path = `/research/papers${qs ? `?${qs}` : ""}`;

  return useQuery<PapersResponse>({
    queryKey: ["research-papers", params],
    queryFn: () => apiClient<PapersResponse>(path),
  });
}
