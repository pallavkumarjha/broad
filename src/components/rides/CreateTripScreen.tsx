import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Platform,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import DateTimePicker, {
  DateTimePickerAndroid,
  DateTimePickerEvent,
} from '@react-native-community/datetimepicker';
import { useTheme } from '../../hooks/useTheme';
import { useAppStore } from '../../store';
import BackButton from '../common/BackButton';
import { RideService } from '../../services/rideService';
import type { CreateRidePayload } from '../../services/rideService';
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
  | 'meetTime'
  | 'meetLocation'
  | 'pace'
  | 'distance'
  | 'maxRiders'
  | 'gearCallout'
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
    title: 'Schedule & meet',
    subtitle: 'Lock the date, meetup details, and rollout window.',
    fields: ['rideDate', 'meetTime', 'meetLocation'],
  },
  {
    id: 'dynamics',
    title: 'Ride dynamics',
    subtitle: 'Dial the pace and distance to fit the crew.',
    fields: ['pace', 'distance'],
  },
  {
    id: 'logistics',
    title: 'Logistics & safety',
    subtitle: 'Cap slots, call out gear, keep comms tight, and lock the safety checklist.',
    fields: ['maxRiders', 'gearCallout', 'commSignals', 'safetySelections'],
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

const formatMeetTime = (date: Date) =>
  date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  });

const combineDateAndTime = (date: Date, time: Date) => {
  const combined = new Date(date);
  combined.setHours(time.getHours(), time.getMinutes(), 0, 0);
  return combined;
};

const padTimeUnit = (value: number) => String(value).padStart(2, '0');

const formatDateISO = (date: Date) => {
  const year = date.getFullYear();
  const month = padTimeUnit(date.getMonth() + 1);
  const day = padTimeUnit(date.getDate());
  return `${year}-${month}-${day}`;
};

