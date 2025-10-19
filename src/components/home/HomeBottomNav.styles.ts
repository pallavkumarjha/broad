import { StyleSheet } from 'react-native';
import { responsive, spacing } from '../../styles/responsive';
import type { Theme } from '../../styles/theme';

interface CreateStylesParams {
  colors: Theme['colors'];
  isDark: boolean;
}

const ICON_SIZE = responsive.spacing(28);
const GRID_GAP = spacing.xs / 2;

export const createStyles = ({ colors, isDark }: CreateStylesParams) =>
  StyleSheet.create({
    outerWrapper: {
      position: 'absolute',
      left: spacing.sm,
      right: spacing.sm,
      bottom: spacing.lg,
      zIndex: 10,
    },
    navShell: {
      borderRadius: responsive.spacing(22),
      borderWidth: 1,
      borderColor: isDark ? 'rgba(255, 255, 255, 0.06)' : 'rgba(0, 0, 0, 0.04)',
      backgroundColor: colors.primaryDark,
      overflow: 'hidden',
    },
    container: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: spacing.sm,
      paddingVertical: spacing.md,
      gap: spacing.sm,
    },
    tab: {
      flex: 1,
      alignItems: 'center',
      paddingVertical: spacing.sm,
      gap: spacing.xs,
    },
    tabActive: {
      transform: [{ translateY: -responsive.spacing(3) }],
    },
    iconWrapper: {
      width: ICON_SIZE,
      height: ICON_SIZE,
      borderRadius: ICON_SIZE / 2,
      alignItems: 'center',
      justifyContent: 'center',
    },
    bottomIndicator: {
      width: responsive.spacing(24),
      height: responsive.spacing(3),
      borderRadius: responsive.spacing(3),
      backgroundColor: 'transparent',
    },
    bottomIndicatorActive: {
      backgroundColor: colors.accent,
    },
    iconGrid: {
      width: ICON_SIZE * 0.8,
      height: ICON_SIZE * 0.8,
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: GRID_GAP,
      alignContent: 'space-between',
    },
    iconGridCell: {
      width: (ICON_SIZE * 0.8 - GRID_GAP) / 2,
      height: (ICON_SIZE * 0.8 - GRID_GAP) / 2,
      borderRadius: responsive.spacing(4),
      borderWidth: 1.5,
    },
    iconFlag: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      gap: spacing.xs / 2,
    },
    iconFlagPole: {
      width: responsive.spacing(3),
      height: ICON_SIZE * 0.75,
      borderRadius: responsive.spacing(3),
    },
    iconFlagBanner: {
      width: ICON_SIZE * 0.55,
      height: ICON_SIZE * 0.45,
      borderRadius: responsive.spacing(4),
      borderWidth: 1.5,
    },
    iconCrew: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: spacing.xs,
      position: 'relative',
      color: "white",
    },
    iconCrewHead: {
      width: ICON_SIZE * 0.34,
      height: ICON_SIZE * 0.34,
      borderRadius: (ICON_SIZE * 0.34) / 2,
      borderWidth: 1.5,
    },
    iconCrewConnector: {
      position: 'absolute',
      top: ICON_SIZE * 0.34,
      left: spacing.xs * 1.4,
      width: ICON_SIZE * 0.45,
      height: responsive.spacing(3),
      borderRadius: responsive.spacing(2),
    },
    iconGarage: {
      alignItems: 'center',
      gap: spacing.xs / 2,
    },
    iconGarageRoof: {
      width: ICON_SIZE * 0.9,
      height: ICON_SIZE * 0.3,
      borderBottomWidth: 2,
      borderLeftWidth: 2,
      borderRightWidth: 2,
      borderTopWidth: 0,
      borderColor: 'transparent',
      transform: [{ skewX: '-10deg' }],
    },
    iconGarageBody: {
      width: ICON_SIZE * 0.9,
      paddingVertical: spacing.xs / 2,
      borderWidth: 1.5,
      borderRadius: spacing.xs,
      alignItems: 'center',
      gap: spacing.xs / 2,
    },
    iconGarageDoor: {
      width: '75%',
      height: spacing.md,
      borderWidth: 1,
      borderRadius: spacing.xs / 2,
    },
    iconGarageHandle: {
      width: spacing.sm,
      height: spacing.xs / 2,
      borderRadius: spacing.xs / 2,
    },
    iconProfile: {
      alignItems: 'center',
      justifyContent: 'center',
      gap: spacing.xs / 2,
    },
    iconProfileRing: {
      width: ICON_SIZE * 0.7,
      height: ICON_SIZE * 0.7,
      borderRadius: (ICON_SIZE * 0.7) / 2,
      borderWidth: 1.5,
    },
    iconProfileNode: {
      width: ICON_SIZE * 0.3,
      height: ICON_SIZE * 0.3,
      borderRadius: (ICON_SIZE * 0.3) / 2,
    },
  });

export type { CreateStylesParams };
