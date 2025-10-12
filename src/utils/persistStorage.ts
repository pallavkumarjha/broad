import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system/legacy';
import type { StateStorage } from 'zustand/middleware';

const getFilePath = (name: string) => {
  const directory = FileSystem.documentDirectory ?? FileSystem.cacheDirectory;
  return `${directory ?? ''}${name}.json`;
};

const createNativeStorage = (): StateStorage => ({
  getItem: async (name) => {
    try {
      const path = getFilePath(name);
      const info = await FileSystem.getInfoAsync(path);
      if (!info.exists) {
        return null;
      }
      return await FileSystem.readAsStringAsync(path);
    } catch {
      return null;
    }
  },
  setItem: async (name, value) => {
    try {
      const path = getFilePath(name);
      await FileSystem.writeAsStringAsync(path, value, {
        encoding: FileSystem.EncodingType.UTF8,
      });
    } catch (error) {
      console.warn('[persist] Failed to write storage file', error);
    }
  },
  removeItem: async (name) => {
    try {
      const path = getFilePath(name);
      await FileSystem.deleteAsync(path, { idempotent: true });
    } catch (error) {
      console.warn('[persist] Failed to remove storage file', error);
    }
  },
});

const createWebStorage = (): StateStorage => ({
  getItem: (name) => {
    if (typeof window === 'undefined' || !window.localStorage) {
      return null;
    }
    return window.localStorage.getItem(name);
  },
  setItem: (name, value) => {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(name, value);
  },
  removeItem: (name) => {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.removeItem(name);
  },
});

export const getPersistStorage = (): StateStorage => {
  return Platform.OS === 'web' ? createWebStorage() : createNativeStorage();
};
