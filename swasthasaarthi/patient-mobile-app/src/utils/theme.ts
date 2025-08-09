import {MD3LightTheme} from 'react-native-paper';

export const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#4A90E2', // Light blue
    secondary: '#7ED321', // Green
    tertiary: '#50E3C2', // Light green
    error: '#D0021B', // Red
    background: '#F8F9FA', // Light gray
    surface: '#FFFFFF', // White
    surfaceVariant: '#E1E8ED', // Light border gray
    onSurface: '#2C3E50', // Dark gray
    onSurfaceVariant: '#7F8C8D', // Medium gray
    outline: '#E1E8ED', // Border color
  },
  roundness: 8,
};

export const colors = theme.colors;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: 'bold' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 24,
    fontWeight: 'bold' as const,
    lineHeight: 32,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  body: {
    fontSize: 16,
    fontWeight: 'normal' as const,
    lineHeight: 24,
  },
  caption: {
    fontSize: 14,
    fontWeight: 'normal' as const,
    lineHeight: 20,
  },
};