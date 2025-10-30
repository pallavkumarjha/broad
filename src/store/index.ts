import { create } from 'zustand';
import { devtools, persist, createJSONStorage } from 'zustand/middleware.js';
import { userProfile } from '../data/profile';
import { rideCollections } from '../data/rides';
import { garageDashboardData } from '../data/garage';
import type { UserProfile } from '../data/profile';
import type { RideDetails } from '../components/rides/types';
import type { GarageDashboardData } from '../data/garage';
import type { GetMyRidesResult, MyRidesPagination } from '../services/rideService';
import { enrichRideCollection } from '../utils/rideDisplay';
import { getPersistStorage } from '../utils/persistStorage';

// Define the app state interface
interface AppState {
  // User state
  user: {
    id: string | null;
    name: string | null;
    email: string | null;
    phone: string | null;
    avatar: string | null;
    isAuthenticated: boolean;
  };
  profile: UserProfile;
  rides: {
    upcoming: RideDetails[];
    nearby: RideDetails[];
    created: RideDetails[];
    featuredUpcoming: RideDetails;
  };
  myRides: {
    items: RideDetails[];
    meta: MyRidesPagination | null;
    lastFetchedAt: string | null;
  };
  garageDashboard: GarageDashboardData | null;
  
  // UI state
  ui: {
    isLoading: boolean;
    theme: 'light' | 'dark';
    activeScreen: string;
  };

  // Auth session snapshot
  authSession: AuthVerificationData | null;
  
  // Actions
  setUser: (user: Partial<AppState['user']>) => void;
  clearUser: () => void;
  setProfile: (profile: UserProfile) => void;
  setRideCollections: (rides: AppState['rides']) => void;
  setMyRides: (payload: GetMyRidesResult) => void;
  setGarageDashboard: (dashboard: GarageDashboardData | null) => void;
  updateGarageDashboard: (
    updater: (current: GarageDashboardData) => GarageDashboardData
  ) => void;
  setLoading: (loading: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setActiveScreen: (screen: string) => void;
  setAuthSession: (session: AuthVerificationData | null) => void;
}

interface AuthVerificationData {
  user: {
    id: string;
    phone: string | null;
    email: string | null;
  };
  profile: {
    id: string;
    handle: string | null;
    display_name: string | null;
    bio: string | null;
    avatar_url: string | null;
    country_code: string | null;
    phone_number: string | null;
    expo_push_token: string | null;
    role: string | null;
    created_at: string | null;
    updated_at: string | null;
  };
  session: {
    access_token: string;
    refresh_token: string;
    expires_at: number;
  };
  isNewUser: boolean;
}

// Create the store with devtools for debugging
export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
      // Initial state
      user: {
        id: null,
        name: null,
        email: null,
        phone: null,
        avatar: null,
        isAuthenticated: false,
      },
      profile: userProfile,
      rides: rideCollections,
      myRides: {
        items: rideCollections.created,
        meta: {
          totalItems: rideCollections.created.length,
          page: 1,
          limit: Math.max(rideCollections.created.length, 1),
          hasNextPage: false,
          hasPreviousPage: false,
        },
        lastFetchedAt: null,
      },
      garageDashboard: garageDashboardData,
      ui: {
        isLoading: false,
        theme: 'light',
        activeScreen: 'Home',
      },
      authSession: null,
      
      // Actions
      setUser: (userData) =>
        set(
          (state) => ({
            user: { ...state.user, ...userData, isAuthenticated: true },
          }),
          false,
          'setUser'
        ),
      
      clearUser: () =>
        set(
          {
            user: {
              id: null,
              name: null,
              email: null,
              phone: null,
              avatar: null,
              isAuthenticated: false,
            },
            profile: userProfile,
            rides: rideCollections,
            garageDashboard: garageDashboardData,
            authSession: null,
          },
          false,
          'clearUser'
        ),
      setProfile: (profileData) =>
        set(
          {
            profile: profileData,
          },
          false,
          'setProfile'
        ),
      setRideCollections: (rideData) =>
        set(
          {
            rides: {
              upcoming: enrichRideCollection(rideData.upcoming),
              nearby: enrichRideCollection(rideData.nearby),
              created: enrichRideCollection(rideData.created),
              featuredUpcoming: enrichRideCollection([rideData.featuredUpcoming])[0],
            },
          },
          false,
          'setRideCollections'
        ),
      setMyRides: (payload) =>
        set(
          (state) => {
            const enriched = enrichRideCollection(payload.rides);
            return {
              myRides: {
                items: enriched,
                meta: payload.meta,
                lastFetchedAt: new Date().toISOString(),
              },
              rides: {
                ...state.rides,
                created: enriched,
              },
            };
          },
          false,
          'setMyRides'
        ),
      setGarageDashboard: (dashboardData) =>
        set(
          {
            garageDashboard: dashboardData,
          },
          false,
          'setGarageDashboard'
        ),
      updateGarageDashboard: (updater) =>
        set(
          (state) => ({
            garageDashboard: state.garageDashboard
              ? updater(state.garageDashboard)
              : state.garageDashboard,
          }),
          false,
          'updateGarageDashboard'
        ),
      
      setLoading: (loading) =>
        set(
          (state) => ({
            ui: { ...state.ui, isLoading: loading },
          }),
          false,
          'setLoading'
        ),
      
      setTheme: (theme) =>
        set(
          (state) => ({
            ui: { ...state.ui, theme },
          }),
          false,
          'setTheme'
        ),
      
      setActiveScreen: (screen) =>
        set(
          (state) => ({
            ui: { ...state.ui, activeScreen: screen },
          }),
          false,
          'setActiveScreen'
        ),
      setAuthSession: (session) =>
        set(
          {
            authSession: session,
          },
          false,
          'setAuthSession'
        ),
      }),
      {
        name: 'app-store',
        partialize: (state) => ({
          user: state.user,
          authSession: state.authSession,
          profile: state.profile,
          ui: state.ui,
        }),
        storage: createJSONStorage(() => getPersistStorage()),
      }
    ),
    {
      name: 'app-store',
    }
  )
);

// Selectors for optimized re-renders
export const useUser = () => useAppStore((state) => state.user);
export const useUI = () => useAppStore((state) => state.ui);
export const useIsLoading = () => useAppStore((state) => state.ui.isLoading);
export const useTheme = () => useAppStore((state) => state.ui.theme);
export const useProfile = () => useAppStore((state) => state.profile);
export const useRideCollections = () => useAppStore((state) => state.rides);
export const useMyRides = () => useAppStore((state) => state.myRides);
export const useGarageDashboard = () =>
  useAppStore((state) => state.garageDashboard);
export const useAuthSession = () => useAppStore((state) => state.authSession);
export type { AuthVerificationData };
