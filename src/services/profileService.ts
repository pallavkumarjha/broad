import { ApiService } from './api';
import { UserProfile } from '../data/profile';

export interface UpdateProfileRequest {
  fullName?: string;
  homeBase?: string;
  bio?: string;
}

// API response format from backend profile endpoints
interface ApiProfileResponse {
  id: string;
  displayName?: string | null;
  handle?: string | null;
  bio?: string | null;
  avatarUrl?: string | null;
  phoneNumber?: string | null;
  countryCode?: string | null;
  expoPushToken?: string | null;
  role?: string | null;
  isAvailable?: boolean | null;
  latitude?: number | null;
  longitude?: number | null;
  createdAt?: string | null;
  updatedAt?: string | null;
}

// API request format based on backend specification
interface ApiUpdateProfileRequest {
  displayName?: string;
  bio?: string;
  handle?: string;
}

export class ProfileService {
  private static normalizeProfileResponse(
    apiProfile: ApiProfileResponse | undefined
  ): Partial<UserProfile> {
    if (!apiProfile) {
      return {};
    }

    const normalized: Partial<UserProfile> = {
      id: apiProfile.id,
    };

    if (apiProfile.displayName) {
      normalized.fullName = apiProfile.displayName;
      normalized.preferredName = apiProfile.displayName.split(' ')[0] ?? apiProfile.displayName;
    }

    if (apiProfile.handle) {
      normalized.handle = apiProfile.handle;
    }

    if (apiProfile.bio !== undefined && apiProfile.bio !== null) {
      normalized.bio = apiProfile.bio;
    }

    if (apiProfile.avatarUrl !== undefined) {
      normalized.avatarUrl = apiProfile.avatarUrl ?? undefined;
    }

    if (apiProfile.phoneNumber) {
      normalized.phone = apiProfile.phoneNumber;
    }

    return normalized;
  }

  /**
   * Update user profile
   * @param userId - The user ID
   * @param updates - The profile fields to update
   * @returns Partial<UserProfile> - Updated fields returned by the API
   */
  static async updateProfile(userId: string, updates: UpdateProfileRequest): Promise<Partial<UserProfile>> {
    // Map our form fields to API expected format
    const apiRequest: ApiUpdateProfileRequest = {};
    
    if (updates.fullName !== undefined) {
      apiRequest.displayName = updates.fullName;
    }
    
    if (updates.bio !== undefined) {
      apiRequest.bio = updates.bio;
    }
    
    // Note: homeBase is not supported by the API, so we don't include it
    
    const response = await ApiService.patch<ApiProfileResponse>(`api/profiles/${userId}`, apiRequest);
    return this.normalizeProfileResponse(response);
  }

  /**
   * Get user profile
   * @param userId - The user ID
   * @returns Partial<UserProfile> - Mapped profile fields from the API
   */
  static async getProfile(userId: string): Promise<Partial<UserProfile>> {
    const response = await ApiService.get<ApiProfileResponse>(`api/profiles/${userId}`);
    return this.normalizeProfileResponse(response);
  }
}
