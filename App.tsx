import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Animated } from 'react-native';
import LoginScreen from './src/components/auth/LoginScreen';
import WelcomeScreen from './src/components/auth/WelcomeScreen';
import OtpScreen from './src/components/auth/OtpScreen';
import HomeScreen from './src/components/home/HomeScreen';
import { useTheme } from './src/hooks/useTheme';
import { useAppStore, useProfile, type AuthVerificationData } from './src/store';
import {
  DEFAULT_COUNTRY,
  type CountryOption,
} from './src/constants/countryCodes';
import { OTP_VERIFY_ENDPOINT } from './src/constants/auth';

type AuthStep = 'welcome' | 'login' | 'otp';

type PhoneState = {
  country: CountryOption;
  digits: string;
  formatted: string;
  dialedNumber: string;
};

export default function App() {
  const theme = useTheme();
  const { user, setUser, setLoading, clearUser, setAuthSession } = useAppStore();
  const profile = useProfile();
  const [authStep, setAuthStep] = useState<AuthStep>('welcome');
  const [phoneState, setPhoneState] = useState<PhoneState>({
    country: DEFAULT_COUNTRY,
    digits: '',
    formatted: '',
    dialedNumber: DEFAULT_COUNTRY.dialCode,
  });
  const [fadeAnim] = useState(new Animated.Value(1));
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyError, setVerifyError] = useState<string | null>(null);

  const transitionTo = (nextStep: AuthStep) => {
    if (authStep === nextStep) {
      return Promise.resolve();
    }

    return new Promise<void>((resolve) => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }).start(() => {
        setAuthStep(nextStep);
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }).start(() => resolve());
      });
    });
  };

  const handleGetStarted = () => {
    void transitionTo('login');
  };

  const handleBackToWelcome = () => {
    void transitionTo('welcome');
  };

  const handlePhoneStateChange = (state: PhoneState) => {
    setPhoneState((prev) => {
      if (
        prev.country.key === state.country.key &&
        prev.digits === state.digits &&
        prev.formatted === state.formatted &&
        prev.dialedNumber === state.dialedNumber
      ) {
        return prev;
      }

      return state;
    });
  };

  const handleSendCode = (state: PhoneState) => {
    setPhoneState(state);
    setVerifyError(null);
    return transitionTo('otp');
  };

  const handleEditPhone = () => {
    void transitionTo('login');
  };

  const handleVerifyCode = async (code: string) => {
    if (isVerifying) {
      return;
    }

    setVerifyError(null);
    setIsVerifying(true);
    setLoading(true);

    const baseUrl = process.env.EXPO_PUBLIC_API_URL?.replace(/\/$/, '') ?? '';
    const requestUrl = `${baseUrl}${OTP_VERIFY_ENDPOINT}`;
    const phoneValue = phoneState.dialedNumber;

    try {
      if (!baseUrl) {
        throw new Error('API base URL is not configured. Set EXPO_PUBLIC_API_URL.');
      }

      if (!phoneValue) {
        throw new Error('Missing phone number. Please go back and enter it again.');
      }

      const response = await fetch(requestUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phone: phoneValue, token: code }),
      });

      const rawBody = await response.text();

      if (!response.ok) {
        throw new Error(rawBody || 'Invalid or expired code. Please try again.');
      }

      let parsed: VerifyOtpResponse | null = null;
      if (rawBody) {
        try {
          parsed = JSON.parse(rawBody) as VerifyOtpResponse;
        } catch (error) {
          throw new Error('Unexpected response from verification service.');
        }
      }

      if (!parsed?.success || !parsed.data) {
        throw new Error('Verification response missing data.');
      }

      setAuthSession(parsed.data);

      setUser({
        id: profile.id,
        name: profile.fullName,
        phone: phoneValue,
        email: profile.email,
        avatar: profile.avatarUrl ?? null,
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to verify code. Please try again.';
      setVerifyError(message);
    } finally {
      setLoading(false);
      setIsVerifying(false);
    }
  };

  const handleLogout = () => {
    clearUser();
    setLoading(false);
    setIsVerifying(false);
    setAuthStep('login');
    fadeAnim.setValue(1);
  };

  // Show welcome screen first, then login screen if user is not authenticated
  if (!user.isAuthenticated) {
    let authContent: React.ReactNode;

    switch (authStep) {
      case 'login':
        authContent = (
          <LoginScreen
            onBack={handleBackToWelcome}
            initialCountry={phoneState.country}
            initialDigits={phoneState.digits}
            onSendCode={handleSendCode}
            onPhoneStateChange={handlePhoneStateChange}
          />
        );
        break;
      case 'otp':
        authContent = (
          <OtpScreen
            phoneNumber={phoneState.dialedNumber}
            onEditPhone={handleEditPhone}
            onSubmitCode={handleVerifyCode}
            isSubmitting={isVerifying}
            errorMessage={verifyError ?? undefined}
          />
        );
        break;
      case 'welcome':
      default:
        authContent = <WelcomeScreen onGetStarted={handleGetStarted} />;
        break;
    }

    return (
      <>
        <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
          {authContent}
        </Animated.View>
        <StatusBar
          style={theme.isDark ? 'light' : 'dark'}
          backgroundColor={theme.colors.background}
          translucent
          animated
        />
      </>
    );
  }

  // Show home screen when authenticated
  return (
    <>
      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
        <HomeScreen onLogout={handleLogout} />
      </Animated.View>
      <StatusBar
        style={theme.isDark ? 'light' : 'dark'}
        backgroundColor={theme.colors.background}
        translucent
        animated
      />
    </>
  );
}

interface VerifyOtpResponse {
  success: boolean;
  data?: AuthVerificationData;
  error?: string;
  message?: string;
}
