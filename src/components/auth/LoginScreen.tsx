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
import BackButton from '../common/BackButton';
import { createStyles } from './LoginScreen.styles';
import { PHONE_VERIFICATION_ENDPOINT } from '../../constants/auth';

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
  const [submitError, setSubmitError] = useState<string | null>(null);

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

    setSubmitError(null);
    setIsLoading(true);

    const payload = { country, digits, formatted, dialedNumber };
    const baseUrl = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '') ?? '';
    const requestUrl = `${baseUrl}${PHONE_VERIFICATION_ENDPOINT}`;

    try {
      if (!baseUrl) {
        throw new Error('API base URL is not configured. Set EXPO_PUBLIC_API_URL.');
      }

      if (!dialedNumber) {
        throw new Error('Enter a valid phone number to continue.');
      }

      const response = await fetch(requestUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone: dialedNumber }),
      });

      if (!response.ok) {
        const errorBody = await response.text();
        throw new Error(
          errorBody || 'Failed to send verification code. Please try again.'
        );
      }

      await Promise.resolve(onSendCode(payload));
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to send verification code. Please try again.';
      setSubmitError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectCountry = (option: CountryOption) => {
    onSelectCountry(option);
    setIsPickerVisible(false);
  };

  const content = (
    <View
      style={[styles.container, Platform.OS === 'web' ? styles.webCard : null]}
    >
      <View style={styles.content}>
        <View style={styles.topSection}>
          <View style={styles.navRow}>
            {onBack ? (
              <BackButton onPress={onBack} />
            ) : (
              <View style={styles.backButtonPlaceholder} />
            )}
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
          {submitError ? (
            <Text style={styles.errorText} accessibilityRole="alert">
              {submitError}
            </Text>
          ) : null}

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
  );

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
        style={[
          styles.keyboard,
          Platform.OS === 'web' ? styles.webKeyboard : null,
        ]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        {Platform.OS === 'web' ? (
          <View style={styles.webWrapper}>{content}</View>
        ) : (
          content
        )}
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
