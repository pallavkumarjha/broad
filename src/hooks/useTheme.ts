import { useAppStore } from '../store';
import { getTheme, Theme } from '../styles/theme';

export const useTheme = (): Theme => {
  const theme = useAppStore((state) => state.ui.theme);
  return getTheme(theme === 'dark');
};