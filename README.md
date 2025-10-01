# Broad - Motorcycle Ride Sharing App

A premium motorcycle ride-sharing and community platform built with React Native and Expo. Broad connects motorcycle enthusiasts for organized group rides, featuring a sleek dark-themed UI inspired by motorcycle culture.

## 🏍️ App Overview

Broad is a comprehensive motorcycle ride-sharing application that allows riders to:
- **Create and join group rides** with detailed trip planning
- **Authenticate via phone number** with OTP verification
- **Browse curated motorcycle routes** and upcoming rides
- **Connect with the riding community** through crew features
- **Manage motorcycle garage** and maintenance tracking

## ✨ Key Features

### 🔐 Authentication System
- **Phone-based authentication** with international country code support
- **OTP verification** with 6-digit code input
- **Smooth onboarding flow** with welcome, login, and verification screens
- **Country picker modal** with 190+ countries supported

### 🏠 Home Dashboard
- **Multi-tab navigation** (Overview, Rides, Crew, Garage, Profile)
- **Upcoming rides display** with detailed ride information
- **User profile management** with logout functionality
- **Real-time ride status** and notifications

### 🚴 Ride Creation & Management
- **Comprehensive trip builder** with 4-step wizard:
  - **Basics**: Ride name, tagline, date, and meeting location
  - **Schedule**: Time windows and route planning
  - **Dynamics**: Pace, terrain, distance, and experience level
  - **Logistics**: Max riders, gear requirements, and safety protocols
- **Pre-filled ride templates** for quick setup
- **Route categorization** (Urban waterfront, Hudson twisties, Mountain passes, etc.)
- **Pace options** (Cruise, Group pace, Spirited)
- **Safety features** with communication signals and gear callouts

### 🎨 Design System
- **Premium motorcycle-themed UI** with dark/light mode support
- **Custom color palette** featuring motorcycle orange (#FF6B35) accents
- **Responsive design** optimized for all screen sizes
- **Smooth animations** and transitions throughout the app
- **Linear gradients** and blur effects for premium feel

## 🛠 Technical Architecture

### Core Technologies
- **React Native 0.81.4** - Cross-platform mobile framework
- **Expo SDK ~54.0** - Development platform and tooling
- **TypeScript** - Full type safety and developer experience
- **Zustand** - Lightweight state management with devtools
- **ky** - Modern HTTP client with built-in error handling

### UI & Styling
- **expo-linear-gradient** - Premium gradient effects
- **expo-blur** - Backdrop blur effects
- **react-native-responsive-dimensions** - Cross-platform responsive utilities
- **Custom theme system** with comprehensive color palette

### Project Structure

```
src/
├── components/
│   ├── auth/                 # Authentication screens
│   │   ├── WelcomeScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── OtpScreen.tsx
│   │   └── CountryPickerModal.tsx
│   ├── home/                 # Main app screens
│   │   ├── HomeScreen.tsx
│   │   └── HomeBottomNav.tsx
│   ├── rides/                # Ride management
│   │   └── CreateTripScreen.tsx
│   └── common/               # Reusable components
│       └── Container.tsx
├── hooks/
│   ├── useTheme.ts          # Theme context hook
│   └── usePhoneInput.ts     # Phone input validation
├── services/
│   └── api.ts               # HTTP client with auth
├── store/
│   └── index.ts             # Zustand store with user/UI state
├── styles/
│   ├── theme.ts             # Light/dark theme definitions
│   └── responsive.ts        # Responsive utilities
├── constants/
│   └── countryCodes.ts      # International phone codes
└── utils/
    └── phone.ts             # Phone number utilities
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Expo CLI (`npm install -g @expo/cli`)
- iOS Simulator (macOS) or Android Studio for device testing

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd Broad
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Run on specific platforms:**
   ```bash
   npm run ios     # iOS simulator
   npm run android # Android emulator
   npm run web     # Web browser
   ```

## 🎯 App Flow

### Authentication Flow
1. **Welcome Screen** - Brand introduction with "Get Started" CTA
2. **Login Screen** - Phone number input with country selection
3. **OTP Verification** - 6-digit code verification
4. **Home Dashboard** - Main app interface after authentication

### Main App Features
- **Overview Tab** - Dashboard with upcoming rides and notifications
- **Rides Tab** - Create new trips with comprehensive planning wizard
- **Crew Tab** - Community features (coming soon)
- **Garage Tab** - Motorcycle maintenance tracking (coming soon)
- **Profile Tab** - User settings and logout

## 🎨 Design System & Theming

### Color Palette
```typescript
// Primary motorcycle orange accent
accent: '#FF6B35'

// Dark theme backgrounds
background: '#0F0F0F'
surface: '#1C1C1C'

// Light theme backgrounds  
background: '#FAFBFC'
surface: '#FFFFFF'
```

### Theme Usage
```typescript
import { useTheme } from './src/hooks/useTheme';

const MyComponent = () => {
  const theme = useTheme();
  
  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.colors.text }}>Hello Rider</Text>
    </View>
  );
};
```

## 🔄 State Management

### Zustand Store Structure
```typescript
interface AppState {
  user: {
    id: string | null;
    name: string | null;
    email: string | null;
    phone: string | null;
    isAuthenticated: boolean;
  };
  ui: {
    isLoading: boolean;
    theme: 'light' | 'dark';
    activeScreen: string;
  };
}
```

### Usage Example
```typescript
import { useAppStore } from './src/store';

