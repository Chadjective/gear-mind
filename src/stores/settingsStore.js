import { create } from 'zustand';
import * as db from '../services/db';
import { DEFAULT_OLLAMA_URL, GEMINI_MODELS } from '../utils/constants';

export const useSettingsStore = create((set, get) => ({
  theme: 'system',
  textSize: 'normal',
  apiKey: '',
  ollamaUrl: DEFAULT_OLLAMA_URL,
  ollamaModel: '',
  chatProvider: 'ollama',
  geminiKey: '',
  geminiModel: GEMINI_MODELS[0].id,
  isLoaded: false,

  loadSettings: async () => {
    const theme = await db.getSetting('theme') || 'system';
    const textSize = await db.getSetting('textSize') || 'normal';
    const apiKey = await db.getSetting('apiKey') || '';
    const ollamaUrl = await db.getSetting('ollamaUrl') || DEFAULT_OLLAMA_URL;
    const ollamaModel = await db.getSetting('ollamaModel') || '';
    const chatProvider = await db.getSetting('chatProvider') || 'ollama';
    const geminiKey = await db.getSetting('geminiKey') || '';
    const geminiModel = await db.getSetting('geminiModel') || GEMINI_MODELS[0].id;
    set({ theme, textSize, apiKey, ollamaUrl, ollamaModel, chatProvider, geminiKey, geminiModel, isLoaded: true });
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

  setOllama: async (ollamaUrl, ollamaModel) => {
    await db.setSetting('ollamaUrl', ollamaUrl);
    await db.setSetting('ollamaModel', ollamaModel);
    set({ ollamaUrl, ollamaModel });
  },

  // For the chat settings: chatProvider, geminiKey, geminiModel.
  saveSetting: async (key, value) => {
    await db.setSetting(key, value);
    set({ [key]: value });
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
