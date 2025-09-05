import { QueryClient } from '@tanstack/react-query';
import { QueryErrorResetBoundary } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      staleTime: 60_000,
      gcTime: 300_000,
      refetchOnWindowFocus: false,
      // keepPreviousData must be set per-query
    },
    mutations: {
      retry: 1,
    },
  },
});

export { QueryErrorResetBoundary };

/**
 * Data pattern:
 * - Wrap Supabase calls in useQuery/useMutation
 * - Always select narrow columns (e.g., "id,title,start_at")
 * - Surface error.message via toast
 * - Use keepPreviousData on list queries to prevent layout shift (set per-query)
 */
