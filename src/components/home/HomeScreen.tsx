import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Image,
  Platform,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { createStyles } from './HomeScreen.styles';
import HomeBottomNav, { HomeBottomNavItem } from './HomeBottomNav';
import CreateTripScreen from '../rides/CreateTripScreen';
import RidesScreen from '../rides/RidesScreen';
import RideDetailsSheet from '../rides/RideDetailsSheet';
import GarageScreen from '../garage/GarageScreen';
import ProfileScreen from '../profile/ProfileScreen';
import OverviewScreen from '../overview/OverviewScreen';
import type { RideDetails } from '../rides/types';

const RIDE_STATUS_LABELS: Record<RideDetails['status'], string> = {
  confirmed: 'Confirmed',
  waitlisted: 'Waitlist Active',
  draft: 'Draft',
  published: 'Published',
};

const NAV_ITEMS: HomeBottomNavItem[] = [
  {
    key: 'overview',
    label: 'Overview',
    icon: 'overview',
    accessibilityLabel: 'Overview',
  },
  {
    key: 'rides',
    label: 'Rides',
    icon: 'rides',
    accessibilityLabel: 'Curated rides',
  },
  {
    key: 'crew',
    label: 'Crew',
    icon: 'crew',
    accessibilityLabel: 'Crew updates',
  },
  {
    key: 'garage',
    label: 'Garage',
    icon: 'garage',
    accessibilityLabel: 'Garage sync',
  },
  {
    key: 'profile',
    label: 'Profile',
    icon: 'profile',
    accessibilityLabel: 'Your profile',
  },
];

type HomeScreenProps = {
  onLogout: () => void;
};

const HomeScreen: React.FC<HomeScreenProps> = ({ onLogout }) => {
  const theme = useTheme();
  const { colors } = theme;

  const styles = useMemo(() => createStyles({ colors }), [colors]);
  const isWeb = Platform.OS === 'web';
  const [activeTab, setActiveTab] = useState<string>(NAV_ITEMS[0].key);
  const [activeRide, setActiveRide] = useState<RideDetails | null>(null);
  const [isRideSheetVisible, setRideSheetVisible] = useState(false);

  const handleTabPress = useCallback((tabKey: string) => {
    setActiveTab(tabKey);
  }, []);

  const openRideDetails = useCallback((ride: RideDetails) => {
    setActiveRide(ride);
    setRideSheetVisible(true);
  }, []);

  const closeRideDetails = useCallback(() => {
    setRideSheetVisible(false);
  }, []);

  useEffect(() => {
    if (isRideSheetVisible) {
      return;
    }

    const timeout = setTimeout(() => {
      setActiveRide(null);
    }, 280);

    return () => clearTimeout(timeout);
  }, [isRideSheetVisible]);

  const renderComingSoon = (
    badge: string,
    headline: string,
    description: string
  ): React.ReactNode => (
    <View style={styles.comingSoonCard}>
      <Text style={styles.comingSoonBadge}>{badge}</Text>
      <Text style={styles.comingSoonTitle}>{headline}</Text>
      <Text style={styles.comingSoonCopy}>{description}</Text>
    </View>
  );

  let content: React.ReactNode;

  switch (activeTab) {
    case 'rides':
      content = <CreateTripScreen />;
      break;
    case 'crew':
      content = <RidesScreen onRidePress={openRideDetails} />;
      break;
    case 'garage':
      content = <GarageScreen />;
      break;
    case 'profile':
      content = <ProfileScreen onLogout={onLogout} />;
      break;
    case 'overview':
    default:
      content = <OverviewScreen onRidePress={openRideDetails} />;
      break;
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, isWeb ? styles.webSafeArea : null]}
    >
      <LinearGradient
        colors={[colors.surfaceVariant, 'transparent', colors.background]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
        pointerEvents="none"
      />

      <View style={[styles.container, isWeb ? styles.webContainer : null]}>
        <View style={styles.content}>{content}</View>
        <HomeBottomNav items={NAV_ITEMS} activeKey={activeTab} onTabPress={handleTabPress} />
      </View>
      <RideDetailsSheet
        ride={activeRide}
        visible={isRideSheetVisible}
        onClose={closeRideDetails}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
