import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { shallow } from 'zustand/shallow';

export interface UIState {
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      setSidebarOpen: (v: boolean) => set({ sidebarOpen: v }),
    }),
    {
      name: 'wfp-ui', // key for localStorage
      partialize: (state) => ({ sidebarOpen: state.sidebarOpen }),
    }
  )
);

export { shallow };
