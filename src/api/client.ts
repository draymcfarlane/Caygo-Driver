// ============================================================================
// API Client for Driver App
// ============================================================================

import Constants from 'expo-constants';
import * as SecureStore from 'expo-secure-store';
import { Driver, TripRequest, ActiveTrip, EarningsSummary, DriverStats } from '../types';

const API_BASE_URL = Constants.expoConfig?.extra?.apiBaseUrl || process.env.EXPO_PUBLIC_API_BASE_URL || 'http://localhost:3000';

const TOKEN_KEY = 'caygo_driver_auth_token';

/**
 * Store auth token securely
 */
export async function setAuthToken(token: string): Promise<void> {
  try {
    await SecureStore.setItemAsync(TOKEN_KEY, token);
  } catch (error) {
    console.error('Error storing auth token:', error);
    throw error;
  }
}

/**
 * Get stored auth token
 */
export async function getAuthToken(): Promise<string | null> {
  try {
    return await SecureStore.getItemAsync(TOKEN_KEY);
  } catch (error) {
    console.error('Error retrieving auth token:', error);
    return null;
  }
}

/**
 * Remove auth token
 */
export async function clearAuthToken(): Promise<void> {
  try {
    await SecureStore.deleteItemAsync(TOKEN_KEY);
  } catch (error) {
    console.error('Error clearing auth token:', error);
  }
}

/**
 * Make an API request
 */
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // Get auth token if available
  const token = await getAuthToken();
  
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      // Handle 401 - clear token and throw
      if (response.status === 401) {
        await clearAuthToken();
      }

      throw new Error(data.error || data.errors?.[0] || 'Request failed');
    }

    return data;
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
}

// ============================================================================
// Auth API
// ============================================================================

export interface LoginData {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  message?: string;
  data?: {
    user: Driver;
    token: string;
  };
  error?: string;
  errors?: string[];
}

/**
 * Login driver
 */
export async function login(data: LoginData): Promise<AuthResponse> {
  const response = await apiRequest<AuthResponse>('/api/driver/auth/login', {
    method: 'POST',
    body: JSON.stringify(data),
  });

  // Store token if login successful
  if (response.success && response.data?.token) {
    await setAuthToken(response.data.token);
  }

  return response;
}

/**
 * Get current driver profile
 */
export async function getCurrentDriver(): Promise<Driver> {
  const response = await apiRequest<{ success: boolean; data: { user: Driver } }>('/api/driver/auth/me', {
    method: 'GET',
  });

  if (!response.success) {
    throw new Error('Failed to fetch driver profile');
  }

  return response.data.user;
}

/**
 * Logout driver
 */
export async function logout(): Promise<void> {
  try {
    await apiRequest('/api/driver/auth/logout', {
      method: 'POST',
    });
  } catch (error) {
    console.error('Logout API error:', error);
  } finally {
    // Always clear token locally
    await clearAuthToken();
  }
}

export interface UpdateProfileData {
  firstName?: string;
  lastName?: string;
  avatarType?: 'emoji' | 'preset' | 'upload';
  avatarValue?: string;
  contactNumber?: string;
}

/**
 * Update driver profile
 */
export async function updateProfile(data: UpdateProfileData): Promise<AuthResponse> {
  const response = await apiRequest<AuthResponse>('/api/driver/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
  return response;
}

/**
 * Update driver online status
 */
export async function updateOnlineStatus(isOnline: boolean): Promise<{ success: boolean }> {
  const response = await apiRequest<{ success: boolean }>('/api/driver/status', {
    method: 'PUT',
    body: JSON.stringify({ isOnline }),
  });
  return response;
}

// ============================================================================
// Trip API
// ============================================================================

/**
 * Get pending trip requests
 */
export async function getPendingRequests(): Promise<TripRequest[]> {
  const response = await apiRequest<{ success: boolean; data: TripRequest[] }>('/api/driver/trips/pending', {
    method: 'GET',
  });
  return response.data;
}

/**
 * Get active trip
 */
export async function getActiveTrip(): Promise<ActiveTrip | null> {
  const response = await apiRequest<{ success: boolean; data: ActiveTrip | null }>('/api/driver/trips/active', {
    method: 'GET',
  });
  return response.data;
}

/**
 * Accept trip request
 */
export async function acceptTrip(tripId: string): Promise<{ success: boolean; data: ActiveTrip }> {
  const response = await apiRequest<{ success: boolean; data: ActiveTrip }>(`/api/driver/trips/${tripId}/accept`, {
    method: 'POST',
  });
  return response;
}

/**
 * Reject trip request
 */
export async function rejectTrip(tripId: string, reason?: string): Promise<{ success: boolean }> {
  const response = await apiRequest<{ success: boolean }>(`/api/driver/trips/${tripId}/reject`, {
    method: 'POST',
    body: JSON.stringify({ reason }),
  });
  return response;
}

/**
 * Start trip
 */
export async function startTrip(tripId: string): Promise<{ success: boolean }> {
  const response = await apiRequest<{ success: boolean }>(`/api/driver/trips/${tripId}/start`, {
    method: 'POST',
  });
  return response;
}

/**
 * Complete trip
 */
export async function completeTrip(tripId: string): Promise<{ success: boolean }> {
  const response = await apiRequest<{ success: boolean }>(`/api/driver/trips/${tripId}/complete`, {
    method: 'POST',
  });
  return response;
}

/**
 * Cancel trip
 */
export async function cancelTrip(tripId: string, reason: string): Promise<{ success: boolean }> {
  const response = await apiRequest<{ success: boolean }>(`/api/driver/trips/${tripId}/cancel`, {
    method: 'POST',
    body: JSON.stringify({ reason }),
  });
  return response;
}

/**
 * Update driver location during trip
 */
export async function updateLocation(tripId: string, latitude: number, longitude: number): Promise<{ success: boolean }> {
  const response = await apiRequest<{ success: boolean }>(`/api/driver/trips/${tripId}/location`, {
    method: 'PUT',
    body: JSON.stringify({ latitude, longitude }),
  });
  return response;
}

// ============================================================================
// Earnings API
// ============================================================================

/**
 * Get earnings summary
 */
export async function getEarningsSummary(): Promise<EarningsSummary> {
  const response = await apiRequest<{ success: boolean; data: EarningsSummary }>('/api/driver/earnings/summary', {
    method: 'GET',
  });
  return response.data;
}

// ============================================================================
// Stats API
// ============================================================================

/**
 * Get driver statistics
 */
export async function getDriverStats(): Promise<DriverStats> {
  const response = await apiRequest<{ success: boolean; data: DriverStats }>('/api/driver/stats', {
    method: 'GET',
  });
  return response.data;
}

// ============================================================================
// Exports
// ============================================================================

export const api = {
  // Auth
  login,
  getCurrentDriver,
  logout,
  updateProfile,
  updateOnlineStatus,
  
  // Trips
  getPendingRequests,
  getActiveTrip,
  acceptTrip,
  rejectTrip,
  startTrip,
  completeTrip,
  cancelTrip,
  updateLocation,
  
  // Earnings
  getEarningsSummary,
  
  // Stats
  getDriverStats,
  
  // Token management
  setAuthToken,
  getAuthToken,
  clearAuthToken,
};

export default api;
