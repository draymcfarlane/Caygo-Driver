// ============================================================================
// Card Component for Driver App
// ============================================================================

import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { theme } from '../../styles/theme';
import { responsive } from '../../utils/responsive';

type CardProps = {
  children: React.ReactNode;
  elevated?: boolean;
} & ViewProps;

export const Card: React.FC<CardProps> = ({ children, elevated = true, style, ...props }) => {
  const cardStyles = [styles.card, elevated && styles.elevated, style];

  return (
    <View style={cardStyles} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.common.white,
    borderRadius: theme.borderRadius.lg,
    padding: responsive.scale(theme.spacing.md),
  },
  elevated: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
});
