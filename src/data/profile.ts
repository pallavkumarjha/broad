export type NotificationPreferences = {
  push: boolean;
  sms: boolean;
  email: boolean;
};

export type UserProfileStats = {
  completedRides: number;
  upcomingRides: number;
  createdRides: number;
  longestRideKm: number;
};

export type EmergencyContact = {
  name: string;
  relationship: string;
  phone: string;
};

export type MembershipDetails = {
  joinedISO: string;
  chapter: string;
  roles: string[];
};

export type UserPreferences = {
  pace: string;
  favoriteTerrain: string[];
  communicationChannels: string[];
  notifications: NotificationPreferences;
};

export type GarageBikeServiceEntry = {
  id: string;
  title: string;
  dateISO: string;
  summary: string;
};

export type GarageBikeService = {
  lastServiceISO: string;
  nextServiceISO: string;
  odometerAtServiceKm: number;
  focus: string[];
  nextChecklist: string[];
  history: GarageBikeServiceEntry[];
};

export type GarageBikeSetup = {
  tires: string;
  suspension: string;
  drivetrain: string;
  brakes: string;
};

export type GarageBike = {
  id: string;
  model: string;
  nickname?: string;
  year: number;
  category: string;
  colorway: string;
  mileageKm: number;
  plate: string;
  setup: GarageBikeSetup;
  service: GarageBikeService;
  mods: string[];
  highlights: string[];
};

export type GarageDocumentStatus = 'valid' | 'expiring' | 'expired';

export type GarageDocument = {
  id: string;
  title: string;
  category: string;
  updatedISO: string;
  expiresISO?: string;
  status: GarageDocumentStatus;
  storage: string;
};

export type GarageProfile = {
  primaryBikeId: string;
  backupBikeId: string;
  bikes: GarageBike[];
};

export type UserProfile = {
  id: string;
  fullName: string;
  preferredName: string;
  handle: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  homeBase: string;
  bio: string;
  badges: string[];
  focusTags: string[];
  stats: UserProfileStats;
  emergencyContact: EmergencyContact;
  membership: MembershipDetails;
  preferences: UserPreferences;
  garage: GarageProfile;
};

