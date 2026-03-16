"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";

interface CourseResponse {
  data: unknown[];
  total: number;
  page: number;
  pageSize: number;
}

export function useCourses(params?: { type?: string; category?: string; page?: number; pageSize?: number }) {
  const searchParams = new URLSearchParams();
  if (params?.type) searchParams.set("type", params.type);
  if (params?.category) searchParams.set("category", params.category);
  if (params?.page) searchParams.set("page", String(params.page));
  if (params?.pageSize) searchParams.set("pageSize", String(params.pageSize));

  const qs = searchParams.toString();
  const path = `/courses${qs ? `?${qs}` : ""}`;

  return useQuery<CourseResponse>({
    queryKey: ["courses", params],
    queryFn: () => apiClient<CourseResponse>(path),
  });
}
