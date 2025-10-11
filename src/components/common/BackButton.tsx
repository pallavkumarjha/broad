import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { createStyles } from './BackButton.styles';

interface BackButtonProps {
  onPress: () => void;
  accessibilityLabel?: string;
  style?: any;
  iconStyle?: any;
  disabled?: boolean;
  activeOpacity?: number;
}

const BackButton: React.FC<BackButtonProps> = ({
  onPress,
  accessibilityLabel = 'Go back',
  style,
  iconStyle,
  disabled = false,
  activeOpacity = 0.8,
}) => {
  const { colors, isDark } = useTheme();
  const styles = createStyles({ colors, isDark });

  return (
    <TouchableOpacity
      accessibilityLabel={accessibilityLabel}
      accessibilityRole="button"
      style={[styles.backButton, style]}
      onPress={onPress}
      activeOpacity={activeOpacity}
      disabled={disabled}
    >
      <Text style={[styles.backIcon, iconStyle]}>←</Text>
    </TouchableOpacity>
  );
};

export default BackButton;