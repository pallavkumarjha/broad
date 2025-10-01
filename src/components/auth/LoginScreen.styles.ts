import { StyleSheet } from 'react-native';
import { responsive, spacing, typography } from '../../styles/responsive';
import type { Theme } from '../../styles/theme';

interface CreateStylesParams {
  colors: Theme['colors'];
  isDark: boolean;
  canSubmit: boolean;
  primaryActionTextColor: string;
}

export const createStyles = ({
  colors,
  isDark,
  canSubmit,
  primaryActionTextColor,
}: CreateStylesParams) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    gradient: {
      ...StyleSheet.absoluteFillObject,
    },
    keyboard: {
      flex: 1,
    },
    container: {
      flex: 1,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.xl,
    },
    content: {
      flex: 1,
      justifyContent: 'space-between',
    },
    topSection: {
      gap: spacing.xl,
    },
    navRow: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      minHeight: responsive.hp(5),
    },
    backButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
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
    backButtonPlaceholder: {
      minHeight: responsive.hp(5),
    },
    backIcon: {
      fontSize: responsive.fontSize(18),
      color: colors.accent,
      fontWeight: '600',
      letterSpacing: -0.5,
    },
    brandRow: {
      gap: spacing.xs,
    },
    brandMark: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    brandGlyph: {
      fontSize: responsive.fontSize(32),
      fontWeight: '800',
      letterSpacing: 2,
      color: colors.text,
    },
    accentDot: {
      width: 10,
      height: 10,
      borderRadius: 5,
      backgroundColor: colors.accent,
    },
    brandTagline: {
      marginTop: spacing.xs,
      fontSize: typography.caption,
      letterSpacing: 2,
      color: colors.textSecondary,
    },
    heroSection: {
      gap: spacing.md,
    },
    eyebrow: {
      fontSize: typography.caption,
      fontWeight: '600',
      letterSpacing: 3,
      color: colors.accent,
    },
    heroTitle: {
      fontSize: responsive.fontSize(40),
      fontWeight: '800',
      lineHeight: responsive.fontSize(44),
      color: colors.text,
    },
    heroSubtitle: {
      fontSize: typography.h4,
      lineHeight: responsive.fontSize(26),
      color: colors.textSecondary,
      maxWidth: '90%',
    },
    formSection: {
      gap: spacing.md,
      marginTop: spacing.xl,
    },
    formLabel: {
      fontSize: typography.caption,
      letterSpacing: 2,
      color: colors.textSecondary,
    },
    inputShell: {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: 18,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surfaceVariant,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
    },
    countryTrigger: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.sm,
      borderRadius: 12,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.borderLight,
    },
    flagText: {
      fontSize: responsive.fontSize(18),
    },
    countryCode: {
      fontSize: typography.h5,
      fontWeight: '600',
      color: colors.text,
    },
    triggerChevron: {
      fontSize: responsive.fontSize(12),
      color: colors.textTertiary,
    },
    divider: {
      width: 1,
      height: '70%',
      backgroundColor: colors.borderLight,
      marginHorizontal: spacing.sm,
    },
    phoneInput: {
      flex: 1,
      fontSize: typography.h4,
      fontWeight: '600',
      color: colors.text,
      padding: 0,
    },
    helperText: {
      fontSize: typography.caption,
      color: colors.textSecondary,
    },
    submitButton: {
      marginTop: spacing.lg,
      borderRadius: 18,
      paddingVertical: spacing.md,
      alignItems: 'center',
      backgroundColor: canSubmit ? colors.accent : colors.interactiveDisabled,
    },
    submitLabel: {
      fontSize: typography.h5,
      fontWeight: '700',
      color: primaryActionTextColor,
      letterSpacing: 1,
    },
    footer: {
      marginTop: spacing.xl,
      gap: spacing.xs,
      alignItems: 'center',
    },
    footerText: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      textAlign: 'center',
    },
    secondaryLink: {
      fontSize: typography.caption,
      color: colors.textTertiary,
      textAlign: 'center',
    },
  });

export type { CreateStylesParams };