const MyComponent = () => {
  const { user, setUser, ui, setTheme } = useAppStore();
  
  const toggleTheme = () => {
    setTheme(ui.theme === 'light' ? 'dark' : 'light');
  };
  
  return (
    // Your component JSX
  );
};
```

## 🌐 API Integration

### HTTP Client with Authentication
```typescript
import { ApiService } from './src/services/api';

// GET request with auto-auth headers
const rides = await ApiService.get('/rides');

// POST request with data
const newRide = await ApiService.post('/rides', rideData);

// Error handling is built-in with retry logic
```

### API Configuration
- **Base URL**: Configurable via `EXPO_PUBLIC_API_URL` environment variable
- **Authentication**: Automatic Bearer token injection
- **Retry Logic**: Built-in retry for network failures
- **Error Handling**: Comprehensive error parsing and user feedback

## 📱 Responsive Design

### Screen Breakpoints
```typescript
import { responsive, spacing, typography } from './src/styles/responsive';

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    width: responsive.wp(90), // 90% of screen width
    height: responsive.hp(50), // 50% of screen height
  },
  title: {
    fontSize: typography.h1,
    marginBottom: spacing.sm,
  },
});
```

## 🔧 Configuration & Environment

### Environment Variables
Create a `.env` file in the root directory:
```env
EXPO_PUBLIC_API_URL=https://your-api-url.com
```

### App Configuration (app.json)
- **Cross-platform support** (iOS, Android, Web)
- **Performance optimizations** enabled
- **Automatic theme detection** based on system preferences
- **Security settings** for production builds

## 🚀 Performance Features

- **New Architecture**: React Native's new architecture enabled
- **Bundle Optimization**: Tree shaking and minification
- **Metro Caching**: Faster development builds
- **Lazy Loading**: Code splitting ready for large-scale features
- **Optimized Images**: Asset optimization pipeline
- **Smooth Animations**: Hardware-accelerated transitions

## 📋 Development Guidelines

### Code Standards
1. **TypeScript**: Maintain strict mode compliance
2. **Components**: Use functional components with hooks
3. **Styling**: Leverage the theme system and responsive utilities
4. **State**: Use Zustand selectors for optimized re-renders
5. **API**: Use the `ApiService` class for all HTTP requests
6. **Testing**: Write unit tests for business logic

### Component Architecture
- **Container Component**: Use for consistent layouts and theming
- **Screen Components**: Handle navigation and high-level state
- **Feature Components**: Encapsulate specific functionality
- **Common Components**: Reusable UI elements

## 🔄 Available Scripts

- `npm start` - Start Expo development server with QR code
- `npm run ios` - Run on iOS simulator (macOS only)
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser for testing

## 📚 Key Dependencies

### Production Dependencies
```json
{
  "expo": "~54.0.10",
  "react-native": "0.81.4",
  "typescript": "~5.9.2",
  "zustand": "^5.0.8",
  "ky": "^1.11.0",
  "expo-linear-gradient": "~15.0.7",
  "expo-blur": "^15.0.7",
  "react-native-responsive-dimensions": "^3.1.1"
}
```

### Development Features
- **Hot Reloading**: Instant code updates during development
- **TypeScript Support**: Full IntelliSense and type checking
- **Expo DevTools**: Comprehensive debugging and profiling
- **Cross-Platform Testing**: Test on multiple devices simultaneously

## 🤝 Contributing

1. **Fork the repository** and create a feature branch
2. **Follow existing code structure** and naming conventions
3. **Implement responsive design** principles for all UI changes
4. **Test on multiple platforms** (iOS, Android, Web)
5. **Update documentation** for new features or changes
6. **Submit pull request** with detailed description

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Ready to ride with the community!** 🏍️

Broad provides a comprehensive platform for motorcycle enthusiasts to connect, plan rides, and build lasting relationships within the riding community. The app combines premium design with robust functionality to deliver an exceptional user experience for riders of all levels.