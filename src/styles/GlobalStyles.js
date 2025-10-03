import { StyleSheet } from 'react-native';

export const GlobalStyles = StyleSheet.create({
  // Cores
  colors: {
    primary: '#6a51af',
    primaryLight: '#8c7bc9',
    primaryDark: '#4a377c',
    secondary: '#e91e63',
    accent: '#ff9800',
    background: '#f8f9fa',
    surface: '#ffffff',
    text: '#333333',
    textSecondary: '#666666',
    textLight: '#999999',
    border: '#e0e0e0',
    success: '#4caf50',
    warning: '#ffeb3b',
    error: '#f44336',
  },

  // Tipografia
  typography: {
    h1: {
      fontSize: 32,
      fontWeight: 'bold',
      color: '#333',
    },
    h2: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#333',
    },
    h3: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#333',
    },
    body: {
      fontSize: 16,
      color: '#666',
      lineHeight: 24,
    },
    caption: {
      fontSize: 14,
      color: '#999',
    },
    button: {
      fontSize: 16,
      fontWeight: 'bold',
      textTransform: 'uppercase',
    },
  },

  // Espaçamento
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  // Bordas
  borders: {
    radius: {
      sm: 4,
      md: 8,
      lg: 12,
      xl: 16,
      round: 25,
    },
    width: {
      thin: 1,
      normal: 2,
      thick: 4,
    },
  },

  // Sombras
  shadows: {
    sm: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 1,
    },
    md: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    lg: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.2,
      shadowRadius: 8,
      elevation: 5,
    },
  },

  // Layout
  layout: {
    container: {
      flex: 1,
      backgroundColor: '#f8f9fa',
    },
    center: {
      justifyContent: 'center',
      alignItems: 'center',
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    section: {
      marginHorizontal: 20,
      marginBottom: 25,
    },
  },
});

export default GlobalStyles;