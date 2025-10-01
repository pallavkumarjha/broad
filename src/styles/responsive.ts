import { Dimensions, PixelRatio } from 'react-native';
import {
  responsiveWidth,
  responsiveHeight,
} from 'react-native-responsive-dimensions';

const wp = responsiveWidth;
const hp = responsiveHeight;

// Get device dimensions
const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Device type detection
export const isTablet = SCREEN_WIDTH >= 768;
export const isSmallDevice = SCREEN_WIDTH < 375;
export const isLargeDevice = SCREEN_WIDTH >= 414;

// Responsive dimensions
export const responsive = {
  // Width percentages
  wp: (percentage: number) => wp(percentage),
  
  // Height percentages
  hp: (percentage: number) => hp(percentage),
  
  // Font scaling
  fontSize: (size: number) => {
    const scale = SCREEN_WIDTH / 375; // Base on iPhone X width
    const newSize = size * scale;
    
    if (isTablet) {
      return Math.max(newSize * 0.9, size * 0.8);
    }
    
    return Math.max(newSize, size * 0.8);
  },
  
  // Spacing
  spacing: (size: number) => {
    const scale = Math.min(SCREEN_WIDTH / 375, 1.2);
    return size * scale;
  },
  
  // Icon sizes
  iconSize: (size: number) => {
    if (isTablet) return size * 1.2;
    if (isSmallDevice) return size * 0.9;
    return size;
  },
};

// Breakpoints
export const breakpoints = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
};

// Common spacing values
export const spacing = {
  xs: responsive.spacing(4),
  sm: responsive.spacing(8),
  md: responsive.spacing(16),
  lg: responsive.spacing(24),
  xl: responsive.spacing(32),
  xxl: responsive.spacing(48),
};

// Typography scale
export const typography = {
  h1: responsive.fontSize(32),
  h2: responsive.fontSize(28),
  h3: responsive.fontSize(24),
  h4: responsive.fontSize(20),
  h5: responsive.fontSize(18),
  h6: responsive.fontSize(16),
  body: responsive.fontSize(14),
  caption: responsive.fontSize(12),
  small: responsive.fontSize(10),
};

// Common dimensions
export const dimensions = {
  screenWidth: SCREEN_WIDTH,
  screenHeight: SCREEN_HEIGHT,
  headerHeight: responsive.hp(8),
  tabBarHeight: responsive.hp(10),
  buttonHeight: responsive.hp(6),
  inputHeight: responsive.hp(6),
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    full: 9999,
  },
};

// Shadow presets
export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.18,
    shadowRadius: 1.0,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.23,
    shadowRadius: 2.62,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.30,
    shadowRadius: 4.65,
    elevation: 8,
  },
};

// Utility functions
export const getResponsiveValue = (
  small: number,
  medium: number,
  large: number
) => {
  if (isSmallDevice) return small;
  if (isTablet) return large;
  return medium;
};

export const getDeviceType = () => {
  if (isTablet) return 'tablet';
  if (isSmallDevice) return 'small';
  if (isLargeDevice) return 'large';
  return 'medium';
};