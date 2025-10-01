import { StyleSheet } from 'react-native';
import { responsive, spacing, typography, shadows } from '../../styles/responsive';
import type { Theme } from '../../styles/theme';

interface CreateStylesParams {
  colors: Theme['colors'];
  isDark: boolean;
}

export const createStyles = ({ colors, isDark }: CreateStylesParams) =>
  StyleSheet.create({
    container: {
      flex: 1,
    },
    content: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.xl,
      paddingBottom: spacing.xxl,
      gap: spacing.xl,
    },
    heroCard: {
      backgroundColor: isDark ? colors.surfaceVariant : colors.surface,
      borderRadius: spacing.xxl,
      padding: spacing.xl,
      borderWidth: 1,
      borderColor: colors.borderLight,
      gap: spacing.md,
      ...shadows.md,
    },
    heroTopRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
    },
    heroBadge: {
      borderRadius: spacing.lg,
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs / 2,
      backgroundColor: isDark
        ? 'rgba(255, 255, 255, 0.06)'
        : 'rgba(26, 26, 26, 0.05)',
    },
    heroBadgeLabel: {
      fontSize: typography.caption,
      fontWeight: '600',
      letterSpacing: 0.8,
      textTransform: 'uppercase',
      color: colors.textSecondary,
    },
    progressPercent: {
      fontSize: typography.small,
      fontWeight: '600',
      color: colors.accent,
    },
    heroTitle: {
      fontSize: typography.h3,
      fontWeight: '700',
      color: colors.text,
    },
    heroSubtitle: {
      fontSize: typography.body,
      color: colors.textSecondary,
      lineHeight: typography.body * 1.4,
    },
    heroSubMetaRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    heroSubMetaText: {
      fontSize: typography.caption,
      color: colors.textTertiary,
    },
    progressTrack: {
      height: responsive.spacing(5),
      borderRadius: responsive.spacing(3),
      backgroundColor: isDark
        ? 'rgba(255, 255, 255, 0.08)'
        : 'rgba(26, 26, 26, 0.08)',
      overflow: 'hidden',
    },
    progressFill: {
      height: '100%',
      borderRadius: responsive.spacing(3),
      backgroundColor: colors.accent,
    },
    heroMetaRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    heroMeta: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      borderRadius: spacing.lg,
      backgroundColor: isDark
        ? 'rgba(255, 255, 255, 0.05)'
        : 'rgba(26, 26, 26, 0.05)',
    },
    heroMetaLabel: {
      fontSize: typography.caption,
      fontWeight: '600',
      color: colors.text,
    },
    heroDivider: {
      height: 1,
      backgroundColor: colors.borderLight,
      marginTop: spacing.sm,
    },
    stepIndicatorRow: {
      flexDirection: 'row',
      gap: spacing.sm,
      marginTop: spacing.sm,
    },
    stepIndicator: {
      flex: 1,
      borderRadius: spacing.lg,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      backgroundColor: isDark
        ? 'rgba(255, 255, 255, 0.04)'
        : 'rgba(26, 26, 26, 0.04)',
      borderWidth: 1,
      borderColor: colors.borderLight,
    },
    stepIndicatorActive: {
      borderColor: colors.accent,
      backgroundColor: isDark
        ? 'rgba(255, 107, 53, 0.22)'
        : 'rgba(255, 107, 53, 0.12)',
    },
    stepIndicatorComplete: {
      borderColor: colors.accent,
      backgroundColor: isDark
        ? 'rgba(255, 107, 53, 0.18)'
        : 'rgba(255, 107, 53, 0.16)',
    },
    stepIndicatorLabel: {
      fontSize: typography.caption,
      fontWeight: '600',
      color: colors.textSecondary,
      textTransform: 'uppercase',
    },
    stepIndicatorLabelActive: {
      color: colors.accent,
    },
    section: {
      gap: spacing.md,
    },
    card: {
      backgroundColor: isDark ? colors.surfaceVariant : colors.surface,
      borderRadius: spacing.xl,
      padding: spacing.xl,
      borderWidth: 1,
      borderColor: colors.border,
      gap: spacing.lg,
    },
    fieldGroup: {
      gap: spacing.md,
    },
    fieldHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: spacing.sm,
    },
    fieldLabel: {
      fontSize: typography.body,
      fontWeight: '600',
      color: colors.text,
    },
    prefillTag: {
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.xs / 2,
      borderRadius: spacing.lg,
      backgroundColor: isDark
        ? 'rgba(255, 255, 255, 0.08)'
        : 'rgba(26, 26, 26, 0.05)',
    },
    prefillTagLabel: {
      fontSize: typography.caption,
      fontWeight: '600',
      color: colors.textSecondary,
    },
    input: {
      borderRadius: spacing.lg,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      fontSize: typography.body,
      color: colors.text,
      backgroundColor: isDark ? colors.surface : colors.background,
    },
    inputMultiline: {
      minHeight: responsive.spacing(72),
      textAlignVertical: 'top',
      lineHeight: typography.body * 1.5,
    },
    helperText: {
      fontSize: typography.caption,
      color: colors.textSecondary,
    },
    optionGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    optionPill: {
      borderRadius: spacing.xl,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: isDark ? colors.surface : colors.background,
      minWidth: responsive.spacing(96),
      gap: spacing.xs,
    },
    optionPillActive: {
      borderColor: colors.accent,
      backgroundColor: isDark
        ? 'rgba(255, 107, 53, 0.2)'
        : 'rgba(255, 107, 53, 0.12)',
    },
    optionLabel: {
      fontSize: typography.body,
      fontWeight: '600',
      color: colors.text,
    },
    optionLabelActive: {
      color: colors.accent,
    },
    optionDescription: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      lineHeight: typography.caption * 1.6,
    },
    chipRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    chip: {
      borderRadius: spacing.lg,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.xs,
      backgroundColor: isDark
        ? 'rgba(255, 255, 255, 0.06)'
        : 'rgba(26, 26, 26, 0.04)',
    },
    chipActive: {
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
    summaryCard: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: spacing.xl,
      padding: spacing.lg,
      backgroundColor: isDark
        ? 'rgba(255, 255, 255, 0.04)'
        : 'rgba(26, 26, 26, 0.02)',
      gap: spacing.sm,
    },
    summaryTitle: {
      fontSize: typography.body,
      fontWeight: '600',
      color: colors.text,
    },
    summaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: spacing.sm,
    },
    summaryLabel: {
      fontSize: typography.small,
      color: colors.textSecondary,
    },
    summaryValue: {
      fontSize: typography.small,
      fontWeight: '600',
      color: colors.text,
    },
    divider: {
      height: 1,
      backgroundColor: colors.borderLight,
      marginVertical: spacing.sm,
    },
    safetyList: {
      gap: spacing.sm,
    },
    safetyRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: spacing.lg,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: isDark ? colors.surface : colors.background,
      gap: spacing.sm,
    },
    safetyLabel: {
      fontSize: typography.body,
      color: colors.text,
      flex: 1,
    },
    safetyToggle: {
      width: responsive.spacing(36),
      height: responsive.spacing(20),
      borderRadius: responsive.spacing(10),
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: isDark
        ? 'rgba(255, 255, 255, 0.06)'
        : 'rgba(26, 26, 26, 0.08)',
      alignItems: 'flex-start',
      padding: spacing.xs / 2,
    },
    safetyToggleActive: {
      borderColor: colors.accent,
      backgroundColor: colors.accent,
      alignItems: 'flex-end',
    },
    safetyThumb: {
      width: responsive.spacing(16),
      height: responsive.spacing(16),
      borderRadius: responsive.spacing(8),
      backgroundColor: colors.surface,
    },
    buttonGroup: {
      gap: spacing.sm,
    },
    primaryButton: {
      borderRadius: spacing.xl,
      overflow: 'hidden',
    },
    primaryButtonDisabled: {
      opacity: 0.4,
    },
    primaryButtonGradient: {
      paddingVertical: spacing.md,
      alignItems: 'center',
      justifyContent: 'center',
    },
    primaryButtonLabel: {
      fontSize: typography.body,
      fontWeight: '700',
      color: colors.surface,
    },
    secondaryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: spacing.sm,
    },
    secondarySlot: {
      flex: 1,
    },
    secondaryAction: {
      paddingVertical: spacing.sm,
    },
    secondaryLabel: {
      fontSize: typography.caption,
      color: colors.textSecondary,
    },
    secondaryLabelStrong: {
      color: colors.text,
      fontWeight: '600',
    },
    secondaryAlignRight: {
      alignItems: 'flex-end',
    },
  });
