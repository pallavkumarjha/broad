import React from 'react';
import {
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import { CountryOption, COUNTRY_OPTIONS } from '../../constants/countryCodes';
import { responsive, spacing, typography } from '../../styles/responsive';
import { useTheme } from '../../hooks/useTheme';

interface CountryPickerModalProps {
  visible: boolean;
  selected: CountryOption;
  onSelect: (option: CountryOption) => void;
  onDismiss: () => void;
}

export const CountryPickerModal: React.FC<CountryPickerModalProps> = ({
  visible,
  selected,
  onSelect,
  onDismiss,
}) => {
  const { colors } = useTheme();
  const styles = React.useMemo(
    () =>
      StyleSheet.create({
        overlay: {
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.4)',
          justifyContent: 'flex-end',
        },
        card: {
          backgroundColor: colors.surface,
          paddingHorizontal: spacing.lg,
          paddingVertical: spacing.xl,
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          gap: spacing.md,
        },
        title: {
          fontSize: typography.h4,
          fontWeight: '600',
          color: colors.text,
        },
        list: {
          maxHeight: responsive.hp(50),
        },
        listContent: {
          paddingBottom: spacing.md,
        },
        option: {
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingVertical: spacing.sm,
        },
        optionInfo: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.sm,
        },
        flag: {
          fontSize: responsive.fontSize(20),
        },
        label: {
          fontSize: typography.body,
          color: colors.text,
        },
        dialCode: {
          fontSize: typography.body,
          color: colors.textSecondary,
        },
        selectedIcon: {
          fontSize: responsive.fontSize(14),
          color: colors.accent,
        },
      }),
    [colors]
  );

  return (
    <Modal animationType="fade" transparent visible={visible}>
      <View style={styles.overlay}>
        <TouchableWithoutFeedback onPress={onDismiss}>
          <View style={{ flex: 1 }} />
        </TouchableWithoutFeedback>

        <View style={styles.card}>
          <Text style={styles.title}>Select country</Text>
          <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
            {COUNTRY_OPTIONS.map((option) => (
              <TouchableOpacity
                key={option.key}
                style={styles.option}
                onPress={() => onSelect(option)}
              >
                <View style={styles.optionInfo}>
                  <Text style={styles.flag}>{option.flag}</Text>
                  <Text style={styles.label}>{option.label}</Text>
                </View>

                <View style={styles.optionInfo}>
                  <Text style={styles.dialCode}>{option.dialCode}</Text>
                  {option.key === selected.key && <Text style={styles.selectedIcon}>●</Text>}
                </View>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};
