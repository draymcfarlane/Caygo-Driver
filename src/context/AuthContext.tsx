// ============================================================================
// Authentication Context and Provider for Driver App
// ============================================================================

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, useSegments } from 'expo-router';
import { Driver } from '../types';
import { getCurrentDriver, logout as apiLogout, getAuthToken, clearAuthToken } from '../api/client';

interface AuthContextType {
  driver: Driver | null;
  loading: boolean;
  login: (driver: Driver) => void;
  logout: () => Promise<void>;
  refreshDriver: () => Promise<void>;
  updateDriverData: (data: Partial<Driver>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [driver, setDriver] = useState<Driver | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  // Check for existing token on mount
  useEffect(() => {
    checkToken();
  }, []);

  // Route protection
  useEffect(() => {
    if (loading) return;

    const inProtectedGroup = segments[0] === '(screens)';
    const inAuthGroup = segments[0] === 'auth';

    if (!driver && inProtectedGroup) {
      // Redirect to login if trying to access protected route without auth
      router.replace('/auth/login');
    } else if (driver && inAuthGroup) {
      // Redirect to dashboard if already authenticated and on auth screens
      router.replace('/(screens)/dashboard');
    }
  }, [driver, segments, loading]);

  /**
   * Check if token exists and fetch driver data
   */
  async function checkToken() {
    try {
      const token = await getAuthToken();
      if (token) {
        // Token exists, try to fetch driver data
        const driverData = await getCurrentDriver();
        setDriver(driverData);
      } else {
        // No token, not logged in
        setDriver(null);
      }
    } catch (error) {
      console.error('Token check failed:', error);
      await clearAuthToken();
      setDriver(null);
    } finally {
      setLoading(false);
    }
  }

  /**
   * Login and set driver data
   * Called after successful login
   */
  async function login(driverData: Driver) {
    setDriver(driverData);
  }

  /**
   * Logout driver
   */
  async function logout() {
    try {
      await apiLogout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setDriver(null);
      router.replace('/auth/login');
    }
  }

  /**
   * Refresh driver data from server
   * Called after profile updates to get latest data
   */
  async function refreshDriver() {
    try {
      const token = await getAuthToken();
      if (!token) {
        throw new Error('No auth token');
      }
      const driverData = await getCurrentDriver();
      setDriver(driverData);
    } catch (error) {
      console.error('Refresh driver failed:', error);
      await clearAuthToken();
      setDriver(null);
      router.replace('/auth/login');
    }
  }

  /**
   * Update driver data locally without API call
   * Useful for optimistic updates
   */
  function updateDriverData(data: Partial<Driver>) {
    if (driver) {
      setDriver({ ...driver, ...data });
    }
  }

  return (
    <AuthContext.Provider value={{ driver, loading, login, logout, refreshDriver, updateDriverData }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
