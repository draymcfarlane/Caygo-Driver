# Caygo Driver App 🚗

The driver-side application for the Caygo transportation platform, supporting both Bus Drivers and Taxi Drivers.

## 📋 Overview

This is a professional React Native app built with Expo Router, designed to match the architecture and design patterns of the main Caygo passenger app. The template provides a solid foundation for building a complete driver application with authentication, trip management, and earnings tracking.

## ✨ Features

### Current Implementation

- ✅ **Authentication System**
  - Secure login with token-based authentication
  - Protected routes with automatic redirection
  - Secure token storage

- ✅ **Dashboard**
  - Driver profile with role-based theming
  - Online/offline status toggle
  - Quick stats (trips, earnings)
  - Quick action menu

- ✅ **Design System**
  - Role-based theming (Bus/Taxi drivers)
  - Responsive utilities for all screen sizes
  - Reusable component library
  - Consistent styling with theme tokens

- ✅ **Type Safety**
  - Complete TypeScript type definitions
  - Type-safe API client
  - Strongly typed components

### Ready to Implement

- 🔄 **Trip Management** - Accept/reject/complete trips
- 🗺️ **Map Integration** - Real-time location tracking and navigation
- 💰 **Earnings** - Detailed earnings breakdown and history
- 👤 **Profile** - Edit profile and vehicle information
- 🔔 **Notifications** - Push notifications for trip requests
- 📊 **Statistics** - Performance metrics and analytics

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Expo CLI installed (`npm install -g expo-cli`)
- iOS Simulator or Android Emulator (or physical device)

### Installation

```bash
# Install dependencies
npm install

# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android
```

## 📁 Project Structure

```
caygo-driver/
├── app/                    # Expo Router screens
│   ├── _layout.tsx        # Root layout with providers
│   ├── index.tsx          # Entry point
│   ├── auth/              # Authentication screens
│   │   └── login.tsx
│   └── (screens)/         # Protected screens
│       └── dashboard/
├── src/
│   ├── api/               # API client & endpoints
│   ├── components/        # Reusable components
│   ├── context/           # React context providers
│   ├── styles/            # Theme & styling
│   ├── types/             # TypeScript types
│   └── utils/             # Utility functions
├── assets/                # Images & icons
└── components/            # Legacy components (to migrate)
```

## 🎨 Design System

### Theme Colors

- **Bus Driver**: Cyan/Teal (`#00BCD4`)
- **Taxi Driver**: Orange/Amber (`#FFA726`)
- **Status Colors**: Success, error, warning, info

### Components

- `Button` - Enhanced button with variants and loading states
- `Container` - Layout wrapper with safe area support
- `Card` - Elevated card component for grouping content

See `TEMPLATE_GUIDE.md` for detailed usage examples.

## 🔐 Authentication

The app uses JWT-based authentication with secure token storage:

1. Login via `/auth/login`
2. Token stored in Expo SecureStore
3. AuthContext manages driver state
4. Protected routes auto-redirect unauthenticated users

## 🔌 API Integration

The API client (`src/api/client.ts`) provides methods for:

- Authentication (login, logout, profile)
- Trip management (accept, start, complete)
- Earnings and statistics
- Location updates

Configure API URL in `app.json`:
```json
{
  "extra": {
    "apiBaseUrl": "http://localhost:3000"
  }
}
```

## 📱 Screens

### Implemented
- **Login** - Driver authentication
- **Dashboard** - Main driver hub with stats and actions

### To Implement
- **Trip Requests** - View and manage incoming trip requests
- **Active Trip** - Track ongoing trips with map
- **Trip History** - View completed trips
- **Earnings** - Earnings breakdown and payouts
- **Profile** - Edit driver and vehicle info
- **Settings** - App preferences and notifications

## 🛠️ Development

### Available Scripts

```bash
npm start          # Start Expo dev server
npm run ios        # Run on iOS simulator
npm run android    # Run on Android emulator
npm run web        # Run in web browser
npm run lint       # Run ESLint
npm run format     # Format code with Prettier
```

### Adding New Screens

1. Create screen in `app/(screens)/`:
```typescript
export default function NewScreen() {
  return <Container>...</Container>
}
```

2. Navigate using Expo Router:
```typescript
router.push('/(screens)/new-screen');
```

## 📚 Documentation

- **TEMPLATE_GUIDE.md** - Comprehensive guide with examples and best practices
- **API Documentation** - See `src/api/client.ts` for all available endpoints
- **Component Documentation** - See individual component files for usage

## 🤝 Contributing

This template is designed to be extended. Follow these guidelines:

1. Use TypeScript for all new code
2. Follow the existing component patterns
3. Use theme colors and responsive utilities
4. Add types to `src/types/index.ts`
5. Document new components and APIs

## 📦 Tech Stack

- **React Native** - Mobile framework
- **Expo** - Development platform
- **Expo Router** - File-based routing
- **TypeScript** - Type safety
- **Expo SecureStore** - Secure storage
- **React Native Maps** - Map integration
- **React Native Gesture Handler** - Touch gestures

## 🎯 Next Steps

1. Connect to your backend API
2. Implement trip management screens
3. Add map integration for real-time tracking
4. Set up push notifications
5. Add earnings and statistics screens
6. Implement profile and settings

See `TEMPLATE_GUIDE.md` for detailed implementation guidance.

## 📄 License

Part of the Caygo transportation platform.

---

Built with ❤️ following the design patterns from the Caygo passenger app.
