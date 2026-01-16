// ============================================================================
// Button Component for Driver App
// ============================================================================

import { forwardRef } from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ActivityIndicator,
} from 'react-native';
import { theme } from '../../styles/theme';
import { responsive } from '../../utils/responsive';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'danger' | 'success';
type ButtonSize = 'small' | 'medium' | 'large';

type ButtonProps = {
  title?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: React.ReactNode;
} & TouchableOpacityProps;

export const Button = forwardRef<View, ButtonProps>(
  (
    {
      title,
      variant = 'primary',
      size = 'medium',
      loading = false,
      fullWidth = false,
      icon,
      disabled,
      style,
      ...touchableProps
    },
    ref
  ) => {
    const buttonStyles = [
      styles.button,
      styles[`button_${variant}`],
      styles[`button_${size}`],
      fullWidth && styles.button_fullWidth,
      (disabled || loading) && styles.button_disabled,
      style,
    ];

    const textStyles = [
      styles.buttonText,
      styles[`buttonText_${variant}`],
      styles[`buttonText_${size}`],
      (disabled || loading) && styles.buttonText_disabled,
    ];

    return (
      <TouchableOpacity
        ref={ref}
        {...touchableProps}
        style={buttonStyles}
        disabled={disabled || loading}
        activeOpacity={0.7}
      >
        {loading ? (
          <ActivityIndicator
            color={variant === 'outline' ? theme.colors.driver.primary : theme.colors.common.white}
          />
        ) : (
          <>
            {icon && <View style={styles.iconContainer}>{icon}</View>}
            {title && <Text style={textStyles}>{title}</Text>}
          </>
        )}
      </TouchableOpacity>
    );
  }
);

Button.displayName = 'Button';

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.xl,
    shadowColor: '#000',
    shadowOffset: {
      height: 2,
      width: 0,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  button_fullWidth: {
    width: '100%',
  },
  button_disabled: {
    opacity: 0.5,
    elevation: 0,
    shadowOpacity: 0,
  },
  // Variants
  button_primary: {
    backgroundColor: theme.colors.driver.primary,
  },
  button_secondary: {
    backgroundColor: theme.colors.common.gray[200],
  },
  button_outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: theme.colors.driver.primary,
    elevation: 0,
    shadowOpacity: 0,
  },
  button_danger: {
    backgroundColor: theme.colors.common.error,
  },
  button_success: {
    backgroundColor: theme.colors.common.success,
  },
  // Sizes
  button_small: {
    paddingHorizontal: responsive.scale(12),
    paddingVertical: responsive.scaleHeight(8),
  },
  button_medium: {
    paddingHorizontal: responsive.scale(16),
    paddingVertical: responsive.scaleHeight(12),
  },
  button_large: {
    paddingHorizontal: responsive.scale(24),
    paddingVertical: responsive.scaleHeight(16),
  },
  // Text styles
  buttonText: {
    fontWeight: theme.fontWeight.semibold,
    textAlign: 'center',
  },
  buttonText_primary: {
    color: theme.colors.common.white,
  },
  buttonText_secondary: {
    color: theme.colors.common.gray[700],
  },
  buttonText_outline: {
    color: theme.colors.driver.primary,
  },
  buttonText_danger: {
    color: theme.colors.common.white,
  },
  buttonText_success: {
    color: theme.colors.common.white,
  },
  buttonText_disabled: {
    opacity: 0.7,
  },
  buttonText_small: {
    fontSize: theme.fontSize.sm,
  },
  buttonText_medium: {
    fontSize: theme.fontSize.md,
  },
  buttonText_large: {
    fontSize: theme.fontSize.lg,
  },
  iconContainer: {
    marginRight: responsive.scale(8),
  },
});
