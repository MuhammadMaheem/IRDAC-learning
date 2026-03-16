"use client";

import { useMemo, useState } from "react";
import type { User } from "@/features/users/types";

export function useUserSearch(users: User[] = []) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return users;
    return users.filter(
      (u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
    );
  }, [query, users]);

  return { query, setQuery, filtered };
}
