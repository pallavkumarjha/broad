import { StyleSheet } from 'react-native';
import { responsive, spacing, typography } from '../../styles/responsive';
import type { Theme } from '../../styles/theme';

type Params = {
  colors: Theme['colors'];
};

export const createStyles = ({ colors }: Params) =>
  StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.background,
    },
    headerContainer: {
      paddingTop: spacing.lg,
      paddingBottom: spacing.xs,
      paddingHorizontal: spacing.lg,
      backgroundColor: colors.background,
    },
    headerTitle: {
      fontSize: typography.h1,
      fontWeight: '700',
      color: colors.accent,
      letterSpacing: 0.5,
    },
    tabsContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      marginHorizontal: spacing.lg,
      marginTop: spacing.md,
      marginBottom: spacing.sm,
      paddingVertical: spacing.xs,
      paddingHorizontal: spacing.xs,
      borderRadius: spacing.xl,
      backgroundColor: colors.surfaceVariant,
      gap: spacing.xs / 2,
    },
    tabButton: {
      // flex: 1,
      // flexBasis: 0,
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: spacing.sm,
      paddingHorizontal: spacing.md,
      borderRadius: spacing.lg,
      position: 'relative',
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: 'transparent',
    },
    tabButtonActive: {
      backgroundColor: colors.surface,
      borderColor: colors.accent,
    },
    tabLabel: {
      fontSize: typography.caption,
      textTransform: 'uppercase',
      letterSpacing: 1,
      fontWeight: '600',
      color: colors.textSecondary,
    },
    tabLabelActive: {
      color: colors.accent,
    },
    tabCount: {
      fontSize: typography.caption,
      fontWeight: '600',
      color: colors.textTertiary,
    },
    tabCountActive: {
      color: colors.accent,
    },
    tabIndicator: {
      position: 'absolute',
      left: spacing.xs,
      right: spacing.xs,
      bottom: 0,
      height: responsive.spacing(3),
      borderRadius: spacing.lg,
      backgroundColor: colors.accent,
    },
    list: {
      flex: 1,
    },
    listContent: {
      paddingHorizontal: spacing.lg,
      paddingBottom: spacing.xxl + spacing.lg,
      gap: spacing.md,
    },
    rideCard: {
      borderRadius: spacing.xl,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      gap: spacing.sm,
    },
    rideCardHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    rideSchedule: {
      fontSize: typography.caption,
      color: colors.textTertiary,
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    rideStatusBadge: {
      paddingHorizontal: spacing.sm,
      paddingVertical: responsive.spacing(6),
      borderRadius: spacing.lg,
      fontSize: typography.caption,
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: 1,
    },
    statusConfirmed: {
      backgroundColor: colors.success,
      color: colors.surface,
    },
    statusWaitlisted: {
      backgroundColor: colors.warning,
      color: colors.surface,
    },
    statusDraft: {
      backgroundColor: colors.surfaceVariant,
      color: colors.textSecondary,
    },
    statusPublished: {
      backgroundColor: colors.accent,
      color: colors.surface,
    },
    rideTitle: {
      fontSize: typography.h4,
      fontWeight: '700',
      color: colors.text,
    },
    rideSummary: {
      fontSize: typography.body,
      color: colors.textSecondary,
      lineHeight: responsive.fontSize(18),
    },
    rideMetaList: {
      marginTop: spacing.sm,
      paddingTop: spacing.sm,
      gap: spacing.xs,
      borderTopWidth: 1,
      borderTopColor: colors.borderLight,
    },
    rideMetaItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: spacing.sm,
    },
    rideMetaLabel: {
      fontSize: typography.caption,
      color: colors.textTertiary,
      letterSpacing: 0.5,
      textTransform: 'uppercase',
      flexShrink: 0,
    },
    rideMetaValue: {
      fontSize: typography.caption,
      color: colors.text,
      fontWeight: '600',
      flexShrink: 1,
      textAlign: 'right',
    },
    ownerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: spacing.xs,
    },
    ownerText: {
      fontSize: typography.caption,
      color: colors.textSecondary,
    },
    emptyState: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.xl,
      alignItems: 'center',
      gap: spacing.sm,
    },
    emptyTitle: {
      fontSize: typography.h5,
      fontWeight: '600',
      color: colors.text,
    },
    emptyCopy: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      textAlign: 'center',
      lineHeight: responsive.fontSize(16),
    },
  });

export type { Params as CreateRidesStylesParams };
