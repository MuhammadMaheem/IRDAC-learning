"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";

interface GuidesResponse {
  data: unknown[];
}

export function useLearningGuides() {
  return useQuery<GuidesResponse>({
    queryKey: ["learning-guides"],
    queryFn: () => apiClient<GuidesResponse>("/learning-guides"),
  });
}
