import { StyleSheet } from 'react-native';
import { responsive, spacing } from '../../styles/responsive';
import type { Theme } from '../../styles/theme';

type Params = {
  colors: Theme['colors'];
};

export const createStyles = ({ colors }: Params) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'flex-end',
    },
    backdrop: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: colors.overlay,
    },
    keyboardAvoider: {
      width: '100%',
    },
    sheet: {
      backgroundColor: colors.surface,
      borderTopLeftRadius: spacing.xxl,
      borderTopRightRadius: spacing.xxl,
      paddingHorizontal: spacing.lg,
      paddingTop: spacing.xl,
      paddingBottom: spacing.xxl + spacing.lg,
      marginTop: spacing.md,
      alignSelf: 'center',
      width: '100%',
      maxWidth: responsive.wp(100),
      height: responsive.hp(88),
      maxHeight: responsive.hp(92),
      minHeight: responsive.hp(70),
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: colors.accent,
      shadowOffset: { width: 0, height: 12 },
      shadowOpacity: 0.16,
      shadowRadius: 24,
      elevation: 12,
      gap: spacing.md,
    },
    grabber: {
      alignSelf: 'center',
      width: responsive.spacing(64),
      height: responsive.spacing(6),
      borderRadius: spacing.lg,
      backgroundColor: colors.border,
      marginBottom: spacing.lg,
    },
    header: {
      gap: spacing.xs,
    },
    title: {
      fontSize: responsive.fontSize(20),
      fontWeight: '700',
      color: colors.text,
    },
    subtitle: {
      fontSize: responsive.fontSize(14),
      color: colors.textSecondary,
    },
    content: {
      flexGrow: 1,
    },
  });

export type { Params as CreateBottomSheetStylesParams };
