import { Platform } from 'react-native';

const normalizeUrl = (value: string) => value.replace(/\/+$/, '');

const WEB_DEFAULT_BASE = 'http://localhost:3000';

const webBase = normalizeUrl(
  process.env.EXPO_PUBLIC_API_URL ? String(process.env.EXPO_PUBLIC_API_URL) : WEB_DEFAULT_BASE,
);

const nativeBase = normalizeUrl('https://broad-be.vercel.app');

export const getApiBaseUrl = (): string => {
  return Platform.OS === 'web' ? webBase : nativeBase;
};
