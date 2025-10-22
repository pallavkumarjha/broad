import { ApiService } from './api';
import type { RideDetails } from '../components/rides/types';
import { enrichRideForDisplay, type RideLike } from '../utils/rideDisplay';

export interface MeetupLocationPayload {
  latitude: number | null;
  longitude: number | null;
  address: string;
}

export interface CreateRidePayload {
  title: string;
  name: string;
  tagline: string;
  dateISO: string;
  meetupISO: string;
  meetLocation: string;
  startsAt: string;
  pace: string;
  distance: string;
  maxRiders: number;
  gearCallout: string;
  commSignals: string[];
  safetyChecks: string[];
  meetupLocation?: MeetupLocationPayload;
}

export type CreateRideResponse = RideDetails;

export interface GetMyRidesParams {
  status?: string;
  page?: number;
  limit?: number;
}

export interface MyRidesPagination {
  totalItems: number;
  page: number;
  limit: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface GetMyRidesResult {
  rides: RideDetails[];
  meta: MyRidesPagination;
}

type RawMyRidesResponse =
  | RideDetails[]
  | {
      items?: RideDetails[];
      rides?: RideDetails[];
      data?: RideDetails[];
      meta?: {
        totalItems?: number;
        total?: number;
        page?: number;
        currentPage?: number;
        limit?: number;
        perPage?: number;
        hasNextPage?: boolean;
        hasPreviousPage?: boolean;
      };
      total?: number;
      page?: number;
      limit?: number;
      hasNextPage?: boolean;
      hasPreviousPage?: boolean;
    };

export class RideService {
  static async createRide(payload: CreateRidePayload): Promise<CreateRideResponse> {
    const ride = await ApiService.post<CreateRideResponse>('api/rides', payload);
    return enrichRideForDisplay({
      ...ride,
      tagline: payload.tagline,
      meetLocation: payload.meetLocation,
      pace: payload.pace,
      distanceCode: payload.distance,
      maxRiders: payload.maxRiders,
      meetupISO: payload.meetupISO,
      dateISO: payload.dateISO,
      startsAt: payload.startsAt,
    } as RideLike);
  }

  /**
   * Fetch rides created by the authenticated user, normalizing disparate API shapes into a stable contract.
   */
  static async getMyRides(params: GetMyRidesParams = {}): Promise<GetMyRidesResult> {
    const searchParams = this.buildMyRideSearchParams(params);
    const response = await ApiService.get<RawMyRidesResponse>('api/rides/my-rides', searchParams);
    return this.normalizeMyRidesResponse(response);
  }

  private static buildMyRideSearchParams(
    params: GetMyRidesParams
  ): Record<string, string> | undefined {
    const searchParams: Record<string, string> = {};

    if (params.status) {
      searchParams.status = params.status;
    }

    if (typeof params.page === 'number' && Number.isFinite(params.page)) {
      searchParams.page = String(params.page);
    }

    if (typeof params.limit === 'number' && Number.isFinite(params.limit)) {
      searchParams.limit = String(params.limit);
    }

    return Object.keys(searchParams).length > 0 ? searchParams : undefined;
  }

  /**
   * Some environments return a bare array while others wrap pagination metadata.
   * This keeps the consumer-facing contract consistent.
   */
  private static normalizeMyRidesResponse(response: RawMyRidesResponse): GetMyRidesResult {
    if (Array.isArray(response)) {
      const enrichedRides = response.map((ride) => enrichRideForDisplay(ride));
      return {
        rides: enrichedRides,
        meta: {
          totalItems: response.length,
          page: 1,
          limit: response.length,
          hasNextPage: false,
          hasPreviousPage: false,
        },
      };
    }

    const rides = response.items ?? response.rides ?? response.data ?? [];
    const enrichedRides = rides.map((ride) => enrichRideForDisplay(ride));
    const metaSource = response.meta ?? {};
    const page = metaSource.page ?? metaSource.currentPage ?? response.page ?? 1;
    const limit = metaSource.limit ?? metaSource.perPage ?? response.limit ?? rides.length;
    const totalItems = metaSource.totalItems ?? metaSource.total ?? response.total ?? rides.length;
    const hasNextPage = metaSource.hasNextPage ?? response.hasNextPage ?? false;
    const hasPreviousPage =
      metaSource.hasPreviousPage ?? response.hasPreviousPage ?? (page > 1 && totalItems > 0);

    return {
      rides: enrichedRides,
      meta: {
        totalItems,
        page,
        limit,
        hasNextPage,
        hasPreviousPage,
      },
    };
  }
}
