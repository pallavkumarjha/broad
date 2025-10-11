import { StyleSheet } from 'react-native';
import { responsive, spacing, typography } from '../../styles/responsive';
import type { Theme } from '../../styles/theme';

interface CreateStylesParams {
  colors: Theme['colors'];
  isDark: boolean;
  isComplete: boolean;
  primaryActionTextColor: string;
}

export const createStyles = ({
  colors,
  isDark,
  isComplete,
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
    webKeyboard: {
      width: '100%',
      alignItems: 'center',
      paddingVertical: spacing.xxl,
    },
    container: {
      flex: 1,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.xl,
    },
    webWrapper: {
      width: '100%',
      alignItems: 'center',
    },
    webCard: {
      width: '100%',
      maxWidth: 720,
      borderRadius: spacing.xl,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      shadowColor: colors.accent,
      shadowOpacity: 0.1,
      shadowRadius: 32,
      shadowOffset: { width: 0, height: 24 },
      elevation: 12,
      paddingHorizontal: spacing.xxl,
      paddingVertical: spacing.xxl,
    },
    content: {
      flex: 1,
      justifyContent: 'space-between',
    },
    topSection: {
      gap: spacing.lg,
    },
    editButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: 999,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: isDark ? '#000' : colors.accent,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.08,
      shadowRadius: 12,
      elevation: 4,
      alignSelf: 'flex-start',
    },
    editIcon: {
      fontSize: responsive.fontSize(18),
      color: colors.accent,
      fontWeight: '600',
      letterSpacing: -0.5,
    },
    heroSection: {
      gap: spacing.sm,
      paddingRight: spacing.lg,
    },
    eyebrow: {
      fontSize: typography.caption,
      fontWeight: '600',
      letterSpacing: 3,
      color: colors.accent,
    },
    heroTitle: {
      fontSize: responsive.fontSize(34),
      fontWeight: '800',
      lineHeight: responsive.fontSize(38),
      color: colors.text,
    },
    heroSubtitle: {
      fontSize: typography.h4,
      lineHeight: responsive.fontSize(24),
      color: colors.textSecondary,
    },
    phoneHighlight: {
      marginTop: spacing.sm,
      fontSize: typography.h5,
      fontWeight: '600',
      color: colors.text,
      letterSpacing: 1,
    },
    otpSection: {
      gap: spacing.xl,
    },
    otpInputContainer: {
      width: '100%',
      gap: spacing.md,
      paddingHorizontal: spacing.md,
    },
    otpLabel: {
      fontSize: typography.caption,
      fontWeight: '600',
      letterSpacing: 2,
      color: colors.accent,
      textAlign: 'left',
    },
    otpInput: {
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      fontSize: responsive.fontSize(18),
      fontWeight: '600',
      color: colors.text,
      textAlign: 'center',
      letterSpacing: 4,
      shadowColor: isDark ? '#000' : colors.accent,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 3,
    },
    otpInputShell: {
      width: '100%',
      alignItems: 'center',
      gap: spacing.md,
      paddingHorizontal: spacing.md,
    },
    otpBoxes: {
      flexDirection: 'row',
      justifyContent: 'space-evenly',
      alignItems: 'center',
      width: '100%',
    },
    otpBox: {
      flexGrow: 0,
      width: responsive.wp(11),
      minWidth: responsive.spacing(36),
      maxWidth: responsive.spacing(52),
      aspectRatio: 1,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
      shadowColor: isDark ? '#000' : colors.accent,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 3,
    },
    otpBoxActive: {
      borderColor: colors.accent,
      backgroundColor: colors.surfaceVariant,
    },
    otpDigit: {
      fontSize: responsive.fontSize(26),
      fontWeight: '700',
      color: colors.text,
    },
    otpHiddenInput: {
      position: 'absolute',
      opacity: 0,
      height: 1,
      width: 1,
      top: 0,
      left: 0,
      zIndex: -1,
    },
    helperRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      marginTop: spacing.sm,
    },
    helperText: {
      fontSize: typography.caption,
      color: colors.textSecondary,
    },
    errorText: {
      fontSize: typography.caption,
      color: colors.error,
    },
    resendButton: {
      paddingHorizontal: spacing.xs,
      paddingVertical: spacing.xs,
    },
    resendLabel: {
      fontSize: typography.caption,
      fontWeight: '600',
      color: colors.accent,
      letterSpacing: 1,
      textTransform: 'uppercase',
    },
    submitButton: {
      marginTop: spacing.xl,
      borderRadius: 18,
      paddingVertical: spacing.md,
      alignItems: 'center',
      backgroundColor: isComplete ? colors.accent : colors.interactiveDisabled,
    },
    submitLabel: {
      fontSize: typography.h5,
      fontWeight: '700',
      color: primaryActionTextColor,
      letterSpacing: 1,
    },
    footer: {
      gap: spacing.sm,
      alignItems: 'center',
      marginTop: spacing.xl,
    },
    footerText: {
      fontSize: typography.caption,
      color: colors.textTertiary,
      textAlign: 'center',
      maxWidth: '90%',
    },
  });

export type { CreateStylesParams };
