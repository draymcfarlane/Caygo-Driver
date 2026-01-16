// ============================================================================
// Dashboard Screen for Driver App
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
  ScrollView,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Container } from '../../../src/components/common/Container';
import { Card } from '../../../src/components/common/Card';
import { Button } from '../../../src/components/common/Button';
import { theme } from '../../../src/styles/theme';
import { responsive } from '../../../src/utils/responsive';
import { useAuth } from '../../../src/context/AuthContext';
import { updateOnlineStatus } from '../../../src/api/client';

export default function DashboardScreen() {
  const { driver, logout, updateDriverData } = useAuth();
  const router = useRouter();
  const [isOnline, setIsOnline] = useState(driver?.isOnline || false);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    if (driver?.isOnline !== undefined) {
      setIsOnline(driver.isOnline);
    }
  }, [driver?.isOnline]);

  const handleToggleOnline = async (value: boolean) => {
    try {
      setIsOnline(value);
      updateDriverData({ isOnline: value });
      await updateOnlineStatus(value);
    } catch (error) {
      console.error('Failed to update online status:', error);
      setIsOnline(!value);
      updateDriverData({ isOnline: !value });
    }
  };

  const handleLogout = async () => {
    await logout();
  };

  const onRefresh = async () => {
    setRefreshing(true);
    // TODO: Fetch latest data
    setTimeout(() => setRefreshing(false), 1000);
  };

  const driverRole = driver?.role === 'bus_driver' ? 'Bus Driver' : 'Taxi Driver';
  const roleColor = driver?.role === 'bus_driver' 
    ? theme.colors.busDriver.primary 
    : theme.colors.taxiDriver.primary;

  return (
    <Container useSafeArea>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>Hello, {driver?.firstName}!</Text>
            <View style={styles.roleContainer}>
              <Ionicons 
                name={driver?.role === 'bus_driver' ? 'bus' : 'car'} 
                size={16} 
                color={roleColor} 
              />
              <Text style={[styles.role, { color: roleColor }]}>{driverRole}</Text>
            </View>
          </View>
          <TouchableOpacity style={styles.profileButton}>
            <View style={[styles.avatarCircle, { backgroundColor: roleColor + '20' }]}>
              <Text style={[styles.avatarText, { color: roleColor }]}>
                {driver?.firstName?.[0]}{driver?.lastName?.[0]}
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Online Status Toggle */}
        <Card style={styles.statusCard}>
          <View style={styles.statusContent}>
            <View style={styles.statusInfo}>
              <Ionicons
                name={isOnline ? 'checkmark-circle' : 'close-circle'}
                size={32}
                color={isOnline ? theme.colors.common.success : theme.colors.common.gray[400]}
              />
              <View style={styles.statusText}>
                <Text style={styles.statusTitle}>
                  {isOnline ? 'You are Online' : 'You are Offline'}
                </Text>
                <Text style={styles.statusSubtitle}>
                  {isOnline ? 'Ready to accept trips' : 'Go online to receive trips'}
                </Text>
              </View>
            </View>
            <Switch
              value={isOnline}
              onValueChange={handleToggleOnline}
              trackColor={{ 
                false: theme.colors.common.gray[300], 
                true: theme.colors.common.success 
              }}
              thumbColor={theme.colors.common.white}
            />
          </View>
        </Card>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <Card style={styles.statCard}>
            <Ionicons name="car-outline" size={28} color={theme.colors.driver.primary} />
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Today's Trips</Text>
          </Card>
          <Card style={styles.statCard}>
            <Ionicons name="cash-outline" size={28} color={theme.colors.common.success} />
            <Text style={styles.statValue}>$0</Text>
            <Text style={styles.statLabel}>Today's Earnings</Text>
          </Card>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <Card style={styles.actionCard}>
            <TouchableOpacity style={styles.actionItem}>
              <View style={styles.actionIconContainer}>
                <Ionicons name="list-outline" size={24} color={theme.colors.driver.primary} />
              </View>
              <View style={styles.actionText}>
                <Text style={styles.actionTitle}>Trip History</Text>
                <Text style={styles.actionSubtitle}>View your completed trips</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.common.gray[400]} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.actionItem}>
              <View style={styles.actionIconContainer}>
                <Ionicons name="wallet-outline" size={24} color={theme.colors.common.success} />
              </View>
              <View style={styles.actionText}>
                <Text style={styles.actionTitle}>Earnings</Text>
                <Text style={styles.actionSubtitle}>View your earnings & payouts</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.common.gray[400]} />
            </TouchableOpacity>

            <View style={styles.divider} />

            <TouchableOpacity style={styles.actionItem}>
              <View style={styles.actionIconContainer}>
                <Ionicons name="settings-outline" size={24} color={theme.colors.common.gray[600]} />
              </View>
              <View style={styles.actionText}>
                <Text style={styles.actionTitle}>Settings</Text>
                <Text style={styles.actionSubtitle}>Manage your account</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.common.gray[400]} />
            </TouchableOpacity>
          </Card>
        </View>

        {/* Logout Button */}
        <Button
          title="Logout"
          variant="outline"
          onPress={handleLogout}
          fullWidth
          style={styles.logoutButton}
        />
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: responsive.scale(theme.spacing.md),
    paddingBottom: responsive.scaleHeight(theme.spacing.xl),
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: responsive.scaleHeight(theme.spacing.lg),
  },
  greeting: {
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.common.gray[700],
    marginBottom: responsive.scaleHeight(theme.spacing.xs),
  },
  roleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: responsive.scale(4),
  },
  role: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
  },
  profileButton: {
    padding: responsive.scale(theme.spacing.xs),
  },
  avatarCircle: {
    width: responsive.scale(50),
    height: responsive.scale(50),
    borderRadius: responsive.scale(25),
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
  },
  statusCard: {
    marginBottom: responsive.scaleHeight(theme.spacing.lg),
  },
  statusContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statusText: {
    marginLeft: responsive.scale(theme.spacing.md),
    flex: 1,
  },
  statusTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.common.gray[700],
    marginBottom: responsive.scaleHeight(2),
  },
  statusSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.common.gray[500],
  },
  statsContainer: {
    flexDirection: 'row',
    gap: responsive.scale(theme.spacing.md),
    marginBottom: responsive.scaleHeight(theme.spacing.lg),
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: responsive.scaleHeight(theme.spacing.lg),
  },
  statValue: {
    fontSize: theme.fontSize.xxl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.common.gray[700],
    marginTop: responsive.scaleHeight(theme.spacing.sm),
    marginBottom: responsive.scaleHeight(theme.spacing.xs),
  },
  statLabel: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.common.gray[500],
    textAlign: 'center',
  },
  section: {
    marginBottom: responsive.scaleHeight(theme.spacing.lg),
  },
  sectionTitle: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.semibold,
    color: theme.colors.common.gray[700],
    marginBottom: responsive.scaleHeight(theme.spacing.md),
  },
  actionCard: {
    padding: 0,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: responsive.scale(theme.spacing.md),
  },
  actionIconContainer: {
    width: responsive.scale(40),
    height: responsive.scale(40),
    borderRadius: responsive.scale(20),
    backgroundColor: theme.colors.common.gray[100],
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionText: {
    flex: 1,
    marginLeft: responsive.scale(theme.spacing.md),
  },
  actionTitle: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.common.gray[700],
    marginBottom: responsive.scaleHeight(2),
  },
  actionSubtitle: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.common.gray[500],
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.common.gray[200],
    marginHorizontal: responsive.scale(theme.spacing.md),
  },
  logoutButton: {
    marginTop: responsive.scaleHeight(theme.spacing.md),
  },
});
