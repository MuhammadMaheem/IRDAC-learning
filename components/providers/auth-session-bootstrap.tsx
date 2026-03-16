'use client';

import { useEffect } from 'react';
import { useAuthStore, type SessionUser } from '@/stores/auth-store';

export function AuthSessionBootstrap() {
  const user = useAuthStore((state) => state.user);
  const isLoading = useAuthStore((state) => state.isLoading);
  const setUser = useAuthStore((state) => state.setUser);
  const clearUser = useAuthStore((state) => state.clearUser);
  const setLoading = useAuthStore((state) => state.setLoading);

  useEffect(() => {
    if (user || !isLoading) {
      return;
    }

    let isMounted = true;

    const hydrateSession = async () => {
      setLoading(true);

      try {
        const response = await fetch('/api/auth/me', {
          method: 'GET',
          credentials: 'include',
          cache: 'no-store',
        });

        if (!isMounted) {
          return;
        }

        if (!response.ok) {
          clearUser();
          return;
        }

        const body = (await response.json()) as { data?: SessionUser };
        setUser(body.data ?? null);
      } catch {
        if (isMounted) {
          clearUser();
        }
      }
    };

    void hydrateSession();

    return () => {
      isMounted = false;
    };
  }, [clearUser, isLoading, setLoading, setUser, user]);

  return null;
}