export type RideCategory = 'upcoming' | 'nearby' | 'created';

export type RideStatus = 'confirmed' | 'waitlisted' | 'draft' | 'published';

export type RideOwner = {
  id: string;
  name: string;
  handle: string;
  avatarUrl?: string;
};

export type RideCapacity = {
  totalSlots: number;
  reservedSlots: number;
  waitlistCount?: number;
};

export type RideMetadata = {
  timezone: string;
  dateISO: string;
  meetupISO: string;
  createdISO: string;
  updatedISO?: string;
};

export type RideMetrics = {
  distanceKm: number;
  estimatedDurationMinutes: number;
  elevationGainM?: number;
};

export type RideDetails = {
  id: string;
  slug: string;
  name: string;
  summary: string;
  category: RideCategory;
  status: RideStatus;
  date?: string;
  time?: string;
  start?: string;
  route: string;
  distance: string;
  intensity?: string;
  vibe?: string;
  spots?: string;
  tags: string[];
  owner: RideOwner;
  capacity: RideCapacity;
  metadata: RideMetadata;
  metrics?: RideMetrics;
  details: {
    meet: string;
    support: string;
    fuel?: string;
    terrain?: string;
    notes: string;
    gear?: string;
  };
};
