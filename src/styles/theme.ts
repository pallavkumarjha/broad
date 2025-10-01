// Design system colors from design.json
const colors = {
  // Primary colors - Premium black theme
  primary: {
    main: '#1A1A1A',
    light: '#2D2D2D',
    dark: '#0D0D0D',
  },
  
  // Accent colors - Motorcycle orange
  accent: {
    main: '#FF6B35',
    light: '#FF8A5C',
    dark: '#E55A2B',
  },
  
  // Neutral colors
  neutral: {
    white: '#FFFFFF',
    gray100: '#F8F9FA',
    gray200: '#E9ECEF',
    gray300: '#DEE2E6',
    gray400: '#CED4DA',
    gray500: '#ADB5BD',
    gray600: '#6C757D',
    gray700: '#495057',
    gray800: '#343A40',
    gray900: '#212529',
    black: '#000000',
  },
  
  // Background colors
  background: {
    light: '#FAFBFC',
    dark: '#0F0F0F',
    surface: '#FFFFFF',
    surfaceDark: '#1C1C1C',
  },
  
  // Text colors
  text: {
    primary: '#1A1A1A',
    secondary: '#6C757D',
    muted: '#ADB5BD',
    inverse: '#FFFFFF',
    accent: '#FF6B35',
  },
  
  // State colors
  states: {
    success: '#28A745',
    warning: '#FFC107',
    error: '#DC3545',
    info: '#17A2B8',
  },
  
  // Motorcycle-inspired colors
  motorcycle: {
    chrome: '#C0C0C0',
    leather: '#8B4513',
    rubber: '#2F2F2F',
    metal: '#708090',
  },
};

// Light theme
export const lightTheme = {
  colors: {
    // Background colors
    background: colors.background.light,
    surface: colors.background.surface,
    surfaceVariant: colors.neutral.gray100,
    
    // Text colors
    text: colors.text.primary,
    textSecondary: colors.text.secondary,
    textTertiary: colors.text.muted,
    
    // Primary colors
    primary: colors.primary.main,
    primaryLight: colors.primary.light,
    primaryDark: colors.primary.dark,
    
    // Accent colors
    accent: colors.accent.main,
    accentLight: colors.accent.light,
    accentDark: colors.accent.dark,
    
    // Status colors
    success: colors.states.success,
    successLight: colors.neutral.gray100,
    warning: colors.states.warning,
    warningLight: colors.neutral.gray100,
    error: colors.states.error,
    errorLight: colors.neutral.gray100,
    
    // Border colors
    border: colors.neutral.gray300,
    borderLight: colors.neutral.gray200,
    borderDark: colors.neutral.gray400,
    
    // Interactive colors
    interactive: colors.primary.main,
    interactiveHover: colors.primary.dark,
    interactivePressed: colors.primary.dark,
    interactiveDisabled: colors.neutral.gray400,
    
    // Overlay colors
    overlay: 'rgba(0, 0, 0, 0.5)',
    overlayLight: 'rgba(0, 0, 0, 0.2)',
    
    // Motorcycle-inspired colors
    chrome: colors.motorcycle.chrome,
    leather: colors.motorcycle.leather,
    rubber: colors.motorcycle.rubber,
    metal: colors.motorcycle.metal,
  },
  isDark: false,
};

// Dark theme
export const darkTheme = {
  colors: {
    // Background colors
    background: colors.background.dark,
    surface: colors.background.surfaceDark,
    surfaceVariant: colors.neutral.gray800,
    
    // Text colors
    text: colors.text.inverse,
    textSecondary: colors.neutral.gray400,
    textTertiary: colors.neutral.gray500,
    
    // Primary colors
    primary: colors.primary.light,
    primaryLight: colors.primary.main,
    primaryDark: colors.primary.dark,
    
    // Accent colors
    accent: colors.accent.main,
    accentLight: colors.accent.light,
    accentDark: colors.accent.dark,
    
    // Status colors
    success: colors.states.success,
    successLight: colors.neutral.gray800,
    warning: colors.states.warning,
    warningLight: colors.neutral.gray800,
    error: colors.states.error,
    errorLight: colors.neutral.gray800,
    
    // Border colors
    border: colors.neutral.gray600,
    borderLight: colors.neutral.gray700,
    borderDark: colors.neutral.gray500,
    
    // Interactive colors
    interactive: colors.accent.main,
    interactiveHover: colors.accent.light,
    interactivePressed: colors.accent.dark,
    interactiveDisabled: colors.neutral.gray600,
    
    // Overlay colors
    overlay: 'rgba(0, 0, 0, 0.7)',
    overlayLight: 'rgba(0, 0, 0, 0.4)',
    
    // Motorcycle-inspired colors
    chrome: colors.motorcycle.chrome,
    leather: colors.motorcycle.leather,
    rubber: colors.motorcycle.rubber,
    metal: colors.motorcycle.metal,
  },
  isDark: true,
};

// Theme type
export type Theme = typeof lightTheme;

// Default theme
export const defaultTheme = lightTheme;

// Theme context helper
export const getTheme = (isDark: boolean): Theme => {
  return isDark ? darkTheme : lightTheme;
};