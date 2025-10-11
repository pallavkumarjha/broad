import React, { useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { responsive, spacing, typography } from '../../styles/responsive';

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onGetStarted }) => {
  const { colors } = useTheme();

  const styles = useMemo(
    () =>
      StyleSheet.create({
        safeArea: {
          flex: 1,
          backgroundColor: colors.background,
        },
        gradientGlow: {
          ...StyleSheet.absoluteFillObject,
        },
        container: {
          flex: 1,
          paddingHorizontal: spacing.lg,
          paddingTop: responsive.spacing(96),
          paddingBottom: spacing.xxl,
          justifyContent: 'space-between',
        },
        brandRow: {
          marginBottom: spacing.lg,
        },
        brandMark: {
          flexDirection: 'row',
          alignItems: 'center',
          gap: spacing.sm,
        },
        brandGlyph: {
          fontSize: responsive.fontSize(32),
          fontWeight: '800',
          letterSpacing: 2,
          color: colors.text,
        },
        accentDot: {
          width: 10,
          height: 10,
          borderRadius: 5,
          backgroundColor: colors.accent,
        },
        brandTagline: {
          marginTop: spacing.sm,
          fontSize: typography.body,
          letterSpacing: 2,
          color: colors.textSecondary,
        },
        heroSection: {
          flex: 1,
          justifyContent: 'center',
          gap: spacing.lg,
        },
        eyebrow: {
          fontSize: typography.caption,
          fontWeight: '600',
          letterSpacing: 3,
          color: colors.accent,
          marginBottom: spacing.sm,
        },
        heroTitle: {
          fontSize: responsive.fontSize(44),
          fontWeight: '800',
          lineHeight: responsive.fontSize(48),
          color: colors.text,
          marginBottom: spacing.md,
        },
        heroSubtitle: {
          fontSize: typography.h4,
          lineHeight: responsive.fontSize(26),
          color: colors.textSecondary,
        },
        accentDivider: {
          width: responsive.wp(16),
          height: 2,
          backgroundColor: colors.accent,
          marginTop: spacing.sm,
        },
        ctaSection: {
          marginTop: spacing.xl,
        },
        primaryButton: {
          borderRadius: 18,
          paddingVertical: spacing.md,
          alignItems: 'center',
          backgroundColor: colors.accent,
          shadowColor: colors.accent,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.25,
          shadowRadius: 16,
          elevation: 6,
        },
        primaryLabel: {
          fontSize: typography.h5,
          fontWeight: '700',
          color: colors.text,
          letterSpacing: 1,
        },
        secondaryHint: {
          marginTop: spacing.lg,
          alignItems: 'center',
        },
        secondaryText: {
          fontSize: typography.caption,
          color: colors.textSecondary,
          textAlign: 'center',
        },
        legalText: {
          marginTop: spacing.sm,
          fontSize: typography.caption,
          color: colors.textTertiary,
          textAlign: 'center',
        },
        webWrapper: {
          flex: 1,
          paddingVertical: spacing.xxl,
          alignItems: 'center',
          justifyContent: 'center',
        },
        webCard: {
          width: '100%',
          maxWidth: 920,
          borderRadius: spacing.xl,
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.surface,
          shadowColor: colors.accent,
          shadowOpacity: 0.08,
          shadowRadius: 32,
          shadowOffset: { width: 0, height: 24 },
          elevation: 12,
        },
      }),
    [colors]
  );

  const content = (
    <View
      style={[styles.container, Platform.OS === 'web' ? styles.webCard : null]}
    >
      <View style={styles.brandRow}>
        <View style={styles.brandMark}>
          <Text style={styles.brandGlyph}>BROAD</Text>
          <View style={styles.accentDot} />
        </View>
        <Text style={styles.brandTagline}>Modern Motorcycle Collective</Text>
      </View>

      <View style={styles.heroSection}>
        <Text style={styles.eyebrow}>PREMIUM RIDING NETWORK</Text>
        <Text style={styles.heroTitle}>Ride. Share. Connect.</Text>
        <Text style={styles.heroSubtitle}>
          Discover curated routes, meet local crews, and celebrate the culture that moves us.
        </Text>
        <View style={styles.accentDivider} />
      </View>

      <View style={styles.ctaSection}>
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.primaryButton}
          onPress={onGetStarted}
        >
          <Text style={styles.primaryLabel}>Enter The Garage</Text>
        </TouchableOpacity>

        <View style={styles.secondaryHint}>
          <Text style={styles.secondaryText}>
            Already part of the crew? Log in to continue.
          </Text>
          <Text style={styles.legalText}>
            By continuing you agree to our Terms of Use and Privacy Policy.
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={[colors.surfaceVariant, 'transparent', colors.background]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradientGlow}
      />
      {Platform.OS === 'web' ? (
        <View style={styles.webWrapper}>{content}</View>
      ) : (
        content
      )}
    </SafeAreaView>
  );
};

export default WelcomeScreen;
