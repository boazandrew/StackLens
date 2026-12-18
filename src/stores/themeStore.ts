import { create } from 'zustand';
import { STORAGE_KEYS } from '@/constants';
import { storageService } from '@/services/storage/localStorage';
import type { ThemeMode } from '@/types';

interface ThemeStore {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
}

function getInitialTheme(): ThemeMode {
  const stored = storageService.getItem(STORAGE_KEYS.theme);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }

  if (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-color-scheme: dark)').matches
  ) {
    return 'dark';
  }

  return 'light';
}

function applyThemeClass(theme: ThemeMode): void {
  if (typeof document !== 'undefined') {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    document.documentElement.dataset.theme = theme;
  }
}

const initialTheme = getInitialTheme();
applyThemeClass(initialTheme);

export const useThemeStore = create<ThemeStore>((set) => ({
  theme: initialTheme,
  setTheme: (theme) => {
    storageService.setItem(STORAGE_KEYS.theme, theme);
    applyThemeClass(theme);
    set({ theme });
  },
  toggleTheme: () =>
    set((state) => {
      const next: ThemeMode = state.theme === 'dark' ? 'light' : 'dark';
      storageService.setItem(STORAGE_KEYS.theme, next);
      applyThemeClass(next);
      return { theme: next };
    }),
}));
