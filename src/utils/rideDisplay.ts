import type { RideDetails, RideCapacity } from '../components/rides/types';

interface RideExtras {
  tagline?: string;
  meetLocation?: string;
  pace?: string;
  paceLabel?: string;
  distanceCode?: string;
  distanceLabel?: string;
  maxRiders?: number;
  dateISO?: string;
  meetupISO?: string;
  startsAt?: string;
  createdISO?: string;
  updatedISO?: string;
  spotsRaw?: string;
}

export type RideLike = RideDetails & RideExtras & {
  [key: string]: unknown;
};

const PACE_LABELS: Record<string, string> = {
  cruise: 'Cruise',
  group: 'Group pace',
  spirited: 'Spirited',
};

const DISTANCE_LABELS: Record<string, string> = {
  short: '62 km',
  medium: '82 km',
  long: '110 km',
};

const DATE_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
};

const TIME_FORMAT_OPTIONS: Intl.DateTimeFormatOptions = {
  hour: 'numeric',
  minute: '2-digit',
};

const toDate = (iso?: string) => {
  if (!iso) {
    return undefined;
  }
  const parsed = new Date(iso);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
};

const formatDateDisplay = (iso?: string) => {
  const parsed = toDate(iso);
  if (!parsed) {
    return undefined;
  }
  return parsed.toLocaleDateString('en-US', DATE_FORMAT_OPTIONS);
};

const formatTimeDisplay = (iso?: string) => {
  const parsed = toDate(iso);
  if (!parsed) {
    return undefined;
  }
  return parsed.toLocaleTimeString('en-US', TIME_FORMAT_OPTIONS);
};

const normalizeDistance = (distance?: string) => {
  if (!distance) {
    return undefined;
  }

  const key = distance.trim().toLowerCase();
  if (DISTANCE_LABELS[key]) {
    return DISTANCE_LABELS[key];
  }

  return distance;
};

const normalizeIntensity = (intensity?: string, pace?: string, paceLabel?: string) => {
  if (intensity) {
    return intensity;
  }
  if (paceLabel) {
    return paceLabel;
  }
  if (!pace) {
    return undefined;
  }
  return PACE_LABELS[pace] ?? pace;
};

const normalizeCapacity = (capacity: RideCapacity | undefined, maxRiders?: number): RideCapacity => {
  const totalSlots = capacity?.totalSlots ?? maxRiders ?? 0;
  const reservedSlots = capacity?.reservedSlots ?? 0;
  const waitlistCount = capacity?.waitlistCount ?? 0;

  return {
    totalSlots,
    reservedSlots: Math.min(reservedSlots, totalSlots),
    waitlistCount,
  };
};

const buildSpotsCopy = (existing: string | undefined, capacity: RideCapacity): string | undefined => {
  if (existing && existing.trim().length > 0) {
    return existing;
  }

  const { totalSlots, reservedSlots, waitlistCount } = capacity;

  if (!totalSlots) {
    return undefined;
  }

  if (reservedSlots) {
    const base = `${reservedSlots}/${totalSlots} locked`;
    return waitlistCount ? `${base} • ${waitlistCount} waitlist` : base;
  }

  return `${totalSlots} slots total`;
};

export const enrichRideForDisplay = (ride: RideLike): RideDetails => {
  const metadata = {
    timezone: ride.metadata?.timezone ?? 'UTC',
    dateISO: ride.metadata?.dateISO ?? ride.dateISO ?? ride.startsAt ?? ride.meetupISO ?? '',
    meetupISO: ride.metadata?.meetupISO ?? ride.meetupISO ?? ride.startsAt ?? ride.metadata?.dateISO ?? '',
    createdISO: ride.metadata?.createdISO ?? ride.createdISO ?? new Date().toISOString(),
    updatedISO: ride.metadata?.updatedISO ?? ride.updatedISO,
  };

  const date = ride.date ?? formatDateDisplay(metadata.dateISO);
  const time = ride.time ?? formatTimeDisplay(metadata.meetupISO ?? metadata.dateISO);
  const intensity = normalizeIntensity(ride.intensity, ride.pace, ride.paceLabel);
  const distance =
    normalizeDistance(ride.distanceLabel ?? ride.distanceCode ?? ride.distance) ??
    ride.distance ??
    '';
  const capacity = normalizeCapacity(ride.capacity, ride.maxRiders);
  const spots = buildSpotsCopy(ride.spots ?? ride.spotsRaw, capacity);
  const summaryRaw = ride.summary ?? ride.tagline ?? ride.details?.notes ?? '';
  const summary = summaryRaw && summaryRaw.trim().length > 0 ? summaryRaw : 'Ride details coming soon';
  const routeRaw = ride.route ?? ride.meetLocation ?? ride.details?.meet ?? '';
  const route = routeRaw && routeRaw.trim().length > 0 ? routeRaw : 'Route details coming soon';
  const tags = Array.isArray(ride.tags) ? ride.tags : [];

  const owner = ride.owner ?? {
    id: 'ride-owner-placeholder',
    name: 'Crew lead pending',
    handle: '',
  };

  const details = ride.details ?? {
    meet: ride.meetLocation ?? route ?? 'Meetup details coming soon',
    support: 'Support crew to be announced',
    notes: summary,
  };

  const normalizedDetails = {
    ...details,
    meet: details.meet ?? ride.meetLocation ?? route ?? 'Meetup details coming soon',
    support: details.support ?? 'Support crew to be announced',
    notes: details.notes ?? summary,
    fuel: details.fuel,
    terrain: details.terrain,
    gear: details.gear,
  };

  return {
    ...ride,
    summary,
    route,
    date: date ?? ride.date,
    time: time ?? ride.time,
    intensity: intensity ?? ride.intensity,
    distance,
    spots,
    tags,
    capacity,
    metadata,
    owner,
    details: normalizedDetails,
  };
};

export const enrichRideCollection = (rides: RideLike[]): RideDetails[] => rides.map((ride) => enrichRideForDisplay(ride));
