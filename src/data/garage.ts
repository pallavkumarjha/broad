import type { GarageBike } from './profile';
import { userProfile } from './profile';

export type GarageServiceEntry = {
  id: string;
  title: string;
  dateISO: string;
  summary: string;
};

export type GarageUpcomingTask = {
  id: string;
  label: string;
};

export type GarageDocument = {
  id: string;
  title: string;
  status: 'valid' | 'expiring' | 'expired';
  updatedISO: string;
  expiresISO?: string;
  storage: string;
};

export type GarageDashboardData = {
  primaryBike: GarageBike | null;
  fleetBikes: GarageBike[];
  serviceHistory: GarageServiceEntry[];
  upcomingTasks: GarageUpcomingTask[];
  documents: GarageDocument[];
  workspaceNotes: string;
};

const profileGarage = userProfile.garage;
const primaryBikeSample: GarageBike | null =
  profileGarage.bikes.find((bike) => bike.id === profileGarage.primaryBikeId) ?? null;
const fleetBikesSample = profileGarage.bikes.filter(
  (bike) => bike.id !== profileGarage.primaryBikeId
);

export const garageDashboardData: GarageDashboardData = {
  primaryBike: primaryBikeSample,
  fleetBikes: fleetBikesSample,
  serviceHistory:
    primaryBikeSample?.service.history ?? [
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
      {
        id: 'svc-speed-2308',
        title: '4k km inspection',
        dateISO: '2023-08-22T09:20:00-04:00',
        summary: 'Engine diagnostics clear, brake fluid refresh, fastener torque sweep.',
      },
    ],
  upcomingTasks:
    primaryBikeSample?.service.nextChecklist.map((label, index) => ({
      id: `task-seed-${index}`,
      label,
    })) ?? [
      { id: 'task-front-pads', label: 'Swap front pads' },
      { id: 'task-throttle-sync', label: 'Sync throttle bodies' },
      { id: 'task-coolant', label: 'Refresh coolant' },
    ],
  documents: [
    {
      id: 'doc-insurance-twin',
      title: 'Insurance • Midnight Twin',
      status: 'valid',
      updatedISO: '2024-04-01T12:00:00-04:00',
      expiresISO: '2025-04-01T00:00:00-04:00',
      storage: 'iCloud Drive / Broad Garage / Insurance',
    },
    {
      id: 'doc-registration-twin',
      title: 'Registration • Midnight Twin',
      status: 'valid',
      updatedISO: '2024-03-15T09:10:00-04:00',
      expiresISO: '2025-03-15T00:00:00-04:00',
      storage: 'Glove box pouch • duplicate in Notion vault',
    },
    {
      id: 'doc-insurance-brutale',
      title: 'Insurance • Neon Apex',
      status: 'expiring',
      updatedISO: '2023-11-05T11:30:00-05:00',
      expiresISO: '2024-11-05T00:00:00-04:00',
      storage: 'Pending renewal — broker email flagged • Apple Notes reminder set',
    },
    {
      id: 'doc-track-waiver',
      title: 'Track waiver • Neon Apex',
      status: 'valid',
      updatedISO: '2024-04-22T08:15:00-04:00',
      storage: 'Notion / Garage / Track Days — digital signature on file',
    },
  ],
  workspaceNotes:
    'Detail kit staged for Thursday night. Torque wrenches recalibrated last week—log next check for September. Maintain 32F / 36R PSI before sunrise runs.',
};
