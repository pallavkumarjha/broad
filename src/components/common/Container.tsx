import React from 'react';
import { View, ViewStyle, StyleSheet } from 'react-native';
import { responsive, spacing } from '../../styles/responsive';
import { useTheme } from '../../hooks/useTheme';

interface ContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  centered?: boolean;
  flex?: boolean;
  safeArea?: boolean;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  style,
  padding = 'md',
  centered = false,
  flex = true,
  safeArea = false,
}) => {
  const theme = useTheme();
  
  const paddingValue = {
    none: 0,
    sm: spacing.sm,
    md: spacing.md,
    lg: spacing.lg,
    xl: spacing.xl,
  }[padding];

  const containerStyle: ViewStyle = {
    backgroundColor: theme.colors.background,
    padding: paddingValue,
    ...(flex && { flex: 1 }),
    ...(centered && {
      justifyContent: 'center',
      alignItems: 'center',
    }),
    ...(safeArea && {
      paddingTop: responsive.hp(6), // Account for status bar
    }),
  };

  return (
    <View style={[containerStyle, style]}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});