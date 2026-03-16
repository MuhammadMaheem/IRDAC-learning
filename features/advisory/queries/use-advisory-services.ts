"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";

interface ServicesResponse {
  data: unknown[];
  total: number;
}

export function useAdvisoryServices(params?: { page?: number; pageSize?: number }) {
  const searchParams = new URLSearchParams();
  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.pageSize) searchParams.set("pageSize", String(params.pageSize));
  const qs = searchParams.toString();
  const path = `/advisory/services${qs ? `?${qs}` : ""}`;

  return useQuery<ServicesResponse>({
    queryKey: ["advisory-services", params],
    queryFn: () => apiClient<ServicesResponse>(path),
  });
}
