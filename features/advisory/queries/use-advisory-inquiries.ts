"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";

interface InquiriesResponse {
  data: unknown[];
  total: number;
}

export function useAdvisoryInquiries(params?: { page?: number; pageSize?: number }) {
  const searchParams = new URLSearchParams();
  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.pageSize) searchParams.set("pageSize", String(params.pageSize));
  const qs = searchParams.toString();
  const path = `/advisory/inquiries${qs ? `?${qs}` : ""}`;

  return useQuery<InquiriesResponse>({
    queryKey: ["advisory-inquiries", params],
    queryFn: () => apiClient<InquiriesResponse>(path),
  });
}
