// ============================================================================
// Type Definitions for Driver App
// ============================================================================

/**
 * User/Driver Types
 */
export type DriverRole = 'bus_driver' | 'taxi_driver';

export type AccountLevel = 'basic' | 'premium';

export type AvatarType = 'emoji' | 'preset' | 'upload';

export interface Driver {
  id: number;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  dateOfBirth: string;
  role: DriverRole;
  accountLevel: AccountLevel;
  avatarType: AvatarType;
  avatarValue: string;
  isActive: boolean;
  isOnline?: boolean;
  createdAt: string;
  updatedAt: string;
  
  // Contact info
  contactName?: string;
  contactNumber?: string;
  
  // Driver credentials
  driverLicenseNumber?: string;
  driverLicenseUrl?: string;
  driverPermitNumber?: string;
  drivingPermitUrl?: string;
  
  // Vehicle info
  vehicleManufacturer?: string;
  vehicleModel?: string;
  registrationNumber?: string;
  seatingCapacity?: number;
  licensePlateNumber?: string;
  vehicleColor?: string;
  vehicleYear?: number;
}

/**
 * Trip/Request Types
 */
export type TripStatus = 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';

export type TripType = 'taxi' | 'bus';

export interface Location {
  latitude: number;
  longitude: number;
  address?: string;
}

export interface TripRequest {
  id: string;
  passengerId: number;
  passengerName: string;
  passengerPhone?: string;
  passengerAvatar?: string;
  type: TripType;
  pickup: Location;
  dropoff: Location;
  status: TripStatus;
  fare?: number;
  distance?: number;
  duration?: number;
  requestedAt: string;
  acceptedAt?: string;
  startedAt?: string;
  completedAt?: string;
  cancelledAt?: string;
  notes?: string;
}

export interface ActiveTrip extends TripRequest {
  driverId: number;
  currentLocation?: Location;
  estimatedArrival?: string;
}

/**
 * Route Types (for bus drivers)
 */
export interface BusStop {
  id: string;
  name: string;
  location: Location;
  order: number;
}

export interface BusRoute {
  id: string;
  name: string;
  description?: string;
  stops: BusStop[];
  isActive: boolean;
  schedule?: {
    departureTime: string;
    frequency?: number; // minutes
  }[];
}

/**
 * Earnings Types
 */
export interface Earning {
  id: string;
  tripId: string;
  amount: number;
  date: string;
  type: TripType;
  commission?: number;
  netAmount: number;
}

export interface EarningsSummary {
  today: number;
  week: number;
  month: number;
  total: number;
  pendingPayouts: number;
}

/**
 * Notification Types
 */
export type NotificationType = 'trip_request' | 'trip_update' | 'payment' | 'system';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: any;
  read: boolean;
  createdAt: string;
}

/**
 * Settings Types
 */
export interface DriverSettings {
  notifications: {
    tripRequests: boolean;
    updates: boolean;
    promotions: boolean;
  };
  availability: {
    isOnline: boolean;
    maxDistance: number; // km
    autoAccept: boolean;
  };
  preferences: {
    language: string;
    currency: string;
    theme: 'light' | 'dark' | 'auto';
  };
}

/**
 * Statistics Types
 */
export interface DriverStats {
  totalTrips: number;
  completedTrips: number;
  cancelledTrips: number;
  rating: number;
  totalEarnings: number;
  totalDistance: number; // km
  totalHours: number;
  acceptanceRate: number; // percentage
  completionRate: number; // percentage
}
