// ============================================================================
// Theme Configuration for Driver App
// ============================================================================

export const theme = {
  colors: {
    // Driver theme colors (using taxi orange/gold as primary for all drivers)
    driver: {
      primary: '#FFA726',
      secondary: '#FFB74D',
      light: '#FFD54F',
      dark: '#F57C00',
      text: '#FFFFFF',
      background: '#FFF8E1',
      accent: '#E65100',
    },
    // Bus driver specific colors
    busDriver: {
      primary: '#00BCD4',
      secondary: '#26C6DA',
      light: '#80DEEA',
      dark: '#0097A7',
      text: '#FFFFFF',
      background: '#E0F7FA',
      accent: '#006064',
    },
    // Taxi driver specific colors
    taxiDriver: {
      primary: '#FFA726',
      secondary: '#FFB74D',
      light: '#FFD54F',
      dark: '#F57C00',
      text: '#FFFFFF',
      background: '#FFF8E1',
      accent: '#E65100',
    },
    // Common colors
    common: {
      white: '#FFFFFF',
      black: '#000000',
      gray: {
        50: '#F8F9FA',
        100: '#F0F0F0',
        200: '#E0E0E0',
        300: '#CCCCCC',
        400: '#999999',
        500: '#666666',
        600: '#333333',
        700: '#1a1a1a',
      },
      success: '#00C853',
      error: '#DC143C',
      warning: '#FFA726',
      info: '#007AFF',
    },
    // Status colors for trips/requests
    status: {
      pending: '#FFA726',
      accepted: '#00C853',
      inProgress: '#007AFF',
      completed: '#00C853',
      cancelled: '#DC143C',
    },
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 16,
    xl: 24,
    full: 9999,
  },
  fontSize: {
    xs: 12,
    sm: 14,
    md: 16,
    lg: 18,
    xl: 20,
    xxl: 24,
    xxxl: 32,
  },
  fontWeight: {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  },
};

export type Theme = typeof theme;
