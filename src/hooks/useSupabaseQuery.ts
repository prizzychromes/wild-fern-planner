import { useQuery } from '@tanstack/react-query';
import type { QueryFunctionContext } from '@tanstack/react-query';
import { PostgrestError } from '@supabase/supabase-js';

export function useSupabaseQuery<T>(
  key: string[],
  fetcher: (ctx?: QueryFunctionContext) => Promise<T>,
  enabled: boolean = true
) {
  const {
    data,
    error,
    isLoading,
    isFetching,
    refetch,
  } = useQuery<T, PostgrestError | Error>({
    queryKey: key,
    queryFn: fetcher,
    staleTime: 60_000,
    gcTime: 300_000,
    enabled,
    retry: 2,
    retryDelay: attempt => Math.min(1000 * 2 ** attempt, 8000),
  });

  let normalizedError: string | undefined;
  if (error) {
    normalizedError =
      (error as PostgrestError)?.message || error.message || 'Unknown error';
  }

  return {
    data,
    isLoading: isLoading || isFetching,
    error,
    normalizedError,
    refetch,
  };
}

// Example fetcher with abortSignal support:
// () => supabase.from('events').select('id,title').limit(25)
// Use QueryFunctionContext for abortSignal if needed
