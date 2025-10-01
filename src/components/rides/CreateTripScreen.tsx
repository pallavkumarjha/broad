import React, { useCallback, useMemo, useState } from 'react';
import {
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore } from '../../store';
import { createStyles } from './CreateTripScreen.styles';

type Option = {
  label: string;
  value: string;
  description: string;
};

type SafetyToggle = {
  label: string;
  value: string;
};

type StepId = 'basics' | 'schedule' | 'dynamics' | 'logistics';
type FieldKey =
  | 'rideName'
  | 'rideTagline'
  | 'rideDate'
  | 'timeWindow'
  | 'meetLocation'
  | 'routeNotes'
  | 'pace'
  | 'terrain'
  | 'distance'
  | 'experience'
  | 'maxRiders'
  | 'gearCallout'
  | 'crewContribution'
  | 'commSignals'
  | 'safetySelections';

type StepDefinition = {
  id: StepId;
  title: string;
  subtitle: string;
  fields: FieldKey[];
};

const paceOptions: Option[] = [
  {
    label: 'Cruise',
    value: 'cruise',
    description: 'Relaxed 50-60 km/h city glide.',
  },
  {
    label: 'Group pace',
    value: 'group',
    description: 'Balanced 80-90 km/h with scenic pauses.',
  },
  {
    label: 'Spirited',
    value: 'spirited',
    description: 'Brisk twisties with advanced cornering.',
  },
];

const terrainOptions: Option[] = [
  {
    label: 'Urban waterfront',
    value: 'urban',
    description: 'Smooth pavement and skyline views.',
  },
  {
    label: 'Hudson twisties',
    value: 'canyon',
    description: 'Sweeping curves and elevation changes.',
  },
  {
    label: 'Backroads mix',
    value: 'mixed',
    description: 'Blend of scenic detours and fast straights.',
  },
];

const distanceOptions: Option[] = [
  {
    label: '62 km',
    value: 'short',
    description: 'Sunrise loop · wheels down by 08:15.',
  },
  {
    label: '82 km',
    value: 'medium',
    description: 'Vista summit + espresso stop · 3.5 hrs.',
  },
  {
    label: '110 km',
    value: 'long',
    description: 'Extended sweepers · back by lunch.',
  },
];

const experienceOptions: Option[] = [
  {
    label: 'Open to all',
    value: 'open',
    description: 'Confident city riders welcome.',
  },
  {
    label: 'Intermediate',
    value: 'intermediate',
    description: 'Comfortable with highway pace + group riding.',
  },
  {
    label: 'Advanced',
    value: 'advanced',
    description: 'Experienced with staggered pack etiquette.',
  },
];

const safetyChecklist: SafetyToggle[] = [
  { label: 'Pre-ride safety brief at meetup', value: 'brief' },
  { label: 'Live location share to crew chat', value: 'tracking' },
  { label: 'Weather + road status checked night before', value: 'weather' },
  { label: 'Emergency contact card collected', value: 'contact' },
];

const steps: StepDefinition[] = [
  {
    id: 'basics',
    title: 'Trip basics',
    subtitle: 'Craft a clean headline and vibe line so the crew knows what to expect.',
    fields: ['rideName', 'rideTagline'],
  },
  {
    id: 'schedule',
    title: 'Schedule & route',
    subtitle: 'Lock in timing, meetup details, and the quick route snapshot.',
    fields: ['rideDate', 'timeWindow', 'meetLocation', 'routeNotes'],
  },
  {
    id: 'dynamics',
    title: 'Ride dynamics',
    subtitle: 'Dial the pace, terrain, distance, and experience to fit the crew.',
    fields: ['pace', 'terrain', 'distance', 'experience'],
  },
  {
    id: 'logistics',
    title: 'Logistics & safety',
    subtitle: 'Cap slots, call out gear, keep comms tight, and lock the safety checklist.',
    fields: ['maxRiders', 'gearCallout', 'crewContribution', 'commSignals', 'safetySelections'],
  },
];

