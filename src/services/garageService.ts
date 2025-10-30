import { ApiService, api } from './api';
import type {
  GarageDashboardData,
  GarageDocument,
  GarageServiceEntry,
  GarageUpcomingTask,
} from '../data/garage';
import type { GarageBike } from '../data/profile';

export type GarageDashboardResponse = (GarageDashboardData & {
  message?: string | null;
}) | null;

export interface UpdatePrimaryBikePayload {
  id: string;
  nickname?: string | null;
  model?: string;
  year?: number;
  category?: string;
  colorway?: string;
  mileageKm?: number;
  plate?: string;
  service?: {
    lastServiceISO?: string;
    nextServiceISO?: string;
    odometerAtServiceKm?: number;
    focus?: string[];
    nextChecklist?: string[];
  };
}

export interface CreateBikePayload {
  model: string;
  nickname?: string | null;
  year?: number;
  category?: string;
  colorway?: string;
  mileageKm?: number;
  plate?: string;
  service?: UpdatePrimaryBikePayload['service'];
  mods?: GarageBike['mods'];
  highlights?: GarageBike['highlights'];
  setup?: GarageBike['setup'];
  isPrimary?: boolean;
}

export type UpdateBikePayload = Partial<CreateBikePayload> & {
  isPrimary?: boolean;
};

export type ServiceEntryPayload = Pick<GarageServiceEntry, 'title' | 'dateISO'> & {
  summary?: string;
};

export interface TaskPayload {
  label: string;
  status?: string;
  dueISO?: string | null;
}

export type DocumentPayload = Pick<GarageDocument, 'title' | 'status' | 'updatedISO'> & {
  expiresISO?: string | null;
  storage?: string;
};

export interface WorkspaceNotesResponse {
  content: string;
}

export interface UpdateWorkspaceNotesPayload {
  content: string;
}

export interface CreateGaragePayload {
  label?: string;
}

export interface UpdateGaragePayload {
  label?: string;
}

export interface GarageStatusResponse {
  success: boolean;
  data?: {
    found: boolean;
    garageId: string | null;
  };
  error?: {
    code?: string;
    message?: string;
  };
}

export interface GarageDetailsResponse {
  success: boolean;
  data?: (GarageDashboardData & {
    found?: boolean;
    garageId?: string | null;
    ownerId?: string | null;
  }) | null;
  error?: {
    code?: string;
    message?: string;
  };
}

export interface CreateGarageResponse {
  success: boolean;
  data?: {
    garageId: string;
  };
  error?: {
    code?: string;
    message?: string;
  };
}

export class GarageService {
  static getDashboard(): Promise<GarageDashboardResponse> {
    return ApiService.get<GarageDashboardResponse>('api/garage');
  }

  static async getStatus(): Promise<GarageStatusResponse> {
    return api.get('api/garage/status').json<GarageStatusResponse>();
  }

  static async createGarage(payload: CreateGaragePayload = {}): Promise<CreateGarageResponse> {
    return api.post('api/garage/create', { json: payload }).json<CreateGarageResponse>();
  }

  static async getGarageDetails(garageId: string): Promise<GarageDetailsResponse> {
    return api.get(`api/garage/${garageId}`).json<GarageDetailsResponse>();
  }

  static updateGarage(payload: UpdateGaragePayload): Promise<GarageDashboardResponse> {
    return ApiService.put<GarageDashboardResponse>('api/garage', payload);
  }

  static updatePrimaryBike(payload: UpdatePrimaryBikePayload): Promise<GarageBike> {
    return ApiService.put<GarageBike>('api/garage/primary-bike', payload);
  }

  static createBike(payload: CreateBikePayload): Promise<GarageBike> {
    return ApiService.post<GarageBike>('api/garage/bikes', payload);
  }

  static updateBike(bikeId: string, payload: UpdateBikePayload): Promise<GarageBike> {
    return ApiService.put<GarageBike>(`api/garage/bikes/${bikeId}`, payload);
  }

  static deleteBike(bikeId: string): Promise<void> {
    return ApiService.delete<void>(`api/garage/bikes/${bikeId}`);
  }

  static createServiceEntry(bikeId: string, payload: ServiceEntryPayload): Promise<GarageServiceEntry> {
    return ApiService.post<GarageServiceEntry>(
      `api/garage/bikes/${bikeId}/service-history`,
      payload
    );
  }

  static updateServiceEntry(
    bikeId: string,
    entryId: string,
    payload: ServiceEntryPayload
  ): Promise<GarageServiceEntry> {
    return ApiService.put<GarageServiceEntry>(
      `api/garage/bikes/${bikeId}/service-history/${entryId}`,
      payload
    );
  }

  static deleteServiceEntry(bikeId: string, entryId: string): Promise<void> {
    return ApiService.delete<void>(
      `api/garage/bikes/${bikeId}/service-history/${entryId}`
    );
  }

  static createTask(bikeId: string, payload: TaskPayload): Promise<GarageUpcomingTask> {
    return ApiService.post<GarageUpcomingTask>(`api/garage/bikes/${bikeId}/tasks`, payload);
  }

  static updateTask(
    bikeId: string,
    taskId: string,
    payload: TaskPayload
  ): Promise<GarageUpcomingTask> {
    return ApiService.put<GarageUpcomingTask>(
      `api/garage/bikes/${bikeId}/tasks/${taskId}`,
      payload
    );
  }

  static deleteTask(bikeId: string, taskId: string): Promise<void> {
    return ApiService.delete<void>(`api/garage/bikes/${bikeId}/tasks/${taskId}`);
  }

  static createDocument(bikeId: string, payload: DocumentPayload): Promise<GarageDocument> {
    return ApiService.post<GarageDocument>(
      `api/garage/bikes/${bikeId}/documents`,
      payload
    );
  }

  static updateDocument(
    bikeId: string,
    documentId: string,
    payload: DocumentPayload
  ): Promise<GarageDocument> {
    return ApiService.put<GarageDocument>(
      `api/garage/bikes/${bikeId}/documents/${documentId}`,
      payload
    );
  }

  static deleteDocument(bikeId: string, documentId: string): Promise<void> {
    return ApiService.delete<void>(
      `api/garage/bikes/${bikeId}/documents/${documentId}`
    );
  }

  static getWorkspaceNotes(): Promise<WorkspaceNotesResponse> {
    return ApiService.get<WorkspaceNotesResponse>('api/garage/workspace-notes');
  }

  static updateWorkspaceNotes(payload: UpdateWorkspaceNotesPayload): Promise<WorkspaceNotesResponse> {
    return ApiService.put<WorkspaceNotesResponse>('api/garage/workspace-notes', payload);
  }
}
