import { createClient, PostgrestError, SupabaseClient, type Session, type AuthError } from '@supabase/supabase-js';

function fetchWithTimeout(input: string | Request | RequestInfo | URL, init: RequestInit = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5000);
  init.signal = controller.signal;
  return fetch(input, init).finally(() => clearTimeout(timeout));
}

export const supabase: SupabaseClient = (() => {
  const url = import.meta.env.VITE_SUPABASE_URL!;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY!;
  return createClient(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
    global: {
      fetch: fetchWithTimeout,
      headers: {
        'X-Client-Info': 'wfp/1.0.0',
      },
    },
  });
})();

export async function pingSupabase(): Promise<number> {
  const { data, error } = await supabase.from('events').select('id').limit(1);
  if (error) throw new Error((error as PostgrestError).message || 'Supabase error');
  return data?.length ?? 0;
}

export async function getSession(): Promise<{ data: { session: Session | null }, error: AuthError | null }> {
  return supabase.auth.getSession();
}
