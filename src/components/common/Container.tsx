// ============================================================================
// Container Component for Driver App
// ============================================================================

import React from 'react';
import { View, StyleSheet, ViewProps, SafeAreaView } from 'react-native';
import { theme } from '../../styles/theme';
import { responsive } from '../../utils/responsive';

type ContainerProps = {
  children: React.ReactNode;
  useSafeArea?: boolean;
  centered?: boolean;
  padding?: boolean;
} & ViewProps;

export const Container: React.FC<ContainerProps> = ({
  children,
  useSafeArea = false,
  centered = false,
  padding = true,
  style,
  ...props
}) => {
  const Wrapper = useSafeArea ? SafeAreaView : View;

  const containerStyles = [
    styles.container,
    padding && styles.withPadding,
    centered && styles.centered,
    style,
  ];

  return (
    <Wrapper style={containerStyles} {...props}>
      {children}
    </Wrapper>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.common.white,
  },
  withPadding: {
    paddingHorizontal: responsive.scale(theme.spacing.md),
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
