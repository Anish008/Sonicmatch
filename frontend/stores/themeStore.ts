import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'dark' | 'light' | 'lime';

interface ThemeState {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'dark',
      setTheme: (theme) => {
        const oldTheme = get().theme;
        set({ theme });
        // Update document class and data attribute, preserving font classes
        if (typeof document !== 'undefined') {
          document.documentElement.setAttribute('data-theme', theme);
          document.documentElement.classList.remove(oldTheme);
          document.documentElement.classList.add(theme);
        }
      },
      toggleTheme: () => {
        const themes: Theme[] = ['dark', 'light', 'lime'];
        const currentIndex = themes.indexOf(get().theme);
        const nextTheme = themes[(currentIndex + 1) % themes.length];
        get().setTheme(nextTheme);
      },
    }),
    {
      name: 'sonic-theme-storage',
      onRehydrateStorage: () => (state) => {
        // Apply theme on rehydration, preserving font classes
        if (state && typeof document !== 'undefined') {
          document.documentElement.setAttribute('data-theme', state.theme);
          // Remove any existing theme classes and add the current one
          document.documentElement.classList.remove('dark', 'light', 'lime');
          document.documentElement.classList.add(state.theme);
        }
      },
    }
  )
);
