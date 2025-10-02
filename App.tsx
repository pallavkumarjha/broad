import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { Animated } from 'react-native';
import LoginScreen from './src/components/auth/LoginScreen';
import WelcomeScreen from './src/components/auth/WelcomeScreen';
import OtpScreen from './src/components/auth/OtpScreen';
import HomeScreen from './src/components/home/HomeScreen';
import { useTheme } from './src/hooks/useTheme';
import { useAppStore } from './src/store';
import {
  DEFAULT_COUNTRY,
  type CountryOption,
} from './src/constants/countryCodes';
import { userProfile } from './src/data/profile';

type AuthStep = 'welcome' | 'login' | 'otp';

type PhoneState = {
  country: CountryOption;
  digits: string;
  formatted: string;
  dialedNumber: string;
};

export default function App() {
  const theme = useTheme();
  const { user, setUser, setLoading, clearUser } = useAppStore();
  const [authStep, setAuthStep] = useState<AuthStep>('welcome');
  const [phoneState, setPhoneState] = useState<PhoneState>({
    country: DEFAULT_COUNTRY,
    digits: '',
    formatted: '',
    dialedNumber: DEFAULT_COUNTRY.dialCode,
  });
  const [fadeAnim] = useState(new Animated.Value(1));
  const [isVerifying, setIsVerifying] = useState(false);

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
    return transitionTo('otp');
  };

  const handleEditPhone = () => {
    void transitionTo('login');
  };

  const handleVerifyCode = async (code: string) => {
    if (isVerifying) {
      return;
    }

    setIsVerifying(true);
    setLoading(true);

    await new Promise((resolve) => setTimeout(resolve, 1200));

    setUser({
      id: userProfile.id,
      name: userProfile.fullName,
      phone: userProfile.phone,
      email: userProfile.email,
      avatar: userProfile.avatarUrl ?? null,
    });

    setLoading(false);
    setIsVerifying(false);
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
