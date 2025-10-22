import { ApiService } from './api';

export interface GarageDashboardDTO {
  garageId: string;
  primaryBikeId?: string | null;
  backupBikeId?: string | null;
  motorcycles: any[];
  serviceHistory: { id: string; title: string; date: string; summary?: string }[];
  upcomingTasks: { id: string; label: string }[];
  documents: { id: string; title: string; status: string; updatedOn: string; expiryDate?: string | null; storage: string }[];
  workspaceNotes: string;
}

export const GarageAPI = {
  async listMyGarages() {
    return ApiService.get<{ garages: any[] }>('api/garages');
  },

  async createGarage(payload: any) {
    return ApiService.post<{ garage: any }>('api/garages', payload);
  },

  async getDashboard(garageId: string) {
    return ApiService.get<GarageDashboardDTO>(`api/garages/${garageId}/dashboard`);
  },

  async getNotes(garageId: string) {
    return ApiService.get<{ workspaceNotes: string }>(`api/garages/${garageId}/notes`);
  },

  async updateNotes(garageId: string, workspaceNotes: string) {
    return ApiService.put<{ workspaceNotes: string }>(`api/garages/${garageId}/notes`, { workspaceNotes });
  },

  // Tasks
  async addTask(garageId: string, label: string) {
    return ApiService.post<{ task: any }>(`api/garages/${garageId}/tasks`, { label });
  },
  async updateTask(taskId: string, label: string) {
    return ApiService.put<{ task: any }>(`api/garages/tasks/${taskId}`, { label });
  },
  async deleteTask(taskId: string) {
    return ApiService.delete<void>(`api/garages/tasks/${taskId}`);
  },

  // Documents
  async addDocument(garageId: string, doc: any) {
    return ApiService.post<{ document: any }>(`api/garages/${garageId}/documents`, doc);
  },
  async updateDocument(docId: string, doc: any) {
    return ApiService.put<{ document: any }>(`api/garages/documents/${docId}`, doc);
  },
  async deleteDocument(docId: string) {
    return ApiService.delete<void>(`api/garages/documents/${docId}`);
  },

  // Motorcycles
  async listMotorcycles(garageId: string) {
    return ApiService.get<{ motorcycles: any[] }>(`api/garages/${garageId}/motorcycles`);
  },
  async createMotorcycle(garageId: string, payload: any) {
    return ApiService.post<{ motorcycle: any }>(`api/garages/${garageId}/motorcycles`, payload);
  },
  async updateMotorcycle(motorcycleId: string, payload: any) {
    return ApiService.put<{ motorcycle: any }>(`api/garages/motorcycles/${motorcycleId}`, payload);
  },
  async updateOdometer(motorcycleId: string, odometer_km: number) {
    return ApiService.patch<{ motorcycle: any }>(`api/garages/motorcycles/${motorcycleId}/odometer`, { odometer_km });
  },
  async deleteMotorcycle(motorcycleId: string) {
    return ApiService.delete<{ motorcycle: any }>(`api/garages/motorcycles/${motorcycleId}`);
  },

  async setPrimaryBike(garageId: string, motorcycleId: string | null) {
    return ApiService.patch<{ garage: any }>(`api/garages/${garageId}/primary-bike`, { motorcycleId });
  },
  async setBackupBike(garageId: string, motorcycleId: string | null) {
    return ApiService.patch<{ garage: any }>(`api/garages/${garageId}/backup-bike`, { motorcycleId });
  },
};
