export interface KeyValueStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function isBrowserStorageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined';
  } catch {
    return false;
  }
}

export const storageService: KeyValueStorage = {
  getItem(key: string): string | null {
    if (!isBrowserStorageAvailable()) {
      return null;
    }
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  },

  setItem(key: string, value: string): void {
    if (!isBrowserStorageAvailable()) {
      return;
    }
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore quota or privacy-mode storage errors.
    }
  },

  removeItem(key: string): void {
    if (!isBrowserStorageAvailable()) {
      return;
    }
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage removal errors.
    }
  },
};
