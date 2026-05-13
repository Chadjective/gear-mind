import { create } from 'zustand';
import * as db from '../services/db';

export const useDeviceStore = create((set, get) => ({
  devices: [],
  isLoading: false,
  error: null,

  fetchDevices: async () => {
    set({ isLoading: true, error: null });
    try {
      const devices = await db.getAllDevices();
      set({ devices, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
    }
  },

  addDevice: async (deviceData) => {
    set({ isLoading: true, error: null });
    try {
      const id = await db.addDevice(deviceData);
      const devices = await db.getAllDevices();
      set({ devices, isLoading: false });
      return id;
    } catch (error) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  updateDevice: async (id, updates) => {
    set({ isLoading: true, error: null });
    try {
      await db.updateDevice(id, updates);
      const devices = await db.getAllDevices();
      set({ devices, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  deleteDevice: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await db.deleteDevice(id);
      const devices = await db.getAllDevices();
      set({ devices, isLoading: false });
    } catch (error) {
      set({ error: error.message, isLoading: false });
      throw error;
    }
  },

  getDevice: (id) => {
    return get().devices.find(d => d.id === id);
  }
}));
