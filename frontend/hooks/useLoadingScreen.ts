import { create } from 'zustand';

interface LoadingState {
  isLoading: boolean;
  hasShownInitialLoad: boolean;
  setLoading: (loading: boolean) => void;
  completeInitialLoad: () => void;
}

export const useLoadingScreen = create<LoadingState>((set) => ({
  isLoading: true,
  hasShownInitialLoad: false,
  setLoading: (loading) => set({ isLoading: loading }),
  completeInitialLoad: () =>
    set({ isLoading: false, hasShownInitialLoad: true }),
}));
