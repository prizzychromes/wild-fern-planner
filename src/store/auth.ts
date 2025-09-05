import { supabase } from '../lib/supabaseClient';
import { create } from 'zustand';
import { shallow } from 'zustand/shallow';
import type { Session } from '@supabase/supabase-js';

export interface AuthState {
  session: Session | null;
  setSession: (s: Session | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  setSession: (s: Session | null) => set({ session: s }),
}));

// Derived getters
export function useUserId() {
  return useAuthStore((s) => s.session?.user?.id ?? null);
}
export function useUserEmail() {
  return useAuthStore((s) => s.session?.user?.email ?? null);
}

// Sync session state on app start and auth changes
let debounceTimer: NodeJS.Timeout | null = null;
function debounceSetSession(s: Session | null) {
  if (debounceTimer) clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => {
    useAuthStore.getState().setSession(s);
  }, 100);
}

supabase.auth.getSession()
  .then(({ data, error }: { data: { session: Session | null }, error: any }) => {
    if (error) {
      console.error('Auth error:', error);
      // Optionally display toast here
    }
    debounceSetSession(data.session);
  });

supabase.auth.onAuthStateChange((_event, session) => {
  debounceSetSession(session);
});
