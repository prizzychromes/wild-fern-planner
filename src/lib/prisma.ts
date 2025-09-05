import { createClient, SupabaseClient } from '@supabase/supabase-js';

let _client: SupabaseClient | undefined;

function getSupabaseClient(): SupabaseClient {
  if (_client) return _client;
  const url = import.meta.env.VITE_SUPABASE_URL;
  const key = import.meta.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error('Supabase environment variables missing: VITE_SUPABASE_URL and/or VITE_SUPABASE_ANON_KEY');
  }
  _client = createClient(url, key, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
    },
    global: {
      fetch: (input: string | Request | RequestInfo | URL, init: RequestInit = {}) => {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 5000);
        init.signal = controller.signal;
        return fetch(input, init).finally(() => clearTimeout(timeout));
      },
      headers: {
        'X-Client-Info': 'wfp/1.0.0',
      },
    },
  });
  return _client;
}

export async function verifySupabaseConnection() {
  const supabase = getSupabaseClient();
  try {
    const { data, error } = await supabase.from('events').select('id,title').limit(1);
    if (error) throw error;
    return data;
  } catch (err) {
    console.error('SupabaseInitError', err);
    throw err;
  }
}