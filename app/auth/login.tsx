// ============================================================================
// Login Screen for Driver App
// ============================================================================

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { Container } from '../../src/components/common/Container';
import { Button } from '../../src/components/common/Button';
import { Card } from '../../src/components/common/Card';
import { theme } from '../../src/styles/theme';
import { responsive } from '../../src/utils/responsive';
import { useAuth } from '../../src/context/AuthContext';
import { login as apiLogin } from '../../src/api/client';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const response = await apiLogin({ email, password });
      
      if (response.success && response.data) {
        await login(response.data.user);
        router.replace('/(screens)/dashboard');
      } else {
        Alert.alert('Login Failed', response.error || 'Invalid credentials');
      }
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container useSafeArea>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo/Header Section */}
          <View style={styles.header}>
            <View style={styles.iconCircle}>
              <Ionicons name="car-sport" size={48} color={theme.colors.driver.primary} />
            </View>
            <Text style={styles.title}>Caygo Driver</Text>
            <Text style={styles.subtitle}>Login to start driving</Text>
          </View>

          {/* Login Form */}
          <Card style={styles.formCard}>
            {/* Email Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Email or Username</Text>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={theme.colors.common.gray[400]}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={styles.input}
                  placeholder="Enter your email"
                  placeholderTextColor={theme.colors.common.gray[400]}
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.label}>Password</Text>
              <View style={styles.inputWrapper}>
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={theme.colors.common.gray[400]}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.input, styles.passwordInput]}
                  placeholder="Enter your password"
                  placeholderTextColor={theme.colors.common.gray[400]}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={styles.eyeIcon}
                >
                  <Ionicons
                    name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                    size={20}
                    color={theme.colors.common.gray[400]}
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Forgot Password */}
            <TouchableOpacity style={styles.forgotPassword}>
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </TouchableOpacity>

            {/* Login Button */}
            <Button
              title="Login"
              onPress={handleLogin}
              loading={loading}
              fullWidth
              size="large"
              style={styles.loginButton}
            />
          </Card>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>New driver? </Text>
            <TouchableOpacity>
              <Text style={styles.signupText}>Contact support</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Container>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: responsive.scale(theme.spacing.lg),
    paddingVertical: responsive.scaleHeight(theme.spacing.xl),
  },
  header: {
    alignItems: 'center',
    marginBottom: responsive.scaleHeight(theme.spacing.xl),
  },
  iconCircle: {
    width: responsive.scale(100),
    height: responsive.scale(100),
    borderRadius: responsive.scale(50),
    backgroundColor: theme.colors.driver.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: responsive.scaleHeight(theme.spacing.md),
  },
  title: {
    fontSize: theme.fontSize.xxxl,
    fontWeight: theme.fontWeight.bold,
    color: theme.colors.common.gray[700],
    marginBottom: responsive.scaleHeight(theme.spacing.xs),
  },
  subtitle: {
    fontSize: theme.fontSize.md,
    color: theme.colors.common.gray[500],
  },
  formCard: {
    marginBottom: responsive.scaleHeight(theme.spacing.lg),
  },
  inputContainer: {
    marginBottom: responsive.scaleHeight(theme.spacing.md),
  },
  label: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
    color: theme.colors.common.gray[700],
    marginBottom: responsive.scaleHeight(theme.spacing.xs),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.common.gray[50],
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: theme.colors.common.gray[200],
    paddingHorizontal: responsive.scale(theme.spacing.sm),
  },
  inputIcon: {
    marginRight: responsive.scale(theme.spacing.sm),
  },
  input: {
    flex: 1,
    fontSize: theme.fontSize.md,
    color: theme.colors.common.gray[700],
    paddingVertical: responsive.scaleHeight(theme.spacing.md),
  },
  passwordInput: {
    paddingRight: responsive.scale(40),
  },
  eyeIcon: {
    position: 'absolute',
    right: responsive.scale(theme.spacing.sm),
    padding: responsive.scale(theme.spacing.xs),
  },
  forgotPassword: {
    alignSelf: 'flex-end',
    marginBottom: responsive.scaleHeight(theme.spacing.lg),
  },
  forgotPasswordText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.driver.primary,
    fontWeight: theme.fontWeight.medium,
  },
  loginButton: {
    marginTop: responsive.scaleHeight(theme.spacing.sm),
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: responsive.scaleHeight(theme.spacing.lg),
  },
  footerText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.common.gray[500],
  },
  signupText: {
    fontSize: theme.fontSize.sm,
    color: theme.colors.driver.primary,
    fontWeight: theme.fontWeight.semibold,
  },
});
