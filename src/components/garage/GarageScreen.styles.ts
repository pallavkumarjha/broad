import { StyleSheet } from 'react-native';
import { spacing, typography } from '../../styles/responsive';
import type { Theme } from '../../styles/theme';

type Params = {
  colors: Theme['colors'];
};

export const createStyles = ({ colors }: Params) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.xl,
      gap: spacing.lg,
      backgroundColor: colors.background,
    },
    title: {
      fontSize: typography.h2,
      fontWeight: '700',
      color: colors.text,
    },
    statusText: {
      fontSize: typography.body,
      color: colors.textSecondary,
    },
    errorText: {
      color: colors.error,
    },
    primaryButton: {
      alignSelf: 'flex-start',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.sm,
      borderRadius: spacing.lg,
      backgroundColor: colors.accent,
    },
    primaryButtonText: {
      fontSize: typography.body,
      fontWeight: '700',
      color: colors.surface,
    },
    disabledButton: {
      opacity: 0.6,
    },
    metaText: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      marginTop: spacing.xs,
    },
    detailsBlock: {
      marginTop: spacing.lg,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: spacing.lg,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      gap: spacing.xs,
    },
    detailsTitle: {
      fontSize: typography.body,
      fontWeight: '700',
      color: colors.text,
    },
    detailsLine: {
      fontSize: typography.caption,
      color: colors.textSecondary,
    },
  });

export type { Params as CreateGarageStylesParams };
