# Broad - Lean Expo Boilerplate

A performance-optimized, cross-platform React Native boilerplate built with Expo, designed for rapid feature implementation.

## 🚀 Features

- **TypeScript** - Full type safety and better developer experience
- **Zustand** - Lightweight state management with devtools support
- **ky** - Modern HTTP client with built-in error handling
- **Responsive Design** - Cross-platform layout utilities and breakpoints
- **Theme System** - Light/dark mode support with comprehensive color palette
- **Performance Optimized** - Metro configuration and bundle optimizations
- **Cross-Platform** - iOS, Android, and Web support

## 📦 Project Structure

```
src/
├── components/
│   └── common/
│       └── Container.tsx      # Responsive container component
├── hooks/
│   └── useTheme.ts           # Theme context hook
├── services/
│   └── api.ts                # API utilities with ky
├── store/
│   └── index.ts              # Zustand store configuration
└── styles/
    ├── responsive.ts         # Responsive utilities and breakpoints
    └── theme.ts              # Theme system and color palette
```

## 🛠 Setup

1. **Install dependencies:**
   ```bash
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

## 🎨 Theme System

The app includes a comprehensive theme system with light and dark mode support:

```typescript
import { useTheme } from './src/hooks/useTheme';

const MyComponent = () => {
  const theme = useTheme();
  
  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <Text style={{ color: theme.colors.text }}>Hello World</Text>
    </View>
  );
};
```

## 🔄 State Management

Zustand provides lightweight state management with TypeScript support:

```typescript
import { useAppStore } from './src/store';

const MyComponent = () => {
  const { user, setUser, ui, setTheme } = useAppStore();
  
  // Toggle theme
  const toggleTheme = () => {
    setTheme(ui.theme === 'light' ? 'dark' : 'light');
  };
  
  return (
    // Your component JSX
  );
};
```

## 🌐 API Integration

Clean API handling with ky and automatic loading states:

```typescript
import { ApiService } from './src/services/api';

// GET request
const data = await ApiService.get('/users');

// POST request
const newUser = await ApiService.post('/users', { name: 'John' });

// Error handling is built-in
```

## 📱 Responsive Design

Responsive utilities for consistent cross-platform layouts:

```typescript
import { responsive, spacing, typography } from './src/styles/responsive';

const styles = StyleSheet.create({
  container: {
    padding: spacing.md,
    width: responsive.wp(90), // 90% of screen width
  },
  title: {
    fontSize: typography.h1,
    marginBottom: spacing.sm,
  },
});
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
EXPO_PUBLIC_API_URL=https://your-api-url.com
```

### Metro Configuration

The project includes optimized Metro configuration for:
- Faster builds with caching
- Bundle size optimization
- Tree shaking support
- SVG asset support

### App Configuration

Key configurations in `app.json`:
- Cross-platform support (iOS, Android, Web)
- Performance optimizations
- Automatic theme detection
- Security settings

## 🚀 Performance Features

- **New Architecture**: Enabled for better performance
- **Bundle Optimization**: Tree shaking and minification
- **Caching**: Metro caching for faster builds
- **Lazy Loading**: Ready for code splitting
- **Optimized Images**: Asset optimization pipeline

## 📋 Development Guidelines

1. **Components**: Use the `Container` component for consistent layouts
2. **Styling**: Leverage the theme system and responsive utilities
3. **State**: Use Zustand selectors for optimized re-renders
4. **API**: Use the `ApiService` class for all HTTP requests
5. **Types**: Maintain TypeScript strict mode compliance

## 🔄 Available Scripts

- `npm start` - Start Expo development server
- `npm run ios` - Run on iOS simulator
- `npm run android` - Run on Android emulator
- `npm run web` - Run in web browser
- `npm run build` - Build for production

## 📚 Dependencies

### Core Dependencies
- `expo` - Expo SDK
- `react-native` - React Native framework
- `typescript` - TypeScript support

### State Management
- `zustand` - Lightweight state management

### HTTP Client
- `ky` - Modern HTTP client

### UI & Styling
- `react-native-responsive-dimensions` - Responsive utilities

### Development
- `expo-router` - File-based routing (configured)

## 🤝 Contributing

1. Follow the existing code structure
2. Use TypeScript for all new files
3. Implement responsive design principles
4. Test on multiple platforms
5. Update documentation as needed

## 📄 License

This project is licensed under the MIT License.

---

**Ready to build something amazing!** 🎉

This boilerplate provides a solid foundation for rapid feature development while maintaining performance and code quality standards.