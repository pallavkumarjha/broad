import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
import RidesScreen from '../rides/RidesScreen';
import RideDetailsSheet from '../rides/RideDetailsSheet';
import GarageScreen from '../garage/GarageScreen';
import type { RideDetails } from '../rides/types';
import { useProfile, useRideCollections } from '../../store';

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
  const [activeTab, setActiveTab] = useState<string>(NAV_ITEMS[0].key);
  const [activeRide, setActiveRide] = useState<RideDetails | null>(null);
  const [isRideSheetVisible, setRideSheetVisible] = useState(false);
  const profile = useProfile();
  const rideCollections = useRideCollections();
  const upcomingRides = rideCollections.upcoming;
  const nearbyRides = rideCollections.nearby;
  const createdRides = rideCollections.created;
  const featuredRide = rideCollections.featuredUpcoming;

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

  const displayName = profile.fullName;
  const shortName = profile.preferredName || displayName.split(' ')[0];
  const profileStats = useMemo(
    () => [
      { label: 'Completed', value: profile.stats.completedRides.toString() },
      { label: 'Upcoming', value: profile.stats.upcomingRides.toString() },
      { label: 'Created', value: profile.stats.createdRides.toString() },
    ],
    [profile.stats]
  );

  const membershipMeta = useMemo(
    () => [
      { label: 'Joined', value: new Date(profile.membership.joinedISO).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) },
      { label: 'Chapter', value: profile.membership.chapter },
      { label: 'Roles', value: profile.membership.roles.join(' • ') },
    ],
    [profile.membership]
  );

  const preferenceChips = useMemo(
    () => [
      profile.preferences.pace,
      ...profile.preferences.favoriteTerrain,
    ],
    [profile.preferences]
  );

  const communicationChips = useMemo(
    () => profile.preferences.communicationChannels,
    [profile.preferences.communicationChannels]
  );

  const primaryBike = useMemo(
    () =>
      profile.garage.bikes.find((bike) => bike.id === profile.garage.primaryBikeId),
    [profile.garage]
  );

  const backupBike = useMemo(
    () =>
      profile.garage.bikes.find((bike) => bike.id === profile.garage.backupBikeId),
    [profile.garage]
  );

  const additionalGarageBikes = useMemo(
    () =>
      profile.garage.bikes.filter(
        (bike) =>
          bike.id !== profile.garage.primaryBikeId &&
          bike.id !== profile.garage.backupBikeId
      ),
    [profile.garage]
  );

  const primaryBikeLabel = useMemo(() => {
    if (!primaryBike) {
      return 'Assign primary ride';
    }
    const descriptor = primaryBike.nickname ? primaryBike.nickname : primaryBike.model;
    return `${descriptor} • ${primaryBike.year}`;
  }, [primaryBike]);

  const backupBikeLabel = useMemo(() => {
    if (!backupBike) {
      return 'Add backup build';
    }
    const descriptor = backupBike.nickname ? backupBike.nickname : backupBike.model;
    return `${descriptor} • ${backupBike.year}`;
  }, [backupBike]);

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
      content = (
        <ScrollView
          style={styles.fill}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.profileHeroCard}>
            <Text style={styles.profileBadge}>PROFILE</Text>
            <Text style={styles.profileName}>{displayName}</Text>
            <Text style={styles.profileHandle}>{profile.handle}</Text>
            <Text style={styles.profileLocation}>{profile.homeBase}</Text>

            <Text style={styles.profileBio}>{profile.bio}</Text>

            <View style={styles.profileStatsRow}>
              {profileStats.map((stat) => (
                <View key={stat.label} style={styles.profileStat}>
                  <Text style={styles.profileStatValue}>{stat.value}</Text>
                  <Text style={styles.profileStatLabel}>{stat.label}</Text>
                </View>
              ))}
            </View>

            <View style={styles.profileTags}>
              {profile.focusTags.map((tag) => (
                <View key={tag} style={styles.profileTagChip}>
                  <Text style={styles.profileTagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.profileSectionCard}>
            <Text style={styles.profileSectionTitle}>Membership</Text>
            <View style={styles.profileSectionBody}>
              {membershipMeta.map((item) => (
                <View key={item.label} style={styles.profileSectionRow}>
                  <Text style={styles.profileSectionLabel}>{item.label}</Text>
                  <Text style={styles.profileSectionValue}>{item.value}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.profileSectionCard}>
            <Text style={styles.profileSectionTitle}>Crew contact</Text>
            <View style={styles.profileSectionBody}>
              <View style={styles.profileSectionRow}>
                <Text style={styles.profileSectionLabel}>Phone</Text>
                <Text style={styles.profileSectionValue}>{profile.phone}</Text>
              </View>
              <View style={styles.profileSectionRow}>
                <Text style={styles.profileSectionLabel}>Email</Text>
                <Text style={styles.profileSectionValue}>{profile.email}</Text>
              </View>
              <View style={styles.profileSectionRow}>
                <Text style={styles.profileSectionLabel}>Emergency</Text>
                <Text style={styles.profileSectionValue}>
                  {profile.emergencyContact.name} • {profile.emergencyContact.phone}
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.profileSectionCard}>
            <Text style={styles.profileSectionTitle}>Preferences</Text>
            <View style={styles.profileSectionBody}>
              <View style={styles.profileChipRow}>
                {preferenceChips.map((chip) => (
                  <View key={chip} style={styles.profileChip}>
                    <Text style={styles.profileChipText}>{chip}</Text>
                  </View>
                ))}
              </View>
              <Text style={styles.profileSectionHint}>Preferred comms</Text>
              <View style={styles.profileChipRow}>
                {communicationChips.map((channel) => (
                  <View key={channel} style={styles.profileChipSecondary}>
                    <Text style={styles.profileChipSecondaryText}>{channel}</Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          <View style={styles.profileSectionCard}>
            <Text style={styles.profileSectionTitle}>Garage lineup</Text>
            <View style={styles.profileSectionBody}>
              <View style={styles.profileSectionRow}>
                <Text style={styles.profileSectionLabel}>Primary</Text>
                <Text style={styles.profileSectionValue}>{primaryBikeLabel}</Text>
              </View>
              <View style={styles.profileSectionRow}>
                <Text style={styles.profileSectionLabel}>Backup</Text>
                <Text style={styles.profileSectionValue}>{backupBikeLabel}</Text>
              </View>
              {additionalGarageBikes.length ? (
                <>
                  <Text style={styles.profileSectionHint}>Other builds</Text>
                  <View style={styles.profileChipRow}>
                    {additionalGarageBikes.map((bike) => (
                      <View key={bike.id} style={styles.profileChipSecondary}>
                        <Text style={styles.profileChipSecondaryText}>
                          {bike.nickname ?? bike.model}
                        </Text>
                      </View>
                    ))}
                  </View>
                </>
              ) : null}
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={0.85}
            style={styles.logoutButton}
            onPress={onLogout}
          >
            <Text style={styles.logoutLabel}>Log out</Text>
          </TouchableOpacity>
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
              {upcomingRides.map((ride) => (
                <TouchableOpacity
                  key={ride.id}
                  style={styles.rideCard}
                  activeOpacity={0.88}
                  accessibilityRole="button"
                  accessibilityLabel={`Open ride details for ${ride.name}`}
                  onPress={() => openRideDetails(ride)}
                >
                  {ride.id === featuredRide.id ? (
                    <Text style={styles.rideBadge}>Your next ride</Text>
                  ) : null}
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
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Rides near you</Text>
            <View style={styles.nearbyGrid}>
              {nearbyRides.map((ride) => (
                <TouchableOpacity
                  key={ride.id}
                  style={styles.nearbyCard}
                  activeOpacity={0.88}
                  accessibilityRole="button"
                  accessibilityLabel={`Open ride details for ${ride.name}`}
                  onPress={() => openRideDetails(ride)}
                >
                  <View style={styles.nearbyHeader}>
                    <Text style={styles.nearbyName}>{ride.name}</Text>
                    <Text style={styles.nearbyDistance}>{ride.distance}</Text>
                  </View>
                  <Text style={styles.nearbyRoute}>{ride.route}</Text>
                  <View style={styles.nearbyMetaRow}>
                    <Text style={styles.nearbyMeta}>{ride.vibe}</Text>
                    <Text style={styles.nearbyMeta}>{ride.start}</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Your rides</Text>
              <Text style={styles.sectionCaption}>Blueprints you handcrafted for the crew.</Text>
            </View>
            <View style={styles.createdStack}>
              {createdRides.map((ride) => {
                const statusLabel = RIDE_STATUS_LABELS[ride.status];
                const isDraft = ride.status === 'draft';

                return (
                  <TouchableOpacity
                    key={ride.id}
                    style={styles.userRideCard}
                    activeOpacity={0.88}
                    accessibilityRole="button"
                    accessibilityLabel={`Open ride details for ${ride.name}`}
                    onPress={() => openRideDetails(ride)}
                  >
                    <View style={styles.userRideHeader}>
                      <Text style={styles.userRideTitle}>{ride.name}</Text>
                      <Text
                        style={[
                          styles.userRideStatus,
                          isDraft ? styles.userRideStatusDraft : styles.userRideStatusPublished,
                        ]}
                      >
                        {statusLabel}
                      </Text>
                    </View>

                    <Text style={styles.userRideSummary}>{ride.summary}</Text>

                    <View style={styles.userRideMetaRow}>
                      {ride.date ? <Text style={styles.userRideMeta}>{ride.date}</Text> : null}
                      {ride.time ? <Text style={styles.userRideMeta}>{ride.time}</Text> : null}
                      <Text style={styles.userRideMeta}>{ride.distance}</Text>
                      {ride.spots ? <Text style={styles.userRideMeta}>{ride.spots}</Text> : null}
                    </View>
                  </TouchableOpacity>
                );
              })}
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
      <RideDetailsSheet
        ride={activeRide}
        visible={isRideSheetVisible}
        onClose={closeRideDetails}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;
