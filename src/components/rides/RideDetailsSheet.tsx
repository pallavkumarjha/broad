import React, { useMemo } from 'react';
import { ScrollView, Text, View } from 'react-native';
import BottomSheet from '../common/BottomSheet';
import { useTheme } from '../../hooks/useTheme';
import { createStyles } from './RideDetailsSheet.styles';
import type { RideDetails } from './types';

type RideDetailsSheetProps = {
  ride: RideDetails | null;
  visible: boolean;
  onClose: () => void;
};

const RideDetailsSheet: React.FC<RideDetailsSheetProps> = ({ ride, visible, onClose }) => {
  const theme = useTheme();
  const { colors } = theme;
  const styles = useMemo(() => createStyles({ colors }), [colors]);

  const tagItems = useMemo(() => {
    if (!ride) {
      return [];
    }

    const items: Array<{ label: string; accent?: boolean }> = [];

    if (ride.distance) {
      items.push({ label: ride.distance });
    }

    if (ride.category === 'nearby' && ride.vibe) {
      items.push({ label: ride.vibe });
    }

    if (ride.category !== 'nearby' && ride.intensity) {
      items.push({ label: ride.intensity });
    }

    if (ride.category === 'upcoming' && ride.spots) {
      items.push({ label: ride.spots, accent: true });
    }

    if (ride.category === 'nearby') {
      const startLabel = ride.start ?? ride.time;
      if (startLabel) {
        items.push({ label: startLabel, accent: true });
      }
    }

    if (ride.category === 'created') {
      const capacity = ride.capacity;
      const available = capacity.totalSlots - capacity.reservedSlots;
      const capacityLabel =
        available > 0 ? `${available} slots open` : capacity.waitlistCount ? 'Roster full' : 'Roster locked';
      items.push({ label: capacityLabel, accent: available > 0 });

      const statusBadgeMap: Record<typeof ride.status, string> = {
        confirmed: 'Confirmed',
        waitlisted: 'Waitlist Active',
        draft: 'Draft',
        published: 'Published',
      };

      items.push({ label: statusBadgeMap[ride.status], accent: ride.status !== 'draft' });
    }

    return items;
  }, [ride]);

  const statCards = useMemo(() => {
    if (!ride) {
      return [];
    }

    const cards: Array<{ label: string; value: string }> = [];

    if (ride.category === 'upcoming') {
      if (ride.date) {
        cards.push({ label: 'Date', value: ride.date });
      }
      if (ride.time) {
        cards.push({ label: 'Rollout', value: `${ride.time} push-off` });
      }
      cards.push({ label: 'Meet', value: ride.details.meet });
      cards.push({ label: 'Distance', value: ride.distance });
    } else if (ride.category === 'nearby') {
      const startLabel = ride.start ?? ride.time;
      if (startLabel) {
        cards.push({ label: 'Start', value: startLabel });
      }
      if (ride.vibe) {
        cards.push({ label: 'Vibe', value: ride.vibe });
      }
      cards.push({ label: 'Meet', value: ride.details.meet });
      cards.push({ label: 'Distance', value: ride.distance });
    } else {
      const statusLabelMap: Record<typeof ride.status, string> = {
        confirmed: 'Confirmed for crew',
        waitlisted: 'Waitlist collecting',
        draft: 'Draft — hidden from crew',
        published: 'Published to crew',
      };

      cards.push({ label: 'Status', value: statusLabelMap[ride.status] });
      if (ride.date) {
        cards.push({ label: 'Date', value: ride.date });
      }
      if (ride.time) {
        cards.push({ label: 'Rollout', value: `${ride.time} push-off` });
      }
      cards.push({ label: 'Meet', value: ride.details.meet });

      const { totalSlots, reservedSlots, waitlistCount } = ride.capacity;
      const available = totalSlots - reservedSlots;
      const rosterLabel = `${reservedSlots}/${totalSlots} locked${
        waitlistCount ? ` • ${waitlistCount} waitlist` : ''
      }`;
      const capacityLabel = available > 0 ? `${available} slots open • ${rosterLabel}` : `${rosterLabel}`;
      cards.push({ label: 'Slots', value: capacityLabel });
    }

    return cards;
  }, [ride]);

  const highlightRows = useMemo(() => {
    if (!ride) {
      return [];
    }

    const rows: Array<{ label: string; value: string }> = [];

    if (ride.summary) {
      rows.push({ label: 'What to expect', value: ride.summary });
    }

    rows.push({ label: 'Route', value: ride.route });
    rows.push({ label: 'Support', value: ride.details.support });

    if (ride.details.fuel) {
      rows.push({ label: 'Fuel', value: ride.details.fuel });
    }

    if (ride.details.terrain) {
      rows.push({ label: 'Terrain', value: ride.details.terrain });
    }

    if (ride.details.gear) {
      rows.push({ label: 'Gear', value: ride.details.gear });
    }

    rows.push({ label: 'Lead', value: `${ride.owner.name} ${ride.owner.handle}` });

    return rows;
  }, [ride]);

  const subtitleMap: Record<NonNullable<RideDetails['category']>, string> = {
    upcoming: 'Upcoming ride intel',
    nearby: 'Nearby ride spotlight',
    created: 'Your ride blueprint',
  };

  const subtitle = ride ? subtitleMap[ride.category] : undefined;

  if (!ride) {
    return null;
  }

  return (
    <BottomSheet
      visible={visible}
      onClose={onClose}
      title={ride.name}
      subtitle={subtitle}
      testID="ride-details-sheet"
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.scroll, styles.content]}
      >
        {tagItems.length ? (
          <View style={styles.tagRow}>
            {tagItems.map((item) => (
              <View
                key={`${ride.id}-${item.label}`}
                style={[styles.tag, item.accent && styles.tagAccent]}
              >
                <Text
                  style={[styles.tagText, item.accent && styles.tagTextOnAccent]}
                >
                  {item.label}
                </Text>
              </View>
            ))}
          </View>
        ) : null}

        <View style={styles.section}>
          <View>
            <Text style={styles.sectionHeader}>Run sheet</Text>
            <View style={styles.sectionTitleBar} />
          </View>
          <View style={styles.sectionBody}>
            <View style={styles.runSheetCard}>
              {statCards.map((item, index) => (
                <React.Fragment key={`${ride.id}-${item.label}`}>
                  <View style={styles.runSheetRow}>
                    <Text style={styles.runSheetLabel}>{item.label}</Text>
                    <Text style={styles.runSheetValue}>{item.value}</Text>
                  </View>
                  {index < statCards.length - 1 ? (
                    <View style={styles.runSheetDivider} />
                  ) : null}
                </React.Fragment>
              ))}
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <View>
            <Text style={styles.sectionHeader}>Highlights</Text>
            <View style={styles.sectionTitleBar} />
          </View>
          <View style={[styles.sectionBody, styles.highlightList]}>
            {highlightRows.map((row) => (
              <View key={`${ride.id}-${row.label}`} style={styles.highlightRow}>
                <View style={styles.highlightMarker} />
                <View style={styles.highlightCopy}>
                  <Text style={styles.highlightLabel}>{row.label}</Text>
                  <Text style={styles.highlightValue}>{row.value}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <View>
            <Text style={styles.sectionHeader}>Notes</Text>
            <View style={styles.sectionTitleBar} />
          </View>
          <View style={styles.notes}>
            <Text style={styles.notesLabel}>Crew briefing</Text>
            <Text style={styles.notesBody}>{ride.details.notes}</Text>
          </View>
        </View>

        <View style={styles.footerSpace} />
      </ScrollView>
    </BottomSheet>
  );
};

export default RideDetailsSheet;
