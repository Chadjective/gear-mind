import { create } from 'zustand';
import * as db from '../services/db';

export const useCurriculumStore = create((set, get) => ({
  curricula: {},
  isLoading: false,

  fetchCurriculumForDevice: async (deviceId) => {
    set({ isLoading: true });
    try {
      const curriculum = await db.getCurriculumByDevice(deviceId);
      if (curriculum) {
        set(state => ({
          curricula: { ...state.curricula, [deviceId]: curriculum },
          isLoading: false
        }));
      } else {
        set({ isLoading: false });
      }
      return curriculum;
    } catch (error) {
      console.error('Failed to fetch curriculum:', error);
      set({ isLoading: false });
      return null;
    }
  },

  getCurriculum: (deviceId) => {
    return get().curricula[deviceId] || null;
  },

  setCurriculum: (deviceId, curriculum) => {
    set(state => ({
      curricula: { ...state.curricula, [deviceId]: curriculum }
    }));
  }
}));
