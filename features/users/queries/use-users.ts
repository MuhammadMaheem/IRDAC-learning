"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/services/api-client";
import type { User } from "@/features/users/types";

export function useUsers() {
  return useQuery<User[]>({
    queryKey: ["users"],
    queryFn:  () => apiClient<User[]>("/users"),
  });
}
