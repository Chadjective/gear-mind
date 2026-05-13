import { create } from 'zustand';
import * as db from '../services/db';

export const useSettingsStore = create((set, get) => ({
  theme: 'system',
  textSize: 'normal',
  apiKey: '',
  isLoaded: false,

  loadSettings: async () => {
    const theme = await db.getSetting('theme') || 'system';
    const textSize = await db.getSetting('textSize') || 'normal';
    const apiKey = await db.getSetting('apiKey') || '';
    set({ theme, textSize, apiKey, isLoaded: true });
    get().applyTheme(theme);
    get().applyTextSize(textSize);
  },

  setTheme: async (theme) => {
    await db.setSetting('theme', theme);
    set({ theme });
    get().applyTheme(theme);
  },

  setTextSize: async (textSize) => {
    await db.setSetting('textSize', textSize);
    set({ textSize });
    get().applyTextSize(textSize);
  },

  setApiKey: async (apiKey) => {
    await db.setSetting('apiKey', apiKey);
    set({ apiKey });
  },

  applyTheme: (theme) => {
    const root = document.documentElement;
    if (theme === 'system') {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.classList.toggle('dark', prefersDark);
    } else {
      root.classList.toggle('dark', theme === 'dark');
    }
  },

  applyTextSize: (textSize) => {
    const root = document.documentElement;
    root.classList.remove('text-normal', 'text-large', 'text-xlarge');
    root.classList.add(`text-${textSize}`);
  }
}));
