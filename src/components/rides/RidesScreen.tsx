import React, { useCallback, useMemo, useState } from 'react';
import { FlatList, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../../hooks/useTheme';
import { useProfile, useRideCollections, useMyRides } from '../../store';
import type { RideDetails, RideStatus } from './types';
import { createStyles } from './RidesScreen.styles';

type TabKey = 'upcoming' | 'nearby' | 'created';

type TabConfig = {
  key: TabKey;
  label: string;
  description: string;
};

type RidesScreenProps = {
  onRidePress?: (ride: RideDetails) => void;
};

const TAB_CONFIGS: TabConfig[] = [
  { key: 'upcoming', label: 'Upcoming', description: 'Your confirmed crew rollouts' },
  { key: 'nearby', label: 'Nearby', description: 'Open rides within reach' },
  { key: 'created', label: 'By me', description: 'Drafts and published plans you own' },
];

const STATUS_STYLE_KEY: Record<RideStatus, keyof ReturnType<typeof createStyles>> = {
  confirmed: 'statusConfirmed',
  waitlisted: 'statusWaitlisted',
  draft: 'statusDraft',
  published: 'statusPublished',
};

const getScheduleLabel = (ride: RideDetails) => {
  if (ride.date && ride.time) {
    return `${ride.date} • ${ride.time}`;
  }
  if (ride.start) {
    return ride.start;
  }
  if (ride.date) {
    return ride.date;
  }
  return 'Schedule TBC';
};

const getCapacityLabel = (ride: RideDetails) => {
  const { totalSlots, reservedSlots, waitlistCount } = ride.capacity;
  const base = `${reservedSlots}/${totalSlots} locked`; // uses tone from product copy
  if (waitlistCount && waitlistCount > 0) {
    return `${base} • ${waitlistCount} waitlist`;
  }
  return base;
};

const RidesScreen: React.FC<RidesScreenProps> = ({ onRidePress }) => {
  const theme = useTheme();
  const { colors } = theme;
  const styles = useMemo(() => createStyles({ colors }), [colors]);

  const rideCollections = useRideCollections();
  const profile = useProfile();
  const myRides = useMyRides();

  const createdByUser = useMemo(() => {
    if (myRides.items.length > 0) {
      return myRides.items;
    }

    return rideCollections.created.filter((ride) => ride.owner?.id === profile.id);
  }, [myRides.items, rideCollections.created, profile.id]);

  const tabData = useMemo(
    () => ({
      upcoming: rideCollections.upcoming,
      nearby: rideCollections.nearby,
      created: createdByUser,
    }),
    [rideCollections.upcoming, rideCollections.nearby, createdByUser]
  );

  const counts = useMemo(
    () =>
      TAB_CONFIGS.reduce<Partial<Record<TabKey, number>>>((acc, tab) => {
        acc[tab.key] = tabData[tab.key].length;
        return acc;
      }, {}),
    [tabData]
  );

  const [activeTab, setActiveTab] = useState<TabKey>('upcoming');

  const handleTabPress = useCallback((tab: TabKey) => {
    setActiveTab(tab);
  }, []);

  const handleRidePress = useCallback(
    (ride: RideDetails) => {
      onRidePress?.(ride);
    },
    [onRidePress]
  );

  const activeRides = tabData[activeTab];

  const renderRideItem = useCallback(
    ({ item }: { item: RideDetails }) => {
      const schedule = getScheduleLabel(item);
      const capacityLabel = getCapacityLabel(item);
      const statusStyleKey = STATUS_STYLE_KEY[item.status] ?? 'statusConfirmed';
      const statusStyle = styles[statusStyleKey];

      const infoMeta = [
        { label: 'Route', value: item.route },
        item.intensity
          ? { label: 'Pace', value: item.intensity }
          : item.vibe
          ? { label: 'Vibe', value: item.vibe }
          : null,
        { label: 'Distance', value: item.distance },
        { label: 'Slots', value: capacityLabel },
      ].filter((meta): meta is { label: string; value: string } => Boolean(meta));

      const ownerName = item.owner?.name ?? 'Host pending';
      const ownerHandle = item.owner?.handle ?? '';

      return (
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => handleRidePress(item)}
          style={styles.rideCard}
          accessibilityRole="button"
          accessibilityLabel={`View ride ${item.name}`}
        >
          <View style={styles.rideCardHeader}>
            <Text style={styles.rideSchedule}>{schedule}</Text>
            <Text style={[styles.rideStatusBadge, statusStyle]}>{item.status}</Text>
          </View>
          <Text style={styles.rideTitle}>{item.name}</Text>
          <Text style={styles.rideSummary}>{item.summary}</Text>
          <View style={styles.rideMetaList}>
            {infoMeta.map((meta) => (
              <View key={`${item.id}-${meta.label}`} style={styles.rideMetaItem}>
                <Text style={styles.rideMetaLabel}>{meta.label}</Text>
                <Text style={styles.rideMetaValue}>{meta.value}</Text>
              </View>
            ))}
          </View>
          <View style={styles.ownerRow}>
            <Text style={styles.ownerText}>Host • {ownerName}</Text>
            {ownerHandle ? <Text style={styles.ownerText}>{ownerHandle}</Text> : null}
          </View>
        </TouchableOpacity>
      );
    },
    [handleRidePress, styles]
  );

  const keyExtractor = useCallback((ride: RideDetails) => ride.id, []);

  const renderEmpty = useCallback(
    () => (
      <View style={styles.emptyState}>
        <Text style={styles.emptyTitle}>No rides yet</Text>
        <Text style={styles.emptyCopy}>
          We’ll surface fresh drops as soon as they arrive. Check back shortly or spin up
          a new route.
        </Text>
      </View>
    ),
    [styles]
  );

  return (
    <View style={styles.screen}>
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Rides</Text>
      </View>
      <View style={styles.tabsContainer}>
        {TAB_CONFIGS.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[styles.tabButton, isActive && styles.tabButtonActive]}
              onPress={() => handleTabPress(tab.key)}
              accessibilityRole="tab"
              accessibilityState={{ selected: isActive }}
              accessibilityLabel={`${tab.label} rides`}
            >
              <Text style={[styles.tabLabel, isActive && styles.tabLabelActive]}>
                {tab.label}{' '}
                <Text style={[styles.tabCount, isActive && styles.tabCountActive]}>
                  ({counts[tab.key] ?? 0})
                </Text>
              </Text>
              {isActive ? <View style={styles.tabIndicator} /> : null}
            </TouchableOpacity>
          );
        })}
      </View>
      <FlatList
        data={activeRides}
        keyExtractor={keyExtractor}
        renderItem={renderRideItem}
        style={styles.list}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
        initialNumToRender={3}
        maxToRenderPerBatch={6}
        windowSize={5}
        removeClippedSubviews
      />
    </View>
  );
};

export default RidesScreen;