export const userProfile: UserProfile = {
  id: 'rider-nova-caldwell',
  fullName: 'Nova Caldwell',
  preferredName: 'Nova',
  handle: '@novacaldwell',
  email: 'nova@broadclub.io',
  phone: '+1 212 555 0199',
  avatarUrl: undefined,
  homeBase: 'Chelsea • New York City',
  bio: 'Lead scout for the Broad NYC crew. Sunrise routes, espresso stops, and keeping the pack dialed.',
  badges: ['Sunrise Scout', 'Crew Lead', 'Night Shift Navigator'],
  focusTags: ['Sunrise rollouts', 'Hudson climbs', 'Urban switchbacks'],
  stats: {
    completedRides: 48,
    upcomingRides: 3,
    createdRides: 6,
    longestRideKm: 236,
  },
  emergencyContact: {
    name: 'Jules Moreno',
    relationship: 'Crew mechanic',
    phone: '+1 917 555 0470',
  },
  membership: {
    joinedISO: '2022-08-14T10:12:00-04:00',
    chapter: 'Broad NYC',
    roles: ['Lead Scout', 'Route Curator'],
  },
  preferences: {
    pace: 'Group Pace',
    favoriteTerrain: ['Hudson Highlands', 'Coastal loops', 'Downtown night laps'],
    communicationChannels: ['WhatsApp broadcast', 'Signal channel', 'Email briefing'],
    notifications: {
      push: true,
      sms: true,
      email: false,
    },
  },
  garage: {
    primaryBikeId: 'bike-speed-twin-900',
    backupBikeId: 'bike-ducati-sled',
    bikes: [
      {
        id: 'bike-speed-twin-900',
        model: 'Triumph Speed Twin 900',
        nickname: 'Midnight Twin',
        year: 2023,
        category: 'Modern classic',
        colorway: 'Phantom Black / Storm Grey',
        mileageKm: 11840,
        plate: 'NYC • MOTO-970',
        setup: {
          tires: 'Pirelli Angel GT II • 32F / 36R PSI',
          suspension: 'Öhlins Street Twin kit • preload +2',
          drivetrain: 'X-ring 520 • 15/43 gearing',
          brakes: 'Brembo M50 • SBS Dual-Carbon pads',
        },
        service: {
          lastServiceISO: '2024-05-28T10:40:00-04:00',
          nextServiceISO: '2024-08-20T09:00:00-04:00',
          odometerAtServiceKm: 11200,
          focus: ['Valve check', 'Oil + filter', 'Chain clean & lube'],
          nextChecklist: [
            'Swap front pads',
            'Sync throttle bodies',
            'Refresh coolant',
          ],
          history: [
            {
              id: 'svc-speed-2405',
              title: '12k km major service',
              dateISO: '2024-05-28T10:40:00-04:00',
              summary:
                'Valve clearances inspected, oil/filter swap, chain service, brake bleed, ECU diagnostics clean.',
            },
            {
              id: 'svc-speed-2403',
              title: '8k km interim',
              dateISO: '2024-03-04T14:15:00-05:00',
              summary:
                'Installed Angel GT II set, new spark plugs, ECU map updated for slip-on.',
            },
            {
              id: 'svc-speed-2312',
              title: '6k km winter prep',
              dateISO: '2023-12-10T11:05:00-05:00',
              summary:
                'Heated grips retrofit, battery tender pigtail, corrosion protection across exposed hardware.',
            },
          ],
        },
        mods: [
          'Motone tail tidy + LED signals',
          'SC-Project SC1-R slip-on',
          'Triumph heated grips with ride-mode integration',
          'Quad Lock stem mount with wireless charging puck',
        ],
        highlights: [
          'Dual helmet comms docking in tail',
          'Tank bag power pass-through for cameras',
          'Custom seat pan finished in black Alcantara',
        ],
      },
      {
        id: 'bike-ducati-sled',
        model: 'Ducati Scrambler Desert Sled',
        nickname: 'Dust Runner',
        year: 2019,
        category: 'Adventure scrambler',
        colorway: 'White Mirage / Red frame',
        mileageKm: 8640,
        plate: 'NYC • SLD-411',
        setup: {
          tires: 'Pirelli Scorpion Rally STR • 30F / 34R PSI',
          suspension: 'K-Tech fork cartridges • Rally raid settings',
          drivetrain: '525 O-ring • 15/46 gearing',
          brakes: 'Brembo M4 monoblock • Galfer wave rotors',
        },
        service: {
          lastServiceISO: '2024-04-18T09:30:00-04:00',
          nextServiceISO: '2024-07-30T08:30:00-04:00',
          odometerAtServiceKm: 8200,
          focus: ['Fork oil refresh', 'Spoke tension check', 'Air filter swap'],
          nextChecklist: [
            'Inspect skid plate mounts',
            'Bleed rear brake',
            'Repack slip-on packing',
          ],
          history: [
            {
              id: 'svc-sled-2404',
              title: 'Fork service + terrain prep',
              dateISO: '2024-04-18T09:30:00-04:00',
              summary:
                'Fork oil, seals, and spoke tension reset; fresh air filter and map flash for low-end torque.',
            },
            {
              id: 'svc-sled-2401',
              title: 'Off-season refresh',
              dateISO: '2024-01-22T16:45:00-05:00',
              summary:
                'Installed new chain/sprockets, brake pads, and lubed cables; added handguard reinforcement.',
            },
          ],
        },
        mods: [
          'Termignoni high-mount exhaust',
          'Rizoma LED turn signals',
          'Outback Motortek crash bars',
          'Barkbusters Storm handguards',
        ],
        highlights: [
          'GPS tower with dual mount',
          'Auxbeam light pod wired to high beam',
          'Toolkit stored in left pannier with tire plugs',
        ],
      },
      {
        id: 'bike-brutale-rr',
        model: 'MV Agusta Brutale 800 RR',
        nickname: 'Neon Apex',
        year: 2021,
        category: 'Hyper naked',
        colorway: 'Matte Magma Red / Gloss Black',
        mileageKm: 4520,
        plate: 'NYC • APEX-88',
        setup: {
          tires: 'Pirelli Diablo Rosso IV • 31F / 33R PSI',
          suspension: 'Marzocchi fork • rebound -2 clicks',
          drivetrain: '525 chain • 16/41 gearing',
          brakes: 'Brembo Stylema • Motul RBF 700',
        },
        service: {
          lastServiceISO: '2024-02-12T13:20:00-05:00',
          nextServiceISO: '2024-09-05T11:00:00-04:00',
          odometerAtServiceKm: 4100,
          focus: ['ECU diagnostics', 'Brake fluid swap', 'Quickshifter calibration'],
          nextChecklist: [
            'Inspect steering head bearings',
            'Check wheel alignment',
            'Upload latest ECU firmware',
          ],
          history: [
            {
              id: 'svc-rr-2402',
              title: 'Dynamic calibration',
              dateISO: '2024-02-12T13:20:00-05:00',
              summary:
                'Brake fluid flush with RBF 700, recalibrated quickshifter and wheelie control thresholds.',
            },
            {
              id: 'svc-rr-2310',
              title: 'Track prep pack',
              dateISO: '2023-10-05T09:05:00-04:00',
              summary:
                'Installed Rosso IV tires, safety wired drain bolt, refreshed coolant, race brake pads.',
            },
          ],
        },
        mods: [
          'SC-Project S1 exhaust',
          'CNC Racing rearsets',
          'Evotech radiator guard',
          'Integrated LED tail unit',
        ],
        highlights: [
          'Track mode quick toggle on left switch',
          'Front and rear GoPro mounts with remote trigger',
          'Battery tender routed to tail for easy access',
        ],
      },
    ],
  },
};

export type ProfileHeaderStats = {
  label: string;
  value: string;
};

export const profileHeaderStats: ProfileHeaderStats[] = [
  {
    label: 'Completed',
    value: userProfile.stats.completedRides.toString(),
  },
  {
    label: 'Upcoming',
    value: userProfile.stats.upcomingRides.toString(),
  },
  {
    label: 'Created',
    value: userProfile.stats.createdRides.toString(),
  },
];
