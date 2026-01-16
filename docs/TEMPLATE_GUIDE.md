# Caygo Driver App - Template Guide

This is a comprehensive template for the Caygo Driver app, built with React Native and Expo Router. The template follows the design patterns and structure from the reference Caygo passenger app.

## 🏗️ Architecture Overview

The template is structured to support both **Bus Drivers** and **Taxi Drivers** with a unified codebase but role-specific features.

### Directory Structure

```
caygo-driver/
├── app/                          # Expo Router app directory
│   ├── _layout.tsx              # Root layout with providers
│   ├── index.tsx                # Entry point (redirects to login)
│   ├── auth/                    # Authentication screens
│   │   └── login.tsx            # Driver login screen
│   └── (screens)/               # Protected screens (requires auth)
│       └── dashboard/
│           └── index.tsx        # Main dashboard
├── src/
│   ├── api/
│   │   └── client.ts            # API client with all endpoints
│   ├── components/
│   │   └── common/              # Reusable components
│   │       ├── Button.tsx       # Enhanced button component
│   │       ├── Container.tsx    # Layout container
│   │       └── Card.tsx         # Card component
│   ├── context/
│   │   └── AuthContext.tsx      # Authentication state management
│   ├── styles/
│   │   └── theme.ts             # Design tokens and theme
│   ├── types/
│   │   └── index.ts             # TypeScript type definitions
│   └── utils/
│       └── responsive.ts        # Responsive utilities
└── assets/                       # Images and icons

```

## 🎨 Design System

### Theme Colors

The app uses role-based theming:

- **Bus Driver**: Cyan/Teal (`#00BCD4`)
- **Taxi Driver**: Orange/Amber (`#FFA726`)
- **Common**: Grayscale and status colors

Colors are defined in `src/styles/theme.ts` and can be accessed via:
```typescript
import { theme } from '../styles/theme';
theme.colors.driver.primary
theme.colors.busDriver.primary
theme.colors.taxiDriver.primary
```

### Responsive Utilities

All sizing uses responsive utilities from `src/utils/responsive.ts`:

```typescript
import { responsive } from '../utils/responsive';

// Scale based on screen width
responsive.scale(16)

// Scale based on screen height
responsive.scaleHeight(20)

// Width/height percentage
responsive.wp(50)  // 50% of screen width
responsive.hp(30)  // 30% of screen height
```

## 🔐 Authentication Flow

### AuthContext

The `AuthContext` manages driver authentication state:

```typescript
import { useAuth } from '../context/AuthContext';

const { driver, loading, login, logout, refreshDriver, updateDriverData } = useAuth();
```

### Protected Routes

Routes under `app/(screens)/` are automatically protected. Unauthenticated users are redirected to login.

### Login Flow

1. User enters credentials on `/auth/login`
2. API call to `/api/driver/auth/login`
3. Token stored in secure storage
4. Driver data set in AuthContext
5. Redirect to `/( screens)/dashboard`

## 📱 Key Features

### Dashboard Screen

The main dashboard (`app/(screens)/dashboard/index.tsx`) includes:
- Driver profile header with role badge
- Online/offline toggle switch
- Today's statistics (trips, earnings)
- Quick action menu
- Logout functionality

### Components

#### Button
```typescript
<Button 
  title="Accept Trip"
  variant="primary"  // primary | secondary | outline | danger | success
  size="large"       // small | medium | large
  loading={false}
  fullWidth
  onPress={handleAccept}
/>
```

#### Container
```typescript
<Container 
  useSafeArea     // Use SafeAreaView
  centered        // Center content
  padding         // Add horizontal padding
>
  {children}
</Container>
```

#### Card
```typescript
<Card elevated>  // Add shadow elevation
  {children}
</Card>
```

## 🔌 API Integration

### API Client

The API client (`src/api/client.ts`) provides methods for:

**Authentication**
- `login(data)` - Driver login
- `logout()` - Driver logout
- `getCurrentDriver()` - Get driver profile
- `updateProfile(data)` - Update driver profile
- `updateOnlineStatus(isOnline)` - Toggle online/offline