const getNextWeekday = (targetDay: number) => {
  const today = new Date();
  const currentDay = today.getDay();
  let delta = targetDay - currentDay;

  if (delta <= 0) {
    delta += 7;
  }

  const nextDate = new Date(today);
  nextDate.setDate(today.getDate() + delta);
  nextDate.setHours(5, 45, 0, 0);

  return nextDate;
};

const formatRideDate = (date: Date) => {
  const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });
  const monthDay = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return `${weekday} • ${monthDay}`;
};

const formatTimeWindow = (date: Date) => {
  const localeTime = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });
  return `Roll out ${localeTime}`;
};

const CreateTripScreen: React.FC = () => {
  const theme = useTheme();
  const { colors, isDark } = theme;
  const styles = useMemo(() => createStyles({ colors, isDark }), [colors, isDark]);
  const host = useAppStore((state) => state.user);

  const nextSaturday = useMemo(() => getNextWeekday(6), []);

  const [rideName, setRideName] = useState('Sunrise Sprint Loop');
  const [rideTagline, setRideTagline] = useState('Golden-hour Hudson escape with espresso cooldown.');
  const [rideDate, setRideDate] = useState(formatRideDate(nextSaturday));
  const [timeWindow, setTimeWindow] = useState(formatTimeWindow(nextSaturday));
  const [meetLocation, setMeetLocation] = useState('Pier 57 Plaza · Hudson River Greenway, NYC');
  const [routeNotes, setRouteNotes] = useState(
    'Outbound via Henry Hudson Pkwy → Bear Mountain overlook → Palisades return. Espresso stop at Moto Coffee.'
  );
  const [maxRiders, setMaxRiders] = useState('10');
  const [gearCallout, setGearCallout] = useState(
    'Full-face, armored layers, bright visor or clear shield for pre-dawn. Rain layer in tail bag.'
  );
  const [crewContribution, setCrewContribution] = useState('Fuel + espresso split · ~$15 rider');
  const [pace, setPace] = useState<Option['value']>('group');
  const [terrain, setTerrain] = useState<Option['value']>('canyon');
  const [distance, setDistance] = useState<Option['value']>('medium');
  const [experience, setExperience] = useState<Option['value']>('intermediate');
  const [commSignals, setCommSignals] = useState<string[]>(['crew-chat', 'gpx-drop', 'photo-roll']);
  const [safetySelections, setSafetySelections] = useState<string[]>(['brief', 'tracking', 'weather']);
  const [activeStepIndex, setActiveStepIndex] = useState(0);

  const communicationChips = useMemo(
    () => [
      { label: 'Crew WhatsApp link', value: 'crew-chat' },
      { label: 'GPX drop 24 hrs prior', value: 'gpx-drop' },
      { label: 'Photo roll share-back', value: 'photo-roll' },
      { label: 'Fuel + coffee RSVPs', value: 'fuel-coffee' },
    ],
    []
  );

  const activePace = useMemo(
    () => paceOptions.find((option) => option.value === pace) ?? paceOptions[0],
    [pace]
  );

  const activeDistance = useMemo(
    () => distanceOptions.find((option) => option.value === distance) ?? distanceOptions[0],
    [distance]
  );

  const activeTerrain = useMemo(
    () => terrainOptions.find((option) => option.value === terrain) ?? terrainOptions[0],
    [terrain]
  );

  const uniqueFieldKeys = useMemo(() => {
    const keys = new Set<FieldKey>();
    steps.forEach((step) => {
      step.fields.forEach((field) => keys.add(field));
    });
    return Array.from(keys);
  }, []);

  const fieldCompletion = useMemo(
    () => ({
      rideName: rideName.trim().length > 0,
      rideTagline: rideTagline.trim().length > 0,
      rideDate: rideDate.trim().length > 0,
      timeWindow: timeWindow.trim().length > 0,
      meetLocation: meetLocation.trim().length > 0,
      routeNotes: routeNotes.trim().length > 0,
      pace: Boolean(pace),
      terrain: Boolean(terrain),
      distance: Boolean(distance),
      experience: Boolean(experience),
      maxRiders: maxRiders.trim().length > 0,
      gearCallout: gearCallout.trim().length > 0,
      crewContribution: crewContribution.trim().length > 0,
      commSignals: commSignals.length > 0,
      safetySelections: safetySelections.length > 0,
    }),
    [
      rideName,
      rideTagline,
      rideDate,
      timeWindow,
      meetLocation,
      routeNotes,
      pace,
      terrain,
      distance,
      experience,
      maxRiders,
      gearCallout,
      crewContribution,
      commSignals,
      safetySelections,
    ]
  );

  const completedFields = useMemo(
    () => uniqueFieldKeys.filter((field) => fieldCompletion[field]).length,
    [uniqueFieldKeys, fieldCompletion]
  );

  const overallCompletion = uniqueFieldKeys.length
    ? Math.round((completedFields / uniqueFieldKeys.length) * 100)
    : 100;

  const currentStep = steps[activeStepIndex];
  const currentStepCompletedFields = currentStep.fields.filter((field) => fieldCompletion[field]).length;
  const currentStepPending = currentStep.fields.length - currentStepCompletedFields;
  const isCurrentStepComplete = currentStepPending === 0;
  const isLastStep = activeStepIndex === steps.length - 1;

  const placeholderColor = colors.textSecondary;
  const hostName = host.name?.trim().length ? host.name : 'Your crew';
  const hostContact = host.phone?.trim().length ? host.phone : 'Share contact once published';

  const handleToggleChip = useCallback((value: string) => {
    setCommSignals((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  }, []);

  const handleToggleSafety = useCallback((value: string) => {
    setSafetySelections((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  }, []);

  const handleNext = useCallback(() => {
    if (!isCurrentStepComplete) {
      return;
    }

    if (isLastStep) {
      console.log('Publish ride details tapped');
      return;
    }

    setActiveStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
  }, [isCurrentStepComplete, isLastStep]);

  const handleBack = useCallback(() => {
    setActiveStepIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const renderStepContent = () => {
    switch (currentStep.id) {
      case 'basics':
        return (
          <View style={styles.section}>
            <View style={styles.card}>
              <View style={styles.fieldGroup}>
                <View style={styles.fieldHeader}>
                  <Text style={styles.fieldLabel}>Ride name</Text>
                  <View style={styles.prefillTag}>
                    <Text style={styles.prefillTagLabel}>Prefilled</Text>
                  </View>
                </View>
                <TextInput
                  style={styles.input}
                  value={rideName}
                  onChangeText={setRideName}
                  placeholder="Name this ride"
                  placeholderTextColor={placeholderColor}
                  accessibilityLabel="Ride name"
                  autoCapitalize="words"
                  returnKeyType="next"
                />
                <Text style={styles.helperText}>Keep it snappy—think Sunrise Sprint, Midnight Apex.</Text>
              </View>

              <View style={styles.fieldGroup}>
                <View style={styles.fieldHeader}>
                  <Text style={styles.fieldLabel}>Vibe line</Text>
                  <View style={styles.prefillTag}>
                    <Text style={styles.prefillTagLabel}>Prefilled</Text>
                  </View>
                </View>
                <TextInput
                  style={[styles.input, styles.inputMultiline]}
                  value={rideTagline}
                  onChangeText={setRideTagline}
                  placeholder="Describe the energy in a sentence"
                  placeholderTextColor={placeholderColor}
                  accessibilityLabel="Ride vibe"
                  multiline
                  numberOfLines={3}
                />
                <Text style={styles.helperText}>Sets tone in the feed before riders tap deeper.</Text>
              </View>
            </View>
          </View>
        );
      case 'schedule':
        return (
          <View style={styles.section}>
            <View style={styles.card}>
              <View style={styles.fieldGroup}>
                <View style={styles.fieldHeader}>
                  <Text style={styles.fieldLabel}>Ride date</Text>
                  <View style={styles.prefillTag}>
                    <Text style={styles.prefillTagLabel}>Smart default</Text>
                  </View>
                </View>
                <TextInput
                  style={styles.input}
                  value={rideDate}
                  onChangeText={setRideDate}
                  placeholder="Sat • Jun 29"
                  placeholderTextColor={placeholderColor}
                  accessibilityLabel="Ride date"
                />
                <Text style={styles.helperText}>Adjust once weather + crew availability are dialed.</Text>
              </View>

              <View style={styles.fieldGroup}>
                <View style={styles.fieldHeader}>
                  <Text style={styles.fieldLabel}>Meet + rollout</Text>
                  <View style={styles.prefillTag}>
                    <Text style={styles.prefillTagLabel}>Prefilled</Text>
                  </View>
                </View>
                <TextInput
                  style={styles.input}
                  value={timeWindow}
                  onChangeText={setTimeWindow}
                  placeholder="Rollout time"
                  placeholderTextColor={placeholderColor}
                  accessibilityLabel="Meet and rollout time"
                />
                <Text style={styles.helperText}>Include meetup buffer + departure so everyone syncs.</Text>
              </View>
            </View>

            <View style={styles.card}>
              <View style={styles.fieldGroup}>
                <View style={styles.fieldHeader}>
                  <Text style={styles.fieldLabel}>Meetup location</Text>
                  <View style={styles.prefillTag}>
                    <Text style={styles.prefillTagLabel}>Prefilled</Text>
                  </View>
                </View>
                <TextInput
                  style={styles.input}
                  value={meetLocation}
                  onChangeText={setMeetLocation}
                  placeholder="Where are we meeting?"
                  placeholderTextColor={placeholderColor}
                  accessibilityLabel="Meetup location"
                  autoCapitalize="words"
                />
                <Text style={styles.helperText}>Drop the exact pin so riders can plug it into nav.</Text>
              </View>

              <View style={styles.fieldGroup}>
                <View style={styles.fieldHeader}>
                  <Text style={styles.fieldLabel}>Route notes</Text>
                </View>
                <TextInput
                  style={[styles.input, styles.inputMultiline]}
                  value={routeNotes}
                  onChangeText={setRouteNotes}
                  placeholder="Route snapshot, key stops, refuel points"
                  placeholderTextColor={placeholderColor}
                  accessibilityLabel="Route notes"
                  multiline
                />
                <Text style={styles.helperText}>Call out tolls, tricky turns, and the mid-ride reset spot.</Text>
              </View>
            </View>
          </View>
        );
      case 'dynamics':
        return (
          <View style={styles.section}>
            <View style={styles.card}>
              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Pace</Text>
                <View style={styles.optionGrid}>
                  {paceOptions.map((option) => {
                    const isActive = option.value === pace;
                    return (
                      <TouchableOpacity
                        key={option.value}
                        style={[styles.optionPill, isActive && styles.optionPillActive]}
                        onPress={() => setPace(option.value)}
                        accessibilityRole="button"
                        accessibilityLabel={`Select ${option.label} pace`}
                        activeOpacity={0.85}
                      >
                        <Text
                          style={[styles.optionLabel, isActive && styles.optionLabelActive]}
                        >
                          {option.label}
                        </Text>
                        <Text style={styles.optionDescription}>{option.description}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Terrain</Text>
                <View style={styles.optionGrid}>
                  {terrainOptions.map((option) => {
                    const isActive = option.value === terrain;
                    return (
                      <TouchableOpacity
                        key={option.value}
                        style={[styles.optionPill, isActive && styles.optionPillActive]}
                        onPress={() => setTerrain(option.value)}
                        accessibilityRole="button"
                        accessibilityLabel={`Select ${option.label} terrain`}
                        activeOpacity={0.85}
                      >
                        <Text
                          style={[styles.optionLabel, isActive && styles.optionLabelActive]}
                        >
                          {option.label}
                        </Text>
                        <Text style={styles.optionDescription}>{option.description}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Distance</Text>
                <View style={styles.optionGrid}>
                  {distanceOptions.map((option) => {
                    const isActive = option.value === distance;
                    return (
                      <TouchableOpacity
                        key={option.value}
                        style={[styles.optionPill, isActive && styles.optionPillActive]}
                        onPress={() => setDistance(option.value)}
                        accessibilityRole="button"
                        accessibilityLabel={`Select ${option.label} distance`}
                        activeOpacity={0.85}
                      >
                        <Text
                          style={[styles.optionLabel, isActive && styles.optionLabelActive]}
                        >
                          {option.label}
                        </Text>
                        <Text style={styles.optionDescription}>{option.description}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Experience level</Text>
                <View style={styles.optionGrid}>
                  {experienceOptions.map((option) => {
                    const isActive = option.value === experience;
                    return (
                      <TouchableOpacity
                        key={option.value}
                        style={[styles.optionPill, isActive && styles.optionPillActive]}
                        onPress={() => setExperience(option.value)}
                        accessibilityRole="button"
                        accessibilityLabel={`Select ${option.label} experience level`}
                        activeOpacity={0.85}
                      >
                        <Text
                          style={[styles.optionLabel, isActive && styles.optionLabelActive]}
                        >
                          {option.label}
                        </Text>
                        <Text style={styles.optionDescription}>{option.description}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            </View>
          </View>
        );
      case 'logistics':
      default:
        return (
          <View style={styles.section}>
            <View style={styles.card}>
              <View style={styles.fieldGroup}>
                <View style={styles.fieldHeader}>
                  <Text style={styles.fieldLabel}>Rider spots</Text>
                  <View style={styles.prefillTag}>
                    <Text style={styles.prefillTagLabel}>Prefilled</Text>
                  </View>
                </View>
                <TextInput
                  style={styles.input}
                  value={maxRiders}
                  onChangeText={setMaxRiders}
                  placeholder="10"
                  placeholderTextColor={placeholderColor}
                  keyboardType="number-pad"
                  accessibilityLabel="Maximum riders"
                />
                <Text style={styles.helperText}>Keep the pack tight—8 to 12 riders is the sweet spot.</Text>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Gear call-out</Text>
                <TextInput
                  style={[styles.input, styles.inputMultiline]}
                  value={gearCallout}
                  onChangeText={setGearCallout}
                  placeholder="Protective gear expectations"
                  placeholderTextColor={placeholderColor}
                  accessibilityLabel="Gear requirements"
                  multiline
                />
                <Text style={styles.helperText}>Remind riders about layers, visibility, and tire setup.</Text>
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Crew contribution</Text>
                <TextInput
                  style={styles.input}
                  value={crewContribution}
                  onChangeText={setCrewContribution}
                  placeholder="Fuel, tolls, coffee, etc."
                  placeholderTextColor={placeholderColor}
                  accessibilityLabel="Crew contribution"
                />
              </View>

              <View style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>Comms + drops</Text>
                <View style={styles.chipRow}>
                  {communicationChips.map((chip) => {
                    const isActive = commSignals.includes(chip.value);
                    return (
                      <TouchableOpacity
                        key={chip.value}
                        style={[styles.chip, isActive && styles.chipActive]}
                        onPress={() => handleToggleChip(chip.value)}
                        accessibilityRole="button"
                        accessibilityLabel={chip.label}
                        activeOpacity={0.85}
                      >
                        <Text
                          style={[styles.chipLabel, isActive && styles.chipLabelActive]}
                        >
                          {chip.label}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>

              <View style={styles.summaryCard}>
                <Text style={styles.summaryTitle}>Trip snapshot</Text>
                <View style={styles.divider} />
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Host</Text>
                  <Text style={styles.summaryValue}>{hostName}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Contact</Text>
                  <Text style={styles.summaryValue}>{hostContact}</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Crew slots</Text>
                  <Text style={styles.summaryValue}>{maxRiders} riders</Text>
                </View>
                <View style={styles.summaryRow}>
                  <Text style={styles.summaryLabel}>Ride read</Text>
                  <Text style={styles.summaryValue}>
                    {activeDistance.label} · {activePace.label} · {activeTerrain.label}
                  </Text>
                </View>
              </View>
            </View>

            <View style={styles.card}>
              <View style={styles.safetyList}>
                {safetyChecklist.map((item) => {
                  const isOn = safetySelections.includes(item.value);
                  return (
                    <TouchableOpacity
                      key={item.value}
                      style={styles.safetyRow}
                      onPress={() => handleToggleSafety(item.value)}
                      activeOpacity={0.85}
                      accessibilityRole="switch"
                      accessibilityState={{ checked: isOn }}
                      accessibilityLabel={item.label}
                    >
                      <Text style={styles.safetyLabel}>{item.label}</Text>
                      <View style={[styles.safetyToggle, isOn && styles.safetyToggleActive]}>
                        <View style={styles.safetyThumb} />
                      </View>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
        );
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View style={styles.heroBadge}>
            <Text style={styles.heroBadgeLabel}>
              Step {activeStepIndex + 1} of {steps.length}
            </Text>
          </View>
          <Text style={styles.progressPercent}>{overallCompletion}% ready</Text>
        </View>
        <Text style={styles.heroTitle}>{currentStep.title}</Text>
        <Text style={styles.heroSubtitle}>{currentStep.subtitle}</Text>
        <View style={styles.heroSubMetaRow}>
          <Text style={styles.heroSubMetaText}>
            {currentStepCompletedFields}/{currentStep.fields.length} complete
          </Text>
          <Text style={styles.heroSubMetaText}>
            {currentStepPending} pending
          </Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${overallCompletion}%` }]} />
        </View>
        <View style={styles.heroMetaRow}>
          <View style={styles.heroMeta}>
            <Text style={styles.heroMetaLabel}>{rideDate}</Text>
          </View>
          <View style={styles.heroMeta}>
            <Text style={styles.heroMetaLabel}>{timeWindow}</Text>
          </View>
          <View style={styles.heroMeta}>
            <Text style={styles.heroMetaLabel}>
              {activeDistance.label} · {activePace.label}
            </Text>
          </View>
        </View>
        <View style={styles.heroDivider} />
        <View style={styles.stepIndicatorRow}>
          {steps.map((step, index) => {
            const isActive = index === activeStepIndex;
            const isComplete = index < activeStepIndex;

            return (
              <View
                key={step.id}
                style={[
                  styles.stepIndicator,
                  isComplete && styles.stepIndicatorComplete,
                  isActive && styles.stepIndicatorActive,
                ]}
              >
                <Text
                  style={[
                    styles.stepIndicatorLabel,
                    (isComplete || isActive) && styles.stepIndicatorLabelActive,
                  ]}
                  numberOfLines={1}
                >
                  {index + 1}. {step.title}
                </Text>
              </View>
            );
          })}
        </View>
      </View>

      {renderStepContent()}

      <View style={styles.buttonGroup}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={
            isLastStep ? 'Publish ride details' : `Continue to ${steps[activeStepIndex + 1]?.title ?? 'next step'}`
          }
          activeOpacity={0.9}
          style={[styles.primaryButton, !isCurrentStepComplete && styles.primaryButtonDisabled]}
          onPress={handleNext}
          disabled={!isCurrentStepComplete}
        >
          <LinearGradient
            colors={[colors.accent, colors.accentDark]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.primaryButtonGradient}
          >
            <Text style={styles.primaryButtonLabel}>
              {isLastStep ? 'Publish ride details' : 'Continue'}
            </Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.secondaryRow}>
          <View style={styles.secondarySlot}>
            {activeStepIndex > 0 && (
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Go back one step"
                activeOpacity={0.8}
                style={styles.secondaryAction}
                onPress={handleBack}
              >
                <Text style={[styles.secondaryLabel, styles.secondaryLabelStrong]}>Back</Text>
              </TouchableOpacity>
            )}
          </View>
          <View style={[styles.secondarySlot, styles.secondaryAlignRight]}>
            {isLastStep && (
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Save ride as draft"
                activeOpacity={0.8}
                style={styles.secondaryAction}
              >
                <Text style={styles.secondaryLabel}>Save as draft & send to crew later</Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default CreateTripScreen;
