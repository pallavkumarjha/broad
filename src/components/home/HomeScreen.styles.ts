import { StyleSheet } from 'react-native';
import { responsive, spacing, typography } from '../../styles/responsive';
import type { Theme } from '../../styles/theme';

interface CreateStylesParams {
  colors: Theme['colors'];
}

export const createStyles = ({ colors }: CreateStylesParams) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: colors.background,
    },
    gradient: {
      ...StyleSheet.absoluteFillObject,
    },
    container: {
      flex: 1,
      paddingTop: spacing.xl,
      paddingBottom: spacing.md,
      gap: spacing.md,
    },
    fill: {
      flex: 1,
    },
    content: {
      flex: 1,
    },
    scrollContent: {
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.xl,
      paddingBottom: spacing.xxl + responsive.spacing(48),
      gap: spacing.xl,
    },
    overviewHeader: {
      gap: spacing.sm,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: spacing.md,
    },
    headerText: {
      flex: 1,
      gap: spacing.xs,
    },
    greeting: {
      fontSize: typography.h3,
      fontWeight: '700',
      color: colors.text,
    },
    subGreeting: {
      fontSize: typography.body,
      color: colors.textSecondary,
    },
    statusDescription: {
      fontSize: typography.small,
      color: colors.textTertiary,
      maxWidth: '85%',
    },
    notificationButton: {
      padding: spacing.xs,
    },
    notificationBell: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs / 2,
    },
    notificationBellTop: {
      width: responsive.spacing(6),
      height: responsive.spacing(6),
      borderRadius: responsive.spacing(3),
      backgroundColor: colors.accent,
    },
    notificationBellBody: {
      width: responsive.spacing(18),
      height: responsive.spacing(18),
      borderRadius: responsive.spacing(9),
      borderWidth: 1.5,
      borderColor: colors.accent,
      alignItems: 'center',
      justifyContent: 'flex-end',
      paddingBottom: responsive.spacing(2),
    },
    notificationBellRim: {
      width: responsive.spacing(20),
      height: responsive.spacing(3),
      borderRadius: responsive.spacing(2),
      backgroundColor: colors.accent,
    },
    notificationBellClapper: {
      width: responsive.spacing(6),
      height: responsive.spacing(6),
      borderRadius: responsive.spacing(3),
      backgroundColor: colors.accent,
    },
    section: {
      gap: spacing.md,
    },
    sectionTitle: {
      fontSize: typography.h5,
      fontWeight: '700',
      color: colors.text,
    },
    cardStack: {
      gap: spacing.md,
    },
    rideCard: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.lg,
      borderRadius: spacing.xl,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      gap: spacing.sm,
      shadowColor: colors.accent,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.08,
      shadowRadius: 20,
      elevation: 6,
    },
    rideHeader: {
      flexDirection: 'row',
      alignItems: 'baseline',
      justifyContent: 'space-between',
      gap: spacing.sm,
    },
    rideName: {
      fontSize: typography.h4,
      fontWeight: '700',
      color: colors.text,
    },
    rideDate: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      letterSpacing: 1,
    },
    rideTime: {
      fontSize: typography.h6,
      fontWeight: '600',
      color: colors.text,
    },
    rideRoute: {
      fontSize: typography.caption,
      color: colors.textSecondary,
    },
    rideMetaRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: spacing.sm,
    },
    metaPill: {
      paddingHorizontal: spacing.sm,
      paddingVertical: responsive.spacing(6),
      borderRadius: spacing.lg,
      backgroundColor: colors.surfaceVariant,
    },
    metaText: {
      fontSize: typography.small,
      letterSpacing: 1,
      color: colors.textSecondary,
      fontWeight: '600',
    },
    metaAccent: {
      backgroundColor: colors.accent,
    },
    metaAccentText: {
      color: colors.surface,
    },
    nearbyGrid: {
      gap: spacing.md,
    },
    nearbyCard: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: spacing.xl,
      backgroundColor: colors.surfaceVariant,
      borderWidth: 1,
      borderColor: colors.border,
      gap: spacing.sm,
    },
    nearbyHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    nearbyName: {
      fontSize: typography.h6,
      fontWeight: '600',
      color: colors.text,
    },
    nearbyDistance: {
      fontSize: typography.caption,
      color: colors.textSecondary,
      letterSpacing: 1,
    },
    nearbyRoute: {
      fontSize: typography.caption,
      color: colors.textSecondary,
    },
    nearbyMetaRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    nearbyMeta: {
      fontSize: typography.small,
      color: colors.textTertiary,
      letterSpacing: 1,
    },
    comingSoonCard: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.xl,
      borderRadius: spacing.xl,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      gap: spacing.sm,
      shadowColor: colors.accent,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.08,
      shadowRadius: 20,
      elevation: 6,
      marginHorizontal: spacing.lg,
    },
    comingSoonBadge: {
      fontSize: typography.caption,
      letterSpacing: 2,
      fontWeight: '600',
      color: colors.accent,
    },
    comingSoonTitle: {
      fontSize: typography.h3,
      fontWeight: '700',
      color: colors.text,
    },
    comingSoonCopy: {
      fontSize: typography.body,
      color: colors.textSecondary,
      lineHeight: responsive.fontSize(20),
    },
    profileCard: {
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.xl,
      borderRadius: spacing.xl,
      backgroundColor: colors.surface,
      borderWidth: 1,
      borderColor: colors.border,
      gap: spacing.lg,
      shadowColor: colors.accent,
      shadowOffset: { width: 0, height: 10 },
      shadowOpacity: 0.08,
      shadowRadius: 20,
      elevation: 6,
    },
    profileBadge: {
      fontSize: typography.caption,
      letterSpacing: 2,
      fontWeight: '600',
      color: colors.accent,
    },
    profileName: {
      fontSize: typography.h3,
      fontWeight: '700',
      color: colors.text,
    },
    profileRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    profileLabel: {
      fontSize: typography.caption,
      letterSpacing: 2,
      color: colors.textTertiary,
    },
    profileValue: {
      fontSize: typography.h6,
      fontWeight: '600',
      color: colors.text,
    },
    logoutButton: {
      marginTop: spacing.md,
      borderRadius: spacing.lg,
      paddingVertical: spacing.md,
      alignItems: 'center',
      backgroundColor: colors.accent,
    },
    logoutLabel: {
      fontSize: typography.h5,
      fontWeight: '700',
      color: colors.surface,
      letterSpacing: 1,
    },
  });

export type { CreateStylesParams };
