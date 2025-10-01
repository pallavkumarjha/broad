import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { sanitizeDigits } from '../../utils/phone';
import { createStyles } from './OtpScreen.styles';

const CODE_LENGTH = 6;

type OtpScreenProps = {
  phoneNumber: string;
  onEditPhone: () => void;
  onSubmitCode: (code: string) => Promise<void> | void;
  onResendCode?: () => Promise<void> | void;
  isSubmitting?: boolean;
};

const OtpScreen: React.FC<OtpScreenProps> = ({
  phoneNumber,
  onEditPhone,
  onSubmitCode,
  onResendCode,
  isSubmitting = false,
}) => {
  const theme = useTheme();
  const { colors, isDark } = theme;
  const [code, setCode] = useState('');
  const inputRef = useRef<TextInput | null>(null);

  const primaryActionTextColor = isDark ? colors.text : colors.surface;
  const isComplete = code.length === CODE_LENGTH;

  const styles = useMemo(
    () =>
      createStyles({
        colors,
        isDark,
        isComplete,
        primaryActionTextColor,
      }),
    [colors, isDark, isComplete, primaryActionTextColor]
  );

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleChange = (value: string) => {
    setCode(sanitizeDigits(value, CODE_LENGTH));
  };

  const handleSubmit = () => {
    if (!isComplete || isSubmitting) {
      return;
    }

    void onSubmitCode(code);
  };

  const handleFocusInput = () => {
    inputRef.current?.focus();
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
              <TouchableOpacity
                accessibilityLabel="Edit phone number"
                style={styles.editButton}
                onPress={onEditPhone}
                activeOpacity={0.85}
              >
                <Text style={styles.editIcon}>←</Text>
              </TouchableOpacity>

              <View style={styles.heroSection}>
                <Text style={styles.eyebrow}>VERIFICATION</Text>
                <Text style={styles.heroTitle}>Check your phone.</Text>
                <Text style={styles.heroSubtitle}>
                  Enter the code we just sent to complete your sign in.
                </Text>
                <Text style={styles.phoneHighlight}>{phoneNumber}</Text>
              </View>
            </View>

            <View style={styles.otpSection}>
              <Pressable style={styles.otpInputShell} onPress={handleFocusInput}>
                <TextInput
                  ref={inputRef}
                  value={code}
                  onChangeText={handleChange}
                  keyboardType="number-pad"
                  textContentType="oneTimeCode"
                  maxLength={CODE_LENGTH}
                  style={styles.otpHiddenInput}
                  selectionColor={colors.accent}
                  importantForAutofill="yes"
                  autoComplete="sms-otp"
                  accessible={false}
                />

                <View style={styles.otpBoxes}>
                  {Array.from({ length: CODE_LENGTH }).map((_, index) => {
                    const digit = code[index] ?? '';
                    const isActive = index === code.length;

                    return (
                      <View
                        key={`otp-${index}`}
                        style={[styles.otpBox, isActive && styles.otpBoxActive]}
                      >
                        <Text style={styles.otpDigit}>{digit}</Text>
                      </View>
                    );
                  })}
                </View>

                <View style={styles.helperRow}>
                  <Text style={styles.helperText}>Didn’t see the code?</Text>
                  <TouchableOpacity
                    accessibilityLabel="Resend verification code"
                    style={styles.resendButton}
                    onPress={onResendCode}
                    disabled={!onResendCode || isSubmitting}
                    activeOpacity={onResendCode ? 0.85 : 1}
                  >
                    <Text style={styles.resendLabel}>Resend</Text>
                  </TouchableOpacity>
                </View>
              </Pressable>

              <TouchableOpacity
                style={styles.submitButton}
                activeOpacity={isComplete ? 0.85 : 1}
                onPress={handleSubmit}
                disabled={!isComplete || isSubmitting}
              >
                {isSubmitting ? (
                  <ActivityIndicator color={primaryActionTextColor} />
                ) : (
                  <Text style={styles.submitLabel}>Confirm code</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Need a hand? Email support@ridebroad.com and we’ll get you rolling.
            </Text>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default OtpScreen;
