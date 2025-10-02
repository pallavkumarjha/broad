import { StyleSheet } from 'react-native';
import { responsive, spacing, typography } from '../../styles/responsive';
import type { Theme } from '../../styles/theme';

type Params = {
  colors: Theme['colors'];
};

export const createStyles = ({ colors }: Params) =>
  StyleSheet.create({
    scroll: {
      paddingBottom: spacing.xxl + responsive.spacing(48),
    },
    content: {
      gap: spacing.xxl,
      paddingTop: spacing.lg,
    },
    tagRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      columnGap: spacing.sm,
      rowGap: spacing.sm,
    },
    tag: {
      paddingHorizontal: spacing.lg,
      paddingVertical: responsive.spacing(8),
      borderRadius: spacing.xl,
      backgroundColor: colors.surfaceVariant,
      borderWidth: 1,
      borderColor: colors.border,
    },
    tagAccent: {
      backgroundColor: colors.accent,
    },
    tagText: {
      fontSize: typography.body,
      letterSpacing: 1,
      color: colors.textSecondary,
      fontWeight: '600',
    },
    tagTextOnAccent: {
      color: colors.surface,
    },
    section: {
      gap: spacing.lg,
    },
    sectionHeader: {
      fontSize: typography.caption,
      letterSpacing: 2,
      fontWeight: '600',
      color: colors.textTertiary,
      textTransform: 'uppercase',
    },
    sectionTitleBar: {
      height: responsive.spacing(3),
      width: responsive.spacing(64),
      borderRadius: spacing.lg,
      backgroundColor: colors.accent,
      opacity: 0.32,
    },
    sectionBody: {
      gap: spacing.lg,
    },
    runSheetCard: {
      borderRadius: spacing.xxl,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      paddingHorizontal: spacing.xxl,
      paddingVertical: spacing.xl,
      gap: spacing.lg,
    },
    runSheetRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: spacing.lg,
    },
    runSheetLabel: {
      flexShrink: 0,
      fontSize: typography.caption,
      letterSpacing: 2,
      color: colors.textSecondary,
      textTransform: 'uppercase',
    },
    runSheetValue: {
      flex: 1,
      textAlign: 'right',
      fontSize: typography.h5,
      fontWeight: '600',
      color: colors.text,
      lineHeight: responsive.fontSize(22),
    },
    runSheetDivider: {
      height: 1,
      backgroundColor: colors.border,
      opacity: 0.4,
    },
    highlightList: {
      gap: spacing.sm,
    },
    highlightRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: spacing.xl,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surfaceVariant,
      gap: spacing.md,
    },
    highlightMarker: {
      width: responsive.spacing(12),
      height: responsive.spacing(12),
      borderRadius: responsive.spacing(12),
      backgroundColor: colors.accent,
      marginTop: spacing.xs,
    },
    highlightCopy: {
      flex: 1,
      gap: spacing.xs,
    },
    highlightLabel: {
      fontSize: typography.caption,
      letterSpacing: 1,
      color: colors.textSecondary,
    },
    highlightValue: {
      fontSize: typography.body,
      color: colors.text,
      lineHeight: responsive.fontSize(18),
    },
    notes: {
      borderRadius: spacing.xxl,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.surface,
      paddingHorizontal: spacing.xl,
      paddingVertical: spacing.lg,
      gap: spacing.md,
    },
    notesLabel: {
      fontSize: typography.caption,
      letterSpacing: 2,
      color: colors.textSecondary,
      textTransform: 'uppercase',
    },
    notesBody: {
      fontSize: typography.h6,
      color: colors.text,
      lineHeight: responsive.fontSize(22),
    },
    footerSpace: {
      height: spacing.xxl,
    },
  });

export type { Params as CreateRideDetailsStylesParams };
