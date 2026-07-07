/**
 * Auth guard — redirects unauthenticated users to login.
 */

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/auth-store';
import { authApi } from '@/lib/auth-api';
import { Skeleton } from '@/components/ui/skeleton';

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { isAuthenticated, setAuth, setLoading, isLoading, setUser } = useAuthStore();

  useEffect(() => {
    const verifyAuth = async () => {
      const token = localStorage.getItem('accessToken');
      if (!token) {
        setLoading(false);
        router.push('/login');
        return;
      }

      try {
        const response = await authApi.getProfile();
        setUser(response.data.data);
        setLoading(false);
      } catch {
        setLoading(false);
        router.push('/login');
      }
    };

    if (!isAuthenticated) {
      verifyAuth();
    } else {
      setLoading(false);
    }
  }, [isAuthenticated, router, setAuth, setLoading, setUser]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#0F172A] flex items-center justify-center">
        <div className="space-y-4 w-64">
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </div>
      </div>
    );
  }

  if (!isAuthenticated && !localStorage.getItem('accessToken')) {
    return null;
  }

  return <>{children}</>;
}
