import { StyleSheet } from 'react-native';
import { responsive, spacing, typography } from '../../styles/responsive';
import type { Theme } from '../../styles/theme';

interface CreateStylesParams {
  colors: Theme['colors'];
  isDark: boolean;
}

export const createStyles = ({ colors, isDark }: CreateStylesParams) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    pageHeaderSticky: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.lg,
      paddingBottom: spacing.sm,
      backgroundColor: colors.background,
    },
    pageTitle: {
      fontSize: typography.h1,
      fontWeight: '700',
      color: colors.accent,
      letterSpacing: 0.5,
    },
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.xl,
      paddingBottom: spacing.xxl + spacing.lg,
      gap: spacing.xl,
    },
    header: {
      gap: spacing.sm,
    },
    stepRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.sm,
    },
    stepCount: {
      fontSize: typography.caption,
      fontWeight: '600',
      letterSpacing: 0.6,
      textTransform: 'uppercase',
      color: colors.textSecondary,
    },
    stepProgress: {
      fontSize: typography.caption,
      fontWeight: '600',
      color: colors.text,
    },
    progressTrack: {
      height: responsive.spacing(4),
      borderRadius: responsive.spacing(2),
      backgroundColor: isDark
        ? 'rgba(255, 255, 255, 0.1)'
        : 'rgba(26, 26, 26, 0.08)',
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      borderRadius: responsive.spacing(2),
      backgroundColor: colors.accent,
    },
    headerTitle: {
      fontSize: typography.h3,
      fontWeight: '700',
      color: colors.text,
    },
    headerSubtitle: {
      fontSize: typography.body,
      color: colors.textSecondary,
      lineHeight: typography.body * 1.4,
    },
    formSurface: {
      gap: spacing.lg,
      paddingVertical: spacing.lg,
    },
    inlineGroup: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.md,
    },
    fieldSet: {
      gap: spacing.sm,
      flexGrow: 1,
    },
    fieldSetCompact: {
      minWidth: responsive.spacing(120),
      maxWidth: '48%',
    },
    fieldTitle: {
      fontSize: typography.body,
      fontWeight: '600',
      color: colors.text,
    },
    fieldHint: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      lineHeight: typography.caption * 1.6,
    },
    inputControl: {
      borderRadius: spacing.lg,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      fontSize: typography.body,
      color: colors.text,
      backgroundColor: isDark ? colors.surface : colors.surface,
    },
    inputMultiline: {
      minHeight: responsive.spacing(80),
      textAlignVertical: 'top',
      lineHeight: typography.body * 1.5,
    },
    pickerTrigger: {
      borderRadius: spacing.lg,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      backgroundColor: isDark ? colors.surface : colors.surface,
    },
    pickerValue: {
      fontSize: typography.body,
      color: colors.text,
      fontWeight: '600',
    },
    datePickerContainer: {
      marginTop: spacing.sm,
      borderRadius: spacing.lg,
      borderWidth: 1,
      borderColor: colors.borderLight,
      backgroundColor: isDark ? colors.surfaceVariant : colors.surface,
      padding: spacing.md,
      gap: spacing.sm,
    },
    datePickerDismiss: {
      alignSelf: 'flex-end',
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs,
    },
    datePickerDismissLabel: {
      fontSize: typography.caption,
      fontWeight: '600',
      color: colors.accent,
    },
    optionGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    optionTile: {
      borderRadius: spacing.lg,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: isDark ? colors.surface : colors.surface,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.md,
      gap: spacing.xs,
      flexGrow: 1,
      minWidth: responsive.spacing(132),
    },
    optionTileActive: {
      borderColor: colors.accent,
      backgroundColor: isDark
        ? 'rgba(255, 107, 53, 0.18)'
        : 'rgba(255, 107, 53, 0.12)',
    },
    optionTitle: {
      fontSize: typography.body,
      fontWeight: '600',
      color: colors.text,
    },
    optionTitleActive: {
      color: colors.accent,
    },
    optionCopy: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      lineHeight: typography.caption * 1.6,
    },
    chipRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    chipButton: {
      borderRadius: spacing.lg,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: isDark ? colors.surface : colors.surface,
    },
    chipButtonActive: {
      borderColor: colors.accent,
      backgroundColor: colors.accent,
    },
    chipLabel: {
      fontSize: typography.caption,
      fontWeight: '600',
      color: colors.textSecondary,
    },
    chipLabelActive: {
      color: colors.surface,
    },
    safetyList: {
      gap: spacing.sm,
    },
    safetyItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: spacing.lg,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: isDark ? colors.surface : colors.surface,
      gap: spacing.sm,
    },
    safetyItemActive: {
      borderColor: colors.accent,
      backgroundColor: isDark
        ? 'rgba(255, 107, 53, 0.2)'
        : 'rgba(255, 107, 53, 0.12)',
    },
    safetyLabel: {
      fontSize: typography.body,
      color: colors.text,
      flex: 1,
    },
    safetyLabelActive: {
      color: colors.text,
      fontWeight: '600',
    },
    safetyIndicator: {
      width: responsive.spacing(16),
      height: responsive.spacing(16),
      borderRadius: responsive.spacing(8),
      backgroundColor: isDark ? colors.borderLight : colors.border,
    },
    safetyIndicatorActive: {
      backgroundColor: colors.accent,
    },
    actionGroup: {
      gap: spacing.md,
      paddingTop: spacing.lg,
      borderTopWidth: 1,
      borderTopColor: colors.borderLight,
      paddingBottom: spacing.xxl,
    },
    actionRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.sm,
    },
    primaryButton: {
      flex: 1,
      borderRadius: spacing.xl,
      overflow: 'hidden',
    },
    primaryButtonDisabled: {
      opacity: 0.4,
    },
    primaryButtonGradient: {
      width: '100%',
      paddingVertical: spacing.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    primaryButtonLabel: {
      fontSize: typography.body,
      fontWeight: '700',
      color: colors.surface,
    },
    secondaryButton: {
      flex: 1,
      borderRadius: spacing.xl,
      borderWidth: 1,
      borderColor: colors.border,
      paddingVertical: spacing.md,
      backgroundColor: isDark ? colors.surface : colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'stretch',
    },
    secondaryButtonLabel: {
      fontSize: typography.body,
      color: colors.text,
      fontWeight: '600',
    },
    draftButton: {
      borderRadius: spacing.xl,
      borderWidth: 1,
      borderColor: colors.border,
      paddingVertical: spacing.md,
      backgroundColor: isDark ? colors.surface : colors.surface,
      alignItems: 'center',
      justifyContent: 'center',
      alignSelf: 'stretch',
    },
    draftButtonLabel: {
      fontSize: typography.body,
      color: colors.textSecondary,
      fontWeight: '600',
    },
  });
