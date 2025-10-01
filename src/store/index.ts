import { create } from 'zustand';
import { devtools } from 'zustand/middleware';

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
  
  // UI state
  ui: {
    isLoading: boolean;
    theme: 'light' | 'dark';
    activeScreen: string;
  };
  
  // Actions
  setUser: (user: Partial<AppState['user']>) => void;
  clearUser: () => void;
  setLoading: (loading: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setActiveScreen: (screen: string) => void;
}

// Create the store with devtools for debugging
export const useAppStore = create<AppState>()(
  devtools(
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
      ui: {
        isLoading: false,
        theme: 'light',
        activeScreen: 'Home',
      },
      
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
          },
          false,
          'clearUser'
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
    }),
    {
      name: 'app-store', // Store name for devtools
    }
  )
);

// Selectors for optimized re-renders
export const useUser = () => useAppStore((state) => state.user);
export const useUI = () => useAppStore((state) => state.ui);
export const useIsLoading = () => useAppStore((state) => state.ui.isLoading);
export const useTheme = () => useAppStore((state) => state.ui.theme);