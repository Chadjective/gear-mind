import { create } from 'zustand';
import * as db from '../services/db';

export const useProgressStore = create((set, get) => ({
  progressByDevice: {},
  isLoading: false,

  fetchProgressForDevice: async (deviceId) => {
    set({ isLoading: true });
    try {
      const progressList = await db.getProgressByDevice(deviceId);
      const progressMap = {};
      progressList.forEach(p => {
        progressMap[p.lessonId] = p;
      });

      set(state => ({
        progressByDevice: {
          ...state.progressByDevice,
          [deviceId]: progressMap
        },
        isLoading: false
      }));
    } catch (error) {
      console.error('Failed to fetch progress:', error);
      set({ isLoading: false });
    }
  },

  markStarted: async (deviceId, lessonId) => {
    await db.markLessonStarted(deviceId, lessonId);
    await get().fetchProgressForDevice(deviceId);
  },

  markCompleted: async (deviceId, lessonId, answers = null) => {
    await db.markLessonCompleted(deviceId, lessonId, answers);
    await get().fetchProgressForDevice(deviceId);
  },

  getLessonStatus: (deviceId, lessonId) => {
    const deviceProgress = get().progressByDevice[deviceId];
    if (!deviceProgress) return 'not_started';
    return deviceProgress[lessonId]?.status || 'not_started';
  },

  getDeviceProgress: (deviceId, curriculum) => {
    if (!curriculum) return { completed: 0, total: 0, percent: 0 };

    const deviceProgress = get().progressByDevice[deviceId] || {};
    let completed = 0;
    let total = 0;

    curriculum.modules.forEach(module => {
      module.lessons.forEach(lesson => {
        total++;
        if (deviceProgress[lesson.id]?.status === 'completed') {
          completed++;
        }
      });
    });

    return {
      completed,
      total,
      percent: total > 0 ? Math.round((completed / total) * 100) : 0
    };
  }
}));
