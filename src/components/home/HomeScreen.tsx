import React, { useCallback, useMemo, useState } from 'react';
import {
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

const UPCOMING_RIDES = [
  {
    id: 'upcoming-01',
    name: 'Sunrise Sprint',
    date: 'Sat • Jun 22',
    time: '05:30 AM',
    route: 'Hudson Parkway → Bear Mountain',
    distance: '76 km loop',
    intensity: 'Group Pace',
    spots: '5 spots left',
  },
  {
    id: 'upcoming-02',
    name: 'Midnight Apex',
    date: 'Thu • Jun 27',
    time: '11:45 PM',
    route: 'Chelsea Piers → Harriman Backroads',
    distance: '54 km twisties',
    intensity: 'Fast Roll',
    spots: '3 spots left',
  },
];

const NEARBY_RIDES = [
  {
    id: 'nearby-01',
    name: 'SoHo Espresso Run',
    distance: '4 km',
    route: 'Broome St → DUMBO Bridge',
    vibe: 'Easy Cruise',
    start: 'Tonight • 7:15 PM',
  },
  {
    id: 'nearby-02',
    name: 'Brooklyn Waterfront',
    distance: '7 km',
    route: 'Greenpoint → Navy Yard',
    vibe: 'Scenic Pace',
    start: 'Sun • 3:00 PM',
  },
  {
    id: 'nearby-03',
    name: 'Battery Park Dash',
    distance: '9 km',
    route: 'FiDi → Holland Tunnel Loop',
    vibe: 'Urban Sprint',
    start: 'Tue • 8:40 PM',
  },
];

type HomeScreenProps = {
  name?: string | null;
  phone?: string | null;
  onLogout: () => void;
};

const HomeScreen: React.FC<HomeScreenProps> = ({ name, phone, onLogout }) => {
  const theme = useTheme();
  const { colors } = theme;

  const styles = useMemo(() => createStyles({ colors }), [colors]);
  const [activeTab, setActiveTab] = useState<string>(NAV_ITEMS[0].key);

  const handleTabPress = useCallback((tabKey: string) => {
    setActiveTab(tabKey);
  }, []);

  const displayName = name?.trim().length ? name : phone ?? 'Rider';
  const shortName = displayName.split(' ')[0];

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
      content = renderComingSoon(
        'CREW CONNECT',
        'Club comms are warming up.',
        'Group threads, shout-outs, and pulse checks roll out with the next build.'
      );
      break;
    case 'garage':
      content = renderComingSoon(
        'GARAGE SYNC',
        'Keep every build dialed.',
        'Service logs, mod trackers, and smart reminders are lining up behind the curtain.'
      );
      break;
    case 'profile':
      content = (
        <ScrollView
          style={styles.fill}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.profileCard}>
            <Text style={styles.profileBadge}>PROFILE</Text>
            <Text style={styles.profileName}>{displayName}</Text>
            <View style={styles.profileRow}>
              <Text style={styles.profileLabel}>Phone</Text>
              <Text style={styles.profileValue}>{phone}</Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.85}
              style={styles.logoutButton}
              onPress={onLogout}
            >
              <Text style={styles.logoutLabel}>Log out</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      );
      break;
    case 'overview':
    default:
      content = (
        <ScrollView
          style={styles.fill}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.overviewHeader}>
            <View style={styles.headerRow}>
              <View style={styles.headerText}>
                <Text style={styles.greeting}>Welcome, {shortName}.</Text>
                <Text style={styles.subGreeting}>
                  Rides lighting up your radar today.
                </Text>
              </View>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Notifications"
                activeOpacity={0.8}
                style={styles.notificationButton}
              >
                <View style={styles.notificationBell}>
                  <View style={styles.notificationBellTop} />
                  <View style={styles.notificationBellBody} />
                  <View style={styles.notificationBellRim} />
                  <View style={styles.notificationBellClapper} />
                </View>
              </TouchableOpacity>
            </View>
            <Text style={styles.statusDescription}>
              Stay tuned—fresh ride drops, alerts, and crew tools hit this feed first.
            </Text>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Upcoming rides</Text>
            <View style={styles.cardStack}>
              {UPCOMING_RIDES.map((ride) => (
                <View key={ride.id} style={styles.rideCard}>
                  <View style={styles.rideHeader}>
                    <Text style={styles.rideName}>{ride.name}</Text>
                    <Text style={styles.rideDate}>{ride.date}</Text>
                  </View>
                  <Text style={styles.rideTime}>{ride.time}</Text>
                  <Text style={styles.rideRoute}>{ride.route}</Text>
                  <View style={styles.rideMetaRow}>
                    <View style={styles.metaPill}>
                      <Text style={styles.metaText}>{ride.distance}</Text>
                    </View>
                    <View style={styles.metaPill}>
                      <Text style={styles.metaText}>{ride.intensity}</Text>
                    </View>
                    <View style={[styles.metaPill, styles.metaAccent]}>
                      <Text style={[styles.metaText, styles.metaAccentText]}>
                        {ride.spots}
                      </Text>
                    </View>
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Rides near you</Text>
            <View style={styles.nearbyGrid}>
              {NEARBY_RIDES.map((ride) => (
                <View key={ride.id} style={styles.nearbyCard}>
                  <View style={styles.nearbyHeader}>
                    <Text style={styles.nearbyName}>{ride.name}</Text>
                    <Text style={styles.nearbyDistance}>{ride.distance}</Text>
                  </View>
                  <Text style={styles.nearbyRoute}>{ride.route}</Text>
                  <View style={styles.nearbyMetaRow}>
                    <Text style={styles.nearbyMeta}>{ride.vibe}</Text>
                    <Text style={styles.nearbyMeta}>{ride.start}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      );
      break;
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <LinearGradient
        colors={[colors.surfaceVariant, 'transparent', colors.background]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
        pointerEvents="none"
      />

      <View style={styles.container}>
        <View style={styles.content}>{content}</View>
        <HomeBottomNav items={NAV_ITEMS} activeKey={activeTab} onTabPress={handleTabPress} />
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