const formatDateTimeWithOffset = (date: Date) => {
  const year = date.getFullYear();
  const month = padTimeUnit(date.getMonth() + 1);
  const day = padTimeUnit(date.getDate());
  const hours = padTimeUnit(date.getHours());
  const minutes = padTimeUnit(date.getMinutes());
  const seconds = padTimeUnit(date.getSeconds());

  const offsetMinutesTotal = date.getTimezoneOffset();
  const offsetSign = offsetMinutesTotal > 0 ? '-' : '+';
  const absoluteOffset = Math.abs(offsetMinutesTotal);
  const offsetHours = padTimeUnit(Math.floor(absoluteOffset / 60));
  const offsetMinutes = padTimeUnit(absoluteOffset % 60);

  return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}${offsetSign}${offsetHours}:${offsetMinutes}`;
};

const CreateTripScreen: React.FC = () => {
  const theme = useTheme();
  const { colors, isDark } = theme;
  const styles = useMemo(() => createStyles({ colors, isDark }), [colors, isDark]);
  const nextSaturday = useMemo(() => getNextWeekday(6), []);
  const setRideCollections = useAppStore((state) => state.setRideCollections);

  const [rideName, setRideName] = useState('Sunrise Sprint Loop');
  const [rideTagline, setRideTagline] = useState('Golden-hour Hudson escape with espresso cooldown.');
  const [rideDate, setRideDate] = useState(nextSaturday);
  const [meetTime, setMeetTime] = useState(nextSaturday);
  const [meetLocation, setMeetLocation] = useState('Pier 57 Plaza · Hudson River Greenway, NYC');
  const [maxRiders, setMaxRiders] = useState('10');
  const [gearCallout, setGearCallout] = useState(
    'Full-face, armored layers, bright visor or clear shield for pre-dawn. Rain layer in tail bag.'
  );
  const [pace, setPace] = useState<Option['value']>('group');
  const [distance, setDistance] = useState<Option['value']>('medium');
  const [commSignals, setCommSignals] = useState<string[]>(['crew-chat', 'gpx-drop', 'photo-roll']);
  const [safetySelections, setSafetySelections] = useState<string[]>(['brief', 'tracking', 'weather']);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const communicationChips = useMemo(
    () => [
      { label: 'Crew WhatsApp link', value: 'crew-chat' },
      { label: 'GPX drop 24 hrs prior', value: 'gpx-drop' },
      { label: 'Photo roll share-back', value: 'photo-roll' },
      { label: 'Fuel + coffee RSVPs', value: 'fuel-coffee' },
    ],
    []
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
      rideDate: Boolean(rideDate),
      meetTime: Boolean(meetTime),
      meetLocation: meetLocation.trim().length > 0,
      pace: Boolean(pace),
      distance: Boolean(distance),
      maxRiders: maxRiders.trim().length > 0,
      gearCallout: gearCallout.trim().length > 0,
      commSignals: commSignals.length > 0,
      safetySelections: safetySelections.length > 0,
    }),
    [
      rideName,
      rideTagline,
      rideDate,
      meetTime,
      meetLocation,
      pace,
      distance,
      maxRiders,
      gearCallout,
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
  const currentProgress = currentStep.fields.length
    ? Math.round((currentStepCompletedFields / currentStep.fields.length) * 100)
    : 100;
  const isLastStep = activeStepIndex === steps.length - 1;

  const placeholderColor = colors.textSecondary;
  const formattedRideDate = useMemo(() => formatRideDate(rideDate), [rideDate]);
  const formattedMeetTime = useMemo(() => formatMeetTime(meetTime), [meetTime]);
  const primaryDisabled = !isCurrentStepComplete || (isLastStep && isSubmitting);
  const primaryButtonLabel = isLastStep
    ? isSubmitting
      ? 'Publishing…'
      : 'Publish ride details'
    : 'Continue';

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

  const handlePublish = useCallback(async () => {
    if (isSubmitting) {
      return;
    }

    const trimmedRideName = rideName.trim();
    const trimmedLocation = meetLocation.trim();
    const trimmedTagline = rideTagline.trim();
    const trimmedGearCallout = gearCallout.trim();
    const maxRidersValue = Number.parseInt(maxRiders, 10);

    if (!trimmedRideName) {
      Alert.alert('Missing ride name', 'Please add a name before publishing.');
      return;
    }

    if (Number.isNaN(maxRidersValue) || maxRidersValue <= 0) {
      Alert.alert('Invalid rider limit', 'Set the maximum riders to a positive number.');
      return;
    }

    try {
      setIsSubmitting(true);
      const meetupDate = combineDateAndTime(rideDate, meetTime);

      const payload: CreateRidePayload = {
        title: trimmedRideName,
        name: trimmedRideName,
        tagline: trimmedTagline,
        dateISO: formatDateISO(rideDate),
        meetupISO: formatDateTimeWithOffset(meetupDate),
        meetLocation: trimmedLocation,
        startsAt: formatDateTimeWithOffset(meetupDate),
        pace,
        distance,
        maxRiders: maxRidersValue,
        gearCallout: trimmedGearCallout,
        commSignals,
        safetyChecks: safetySelections,
      };

      if (trimmedLocation) {
        payload.meetupLocation = {
          latitude: null,
          longitude: null,
          address: trimmedLocation,
        };
      }

      const createdRide = await RideService.createRide(payload);

      const { rides } = useAppStore.getState();
      setRideCollections({
        ...rides,
        created: [createdRide, ...rides.created.filter((ride) => ride.id !== createdRide.id)],
      });

      Alert.alert('Ride submitted', 'Your trip details have been published.');
    } catch (error) {
      let message = 'Something went wrong while creating the ride. Please try again.';
      if (error instanceof Error && error.message) {
        message = error.message;
      }
      Alert.alert('Unable to publish', message);
    } finally {
      setIsSubmitting(false);
    }
  }, [
    commSignals,
    distance,
    gearCallout,
    isSubmitting,
    maxRiders,
    meetLocation,
    meetTime,
    pace,
    rideDate,
    rideName,
    rideTagline,
    safetySelections,
    setRideCollections,
  ]);

  const handleNext = useCallback(() => {
    if (!isCurrentStepComplete) {
      return;
    }

    if (isLastStep) {
      handlePublish();
      return;
    }

    setActiveStepIndex((prev) => Math.min(prev + 1, steps.length - 1));
  }, [handlePublish, isCurrentStepComplete, isLastStep]);

  const handleBack = useCallback(() => {
    setActiveStepIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const handleOpenDatePicker = useCallback(() => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: rideDate,
        mode: 'date',
        minimumDate: new Date(),
        onChange: (_event, selectedDate) => {
          if (selectedDate) {
            setRideDate(selectedDate);
          }
        },
      });
      return;
    }

    if (Platform.OS === 'ios') {
      setShowDatePicker(true);
    }
  }, [rideDate]);

  const handleCloseDatePicker = useCallback(() => {
    setShowDatePicker(false);
  }, []);

  const handleDateChange = useCallback(
    (_event: DateTimePickerEvent, selectedDate?: Date) => {
      if (selectedDate) {
        setRideDate(selectedDate);
      }
    },
    []
  );

  const handleOpenTimePicker = useCallback(() => {
    if (Platform.OS === 'android') {
      DateTimePickerAndroid.open({
        value: meetTime,
        mode: 'time',
        is24Hour: false,
        onChange: (_event, selectedDate) => {
          if (selectedDate) {
            setMeetTime(selectedDate);
          }
        },
      });
      return;
    }

    if (Platform.OS === 'ios') {
      setShowTimePicker(true);
    }
  }, [meetTime]);

  const handleCloseTimePicker = useCallback(() => {
    setShowTimePicker(false);
  }, []);

  const handleTimeChange = useCallback(
    (_event: DateTimePickerEvent, selectedDate?: Date) => {
      if (selectedDate) {
        setMeetTime(selectedDate);
      }
    },
    []
  );

  useEffect(() => {
    if (currentStep.id !== 'schedule') {
      setShowDatePicker(false);
      setShowTimePicker(false);
    }
  }, [currentStep.id]);

  const renderStepContent = () => {
    switch (currentStep.id) {
      case 'basics':
        return (
          <View style={styles.formSurface}>
            <View style={styles.fieldSet}>
              <Text style={styles.fieldTitle}>Ride name</Text>
              <Text style={styles.fieldHint}>Keep it clear and memorable.</Text>
              <TextInput
                style={styles.inputControl}
                value={rideName}
                onChangeText={setRideName}
                placeholder="Name this ride"
                placeholderTextColor={placeholderColor}
                accessibilityLabel="Ride name"
                autoCapitalize="words"
                returnKeyType="next"
              />
            </View>

            <View style={styles.fieldSet}>
              <Text style={styles.fieldTitle}>Vibe line</Text>
              <Text style={styles.fieldHint}>One line that captures the feel.</Text>
              <TextInput
                style={[styles.inputControl, styles.inputMultiline]}
                value={rideTagline}
                onChangeText={setRideTagline}
                placeholder="Describe the energy in a sentence"
                placeholderTextColor={placeholderColor}
                accessibilityLabel="Ride vibe"
                multiline
                numberOfLines={3}
              />
            </View>
          </View>
        );
      case 'schedule':
        return (
          <View style={styles.formSurface}>
            <View style={styles.inlineGroup}>
              <View style={[styles.fieldSet, styles.fieldSetCompact]}>
                <Text style={styles.fieldTitle}>Ride date</Text>
                <Text style={styles.fieldHint}>What day will you roll?</Text>
                {Platform.OS === 'web' ? (
                  <TextInput
                    style={styles.inputControl}
                    value={formattedRideDate}
                    editable={false}
                    accessibilityLabel="Ride date"
                  />
                ) : (
                  <>
                    <TouchableOpacity
                      style={styles.pickerTrigger}
                      onPress={handleOpenDatePicker}
                      accessibilityRole="button"
                      accessibilityLabel="Choose ride date"
                      activeOpacity={0.85}
                    >
                      <Text style={styles.pickerValue}>{formattedRideDate}</Text>
                    </TouchableOpacity>
                    {Platform.OS === 'ios' && showDatePicker && (
                      <View style={styles.datePickerContainer}>
                        <DateTimePicker
                          value={rideDate}
                          mode="date"
                          display="inline"
                          onChange={handleDateChange}
                          minimumDate={new Date()}
                        />
                        <TouchableOpacity
                          style={styles.datePickerDismiss}
                          onPress={handleCloseDatePicker}
                          accessibilityRole="button"
                          accessibilityLabel="Close date selector"
                        >
                          <Text style={styles.datePickerDismissLabel}>Done</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </>
                )}
              </View>
              <View style={[styles.fieldSet, styles.fieldSetCompact]}>
                <Text style={styles.fieldTitle}>Meetup time</Text>
                <Text style={styles.fieldHint}>Pick the meetup time.</Text>
                {Platform.OS === 'web' ? (
                  <TextInput
                    style={styles.inputControl}
                    value={formattedMeetTime}
                    editable={false}
                    accessibilityLabel="Meetup time"
                  />
                ) : (
                  <>
                    <TouchableOpacity
                      style={styles.pickerTrigger}
                      onPress={handleOpenTimePicker}
                      accessibilityRole="button"
                      accessibilityLabel="Choose meetup time"
                      activeOpacity={0.85}
                    >
                      <Text style={styles.pickerValue}>{formattedMeetTime}</Text>
                    </TouchableOpacity>
                    {Platform.OS === 'ios' && showTimePicker && (
                      <View style={styles.datePickerContainer}>
                        <DateTimePicker
                          value={meetTime}
                          mode="time"
                          display="spinner"
                          onChange={handleTimeChange}
                        />
                        <TouchableOpacity
                          style={styles.datePickerDismiss}
                          onPress={handleCloseTimePicker}
                          accessibilityRole="button"
                          accessibilityLabel="Close time selector"
                        >
                          <Text style={styles.datePickerDismissLabel}>Done</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </>
                )}
              </View>
            </View>

            <View style={styles.fieldSet}>
              <Text style={styles.fieldTitle}>Meetup location</Text>
              <Text style={styles.fieldHint}>Drop the pin or landmark.</Text>
              <TextInput
                style={styles.inputControl}
                value={meetLocation}
                onChangeText={setMeetLocation}
                placeholder="Where are we meeting?"
                placeholderTextColor={placeholderColor}
                accessibilityLabel="Meetup location"
                autoCapitalize="words"
              />
            </View>
          </View>
        );
      case 'dynamics':
        return (
          <View style={styles.formSurface}>
            <View style={styles.fieldSet}>
              <Text style={styles.fieldTitle}>Pace</Text>
              <Text style={styles.fieldHint}>Set the overall tempo.</Text>
              <View style={styles.optionGrid}>
                {paceOptions.map((option) => {
                  const isActive = option.value === pace;
                  return (
                    <TouchableOpacity
                      key={option.value}
                      style={[styles.optionTile, isActive && styles.optionTileActive]}
                      onPress={() => setPace(option.value)}
                      accessibilityRole="button"
                      accessibilityLabel={`Select ${option.label} pace`}
                      activeOpacity={0.85}
                    >
                      <Text style={[styles.optionTitle, isActive && styles.optionTitleActive]}>
                        {option.label}
                      </Text>
                      <Text style={styles.optionCopy}>{option.description}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.fieldSet}>
              <Text style={styles.fieldTitle}>Distance</Text>
              <Text style={styles.fieldHint}>Approximate how long you want to ride.</Text>
              <View style={styles.optionGrid}>
                {distanceOptions.map((option) => {
                  const isActive = option.value === distance;
                  return (
                    <TouchableOpacity
                      key={option.value}
                      style={[styles.optionTile, isActive && styles.optionTileActive]}
                      onPress={() => setDistance(option.value)}
                      accessibilityRole="button"
                      accessibilityLabel={`Select ${option.label} distance`}
                      activeOpacity={0.85}
                    >
                      <Text style={[styles.optionTitle, isActive && styles.optionTitleActive]}>
                        {option.label}
                      </Text>
                      <Text style={styles.optionCopy}>{option.description}</Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
        );
      case 'logistics':
        return (
          <View style={styles.formSurface}>
            <View style={styles.fieldSet}>
              <Text style={styles.fieldTitle}>Max riders</Text>
              <Text style={styles.fieldHint}>How many bikes feel right?</Text>
              <TextInput
                style={styles.inputControl}
                value={maxRiders}
                onChangeText={setMaxRiders}
                placeholder="12"
                placeholderTextColor={placeholderColor}
                accessibilityLabel="Maximum riders"
                keyboardType="number-pad"
              />
            </View>

            <View style={styles.fieldSet}>
              <Text style={styles.fieldTitle}>Gear callout</Text>
              <Text style={styles.fieldHint}>List required kit or layers.</Text>
              <TextInput
                style={[styles.inputControl, styles.inputMultiline]}
                value={gearCallout}
                onChangeText={setGearCallout}
                placeholder="Helmets, comms, weather layers..."
                placeholderTextColor={placeholderColor}
                accessibilityLabel="Gear callout"
                multiline
              />
            </View>

            <View style={styles.fieldSet}>
              <Text style={styles.fieldTitle}>Crew comms</Text>
              <Text style={styles.fieldHint}>Pick the channels you’ll keep live.</Text>
              <View style={styles.chipRow}>
                {communicationChips.map((chip) => {
                  const isActive = commSignals.includes(chip.value);
                  return (
                    <TouchableOpacity
                      key={chip.value}
                      style={[styles.chipButton, isActive && styles.chipButtonActive]}
                      onPress={() => handleToggleChip(chip.value)}
                      activeOpacity={0.85}
                      accessibilityRole="switch"
                      accessibilityState={{ checked: isActive }}
                      accessibilityLabel={chip.label}
                    >
                      <Text style={[styles.chipLabel, isActive && styles.chipLabelActive]}>
                        {chip.label}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>

            <View style={styles.fieldSet}>
              <Text style={styles.fieldTitle}>Safety checks</Text>
              <Text style={styles.fieldHint}>Highlight the checks you’ll cover.</Text>
              <View style={styles.safetyList}>
                {safetyChecklist.map((item) => {
                  const isOn = safetySelections.includes(item.value);
                  return (
                    <TouchableOpacity
                      key={item.value}
                      style={[styles.safetyItem, isOn && styles.safetyItemActive]}
                      onPress={() => handleToggleSafety(item.value)}
                      activeOpacity={0.85}
                      accessibilityRole="checkbox"
                      accessibilityState={{ checked: isOn }}
                      accessibilityLabel={item.label}
                    >
                      <Text style={[styles.safetyLabel, isOn && styles.safetyLabelActive]}>
                        {item.label}
                      </Text>
                      <View style={[styles.safetyIndicator, isOn && styles.safetyIndicatorActive]} />
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </View>
        );
      default:
        return null;
    }
  };
  return (
    <View style={styles.screen}>
      <View style={styles.pageHeaderSticky}>
        <Text style={styles.pageTitle}>Create Trip</Text>
      </View>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
      <View style={styles.header}>
        <View style={styles.stepRow}>
          <Text style={styles.stepCount}>Step {activeStepIndex + 1} of {steps.length}</Text>
          <Text style={styles.stepProgress}>{currentProgress}% complete</Text>
        </View>
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${overallCompletion}%` }]} />
        </View>
        <Text style={styles.headerTitle}>{currentStep.title}</Text>
        <Text style={styles.headerSubtitle}>{currentStep.subtitle}</Text>
      </View>

      {renderStepContent()}

      <View style={styles.actionGroup}>
        <View style={styles.actionRow}>
          {activeStepIndex > 0 && (
            <BackButton onPress={handleBack} accessibilityLabel="Go back one step" />
          )}

          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel={
              isLastStep
                ? primaryButtonLabel
                : `Continue to ${steps[activeStepIndex + 1]?.title ?? 'next step'}`
            }
            activeOpacity={0.9}
            style={[styles.primaryButton, primaryDisabled && styles.primaryButtonDisabled]}
            onPress={handleNext}
            disabled={primaryDisabled}
          >
            <LinearGradient
              colors={[colors.accent, colors.accentDark]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.primaryButtonGradient}
            >
              <Text style={styles.primaryButtonLabel}>{primaryButtonLabel}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {isLastStep && (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Save ride as draft"
            activeOpacity={0.85}
            style={styles.draftButton}
            disabled={isSubmitting}
          >
            <Text style={styles.draftButtonLabel}>Save as draft & send to crew later</Text>
          </TouchableOpacity>
        )}
      </View>
      </ScrollView>
    </View>
  );
};

export default CreateTripScreen;
