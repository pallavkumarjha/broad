import React, { useCallback, useMemo } from 'react';
import {
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { createStyles } from '../home/HomeScreen.styles';
import type { RideDetails } from '../rides/types';
import { useProfile, useRideCollections } from '../../store';

const RIDE_STATUS_LABELS: Record<RideDetails['status'], string> = {
  confirmed: 'Confirmed',
  waitlisted: 'Waitlist Active',
  draft: 'Draft',
  published: 'Published',
};

type OverviewScreenProps = {
  onRidePress: (ride: RideDetails) => void;
};

const OverviewScreen: React.FC<OverviewScreenProps> = ({ onRidePress }) => {
  const theme = useTheme();
  const { colors } = theme;

  const styles = useMemo(() => createStyles({ colors }), [colors]);
  const isWeb = Platform.OS === 'web';
  
  const profile = useProfile();
  const rideCollections = useRideCollections();
  const upcomingRides = rideCollections.upcoming;
  const nearbyRides = rideCollections.nearby;
  const createdRides = rideCollections.created;
  const featuredRide = rideCollections.featuredUpcoming;

  const displayName = profile.fullName;
  const shortName = profile.preferredName || displayName.split(' ')[0];

  const openRideDetails = useCallback((ride: RideDetails) => {
    onRidePress(ride);
  }, [onRidePress]);

  return (
    <ScrollView
      style={styles.fill}
      contentContainerStyle={[
        styles.scrollContent,
        isWeb ? styles.webScrollContent : null,
      ]}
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
};

export default OverviewScreen;