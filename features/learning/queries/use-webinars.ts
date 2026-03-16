"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";

interface WebinarResponse {
  data: unknown[];
  total: number;
  page: number;
  pageSize: number;
}

export function useWebinars(params?: { page?: number; pageSize?: number }) {
  const searchParams = new URLSearchParams();
  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.pageSize) searchParams.set("pageSize", String(params.pageSize));

  const qs = searchParams.toString();
  const path = `/webinars${qs ? `?${qs}` : ""}`;

  return useQuery<WebinarResponse>({
    queryKey: ["webinars", params],
    queryFn: () => apiClient<WebinarResponse>(path),
  });
}
