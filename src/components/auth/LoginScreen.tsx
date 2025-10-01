import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import type { CountryOption } from '../../constants/countryCodes';
import { usePhoneInput } from '../../hooks/usePhoneInput';
import { CountryPickerModal } from './CountryPickerModal';
import { createStyles } from './LoginScreen.styles';

interface LoginScreenProps {
  onBack?: () => void;
  initialCountry?: CountryOption;
  initialDigits?: string;
  onSendCode: (state: PhoneState) => Promise<void> | void;
  onPhoneStateChange?: (state: PhoneState) => void;
}

interface PhoneState {
  country: CountryOption;
  digits: string;
  formatted: string;
  dialedNumber: string;
}

const LoginScreen: React.FC<LoginScreenProps> = ({
  onBack,
  initialCountry,
  initialDigits,
  onSendCode,
  onPhoneStateChange,
}) => {
  const theme = useTheme();
  const { colors, isDark } = theme;
  const {
    country,
    digits,
    formatted,
    canSubmit,
    placeholder,
    dialedNumber,
    onChange,
    onSelectCountry,
  } = usePhoneInput({ country: initialCountry, digits: initialDigits });
  const [isLoading, setIsLoading] = useState(false);
  const [isPickerVisible, setIsPickerVisible] = useState(false);

  const primaryActionTextColor = isDark ? colors.text : colors.surface;

  const styles = useMemo(
    () =>
      createStyles({
        colors,
        isDark,
        canSubmit,
        primaryActionTextColor,
      }),
    [colors, isDark, canSubmit, primaryActionTextColor]
  );

  useEffect(() => {
    if (!onPhoneStateChange) {
      return;
    }

    onPhoneStateChange({ country, digits, formatted, dialedNumber });
  }, [country, digits, formatted, dialedNumber, onPhoneStateChange]);

  const handleLogin = async () => {
    if (!canSubmit || isLoading) {
      return;
    }

    setIsLoading(true);

    const payload = { country, digits, formatted, dialedNumber };

    try {
      await Promise.resolve(onSendCode(payload));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectCountry = (option: CountryOption) => {
    onSelectCountry(option);
    setIsPickerVisible(false);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={[colors.surfaceVariant, 'transparent', colors.background]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
        pointerEvents="none"
      />

      <KeyboardAvoidingView
        style={styles.keyboard}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <View style={styles.content}>
            <View style={styles.topSection}>
              <View style={styles.navRow}>
                {onBack ? (
                  <TouchableOpacity
                    accessibilityLabel="Go back"
                    style={styles.backButton}
                    onPress={onBack}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.backIcon}>←</Text>
                  </TouchableOpacity>
                ) : (
                  <View style={styles.backButtonPlaceholder} />
                )}
              </View>

              <View style={styles.brandRow}>
                <View style={styles.brandMark}>
                  <Text style={styles.brandGlyph}>BROAD</Text>
                  <View style={styles.accentDot} />
                </View>
                <Text style={styles.brandTagline}>Modern Motorcycle Collective</Text>
              </View>

              <View style={styles.heroSection}>
                <Text style={styles.eyebrow}>ACCESS BROAD</Text>
                <Text style={styles.heroTitle}>Your ride starts here.</Text>
                <Text style={styles.heroSubtitle}>
                  Enter your number to join the crew or pick up exactly where you left off.
                </Text>
              </View>
            </View>

            <View style={styles.formSection}>
              <Text style={styles.formLabel}>MOBILE NUMBER</Text>

              <View style={styles.inputShell}>
                <TouchableOpacity
                  style={styles.countryTrigger}
                  activeOpacity={0.8}
                  onPress={() => setIsPickerVisible(true)}
                >
                  <Text style={styles.flagText}>{country.flag}</Text>
                  <Text style={styles.countryCode}>{country.dialCode}</Text>
                  <Text style={styles.triggerChevron}>▾</Text>
                </TouchableOpacity>
                <View style={styles.divider} />
                <TextInput
                  value={formatted}
                  onChangeText={onChange}
                  keyboardType="phone-pad"
                  returnKeyType="done"
                  style={styles.phoneInput}
                  placeholder={placeholder}
                  placeholderTextColor={colors.textTertiary}
                  maxLength={placeholder.length}
                  selectionColor={colors.accent}
                />
              </View>
              <Text style={styles.helperText}>
                We’ll text a one-time code to sign in or create your account.
              </Text>

              <TouchableOpacity
                style={styles.submitButton}
                activeOpacity={canSubmit ? 0.85 : 1}
                onPress={handleLogin}
                disabled={!canSubmit || isLoading}
              >
                {isLoading ? (
                  <ActivityIndicator color={primaryActionTextColor} />
                ) : (
                  <Text style={styles.submitLabel}>Send code</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>This number connects or creates your Broad profile.</Text>
            <Text style={styles.secondaryLink}>
              Continuing confirms acceptance of our Terms and Privacy Policy.
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>

      <CountryPickerModal
        visible={isPickerVisible}
        selected={country}
        onSelect={handleSelectCountry}
        onDismiss={() => setIsPickerVisible(false)}
      />
    </SafeAreaView>
  );
};

export default LoginScreen;