**Trips**
- `getPendingRequests()` - Get pending trip requests
- `getActiveTrip()` - Get current active trip
- `acceptTrip(tripId)` - Accept a trip request
- `rejectTrip(tripId, reason)` - Reject a trip
- `startTrip(tripId)` - Start a trip
- `completeTrip(tripId)` - Complete a trip
- `cancelTrip(tripId, reason)` - Cancel a trip
- `updateLocation(tripId, lat, lng)` - Update driver location

**Earnings & Stats**
- `getEarningsSummary()` - Get earnings summary
- `getDriverStats()` - Get driver statistics

### API Configuration

Configure the API base URL in `app.json`:
```json
{
  "extra": {
    "apiBaseUrl": "http://localhost:3000"
  }
}
```

Or set environment variable:
```
EXPO_PUBLIC_API_BASE_URL=http://localhost:3000
```

## 📝 TypeScript Types

All types are defined in `src/types/index.ts`:

```typescript
import { Driver, TripRequest, ActiveTrip, EarningsSummary } from '../types';
```

Key types:
- `Driver` - Driver user profile
- `DriverRole` - 'bus_driver' | 'taxi_driver'
- `TripRequest` - Incoming trip request
- `ActiveTrip` - Current active trip
- `TripStatus` - Trip lifecycle status
- `EarningsSummary` - Earnings data
- `DriverStats` - Driver statistics

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure API

Update `app.json` with your API base URL.

### 3. Run the App

```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

## 🛠️ Extending the Template

### Adding New Screens

1. Create screen file in `app/(screens)/`:
```typescript
// app/(screens)/trips/index.tsx
export default function TripsScreen() {
  return <Container>...</Container>
}
```

2. Navigate to screen:
```typescript
import { useRouter } from 'expo-router';

const router = useRouter();
router.push('/(screens)/trips');
```

### Adding New Components

1. Create component in `src/components/`:
```typescript
// src/components/common/Badge.tsx
export const Badge = ({ label, color }) => {
  return <View><Text>{label}</Text></View>
}
```

2. Import and use:
```typescript
import { Badge } from '../components/common/Badge';
```

### Adding New API Endpoints

1. Add method to `src/api/client.ts`:
```typescript
export async function getDriverRating(): Promise<number> {
  const response = await apiRequest<{ data: { rating: number } }>(
    '/api/driver/rating',
    { method: 'GET' }
  );
  return response.data.rating;
}
```

2. Export in api object:
```typescript
export const api = {
  // ... existing methods
  getDriverRating,
};
```

## 🎯 Next Steps

To complete the driver app, consider implementing:

1. **Trip Management**
   - Real-time trip requests with notifications
   - Trip acceptance/rejection flow
   - Active trip tracking with map
   - Trip history list

2. **Map Integration**
   - Driver location tracking
   - Route navigation
   - Passenger pickup/dropoff markers
   - Real-time location updates

3. **Earnings**
   - Detailed earnings breakdown
   - Payment history
   - Payout requests
   - Financial reports

4. **Profile & Settings**
   - Edit profile information
   - Vehicle information
   - Notification preferences
   - App settings

5. **Push Notifications**
   - Trip request notifications
   - Trip status updates
   - Earnings notifications

6. **Offline Support**
   - Cache essential data
   - Queue API requests when offline
   - Sync when connection restored

## 📦 Dependencies

Key dependencies included:
- `expo-router` - File-based routing
- `react-native-gesture-handler` - Gesture handling
- `expo-secure-store` - Secure token storage
- `expo-location` - Location services
- `react-native-maps` - Map integration
- `@expo/vector-icons` - Icon library

## 🎨 Design Patterns

This template follows these key patterns from the reference app:

1. **File-based routing** with Expo Router
2. **Context-based state management** for authentication
3. **Centralized API client** with type safety
4. **Reusable component library**
5. **Theme-based styling** with responsive utilities
6. **Role-based theming** for different driver types
7. **Protected route pattern** for authenticated screens

## 📄 License

This template is part of the Caygo project.
