import { StyleSheet } from 'react-native';
import { responsive, spacing } from '../../styles/responsive';
import type { Theme } from '../../styles/theme';

interface CreateStylesParams {
  colors: Theme['colors'];
  isDark: boolean;
}

export const createStyles = ({ colors, isDark }: CreateStylesParams) =>
  StyleSheet.create({
    backButton: {
      flexDirection: 'row',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: 999,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.accent,
      shadowColor: isDark ? '#000' : colors.accent,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
    },
    backIcon: {
      fontSize: responsive.fontSize(22),
      color: colors.accent,
      fontWeight: '600',
      justifyContent: 'center',
      alignContent: 'center',
    },
  });

export type { CreateStylesParams };