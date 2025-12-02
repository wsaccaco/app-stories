import { Theme } from '@react-navigation/native';

export interface ThemeColors {
  background: string;
  textPrimary: string;
  cardBackground: string;
  brandPrimary: string;
}

export interface TypographyStyles {
  fontSize: number;
  fontWeight?: 'normal' | 'bold';
  lineHeight?: number;
  fontFamily?: string;
}

export interface AppTypography {
  h1: TypographyStyles;
  body: TypographyStyles;
}

export interface AppThemes {
  light: Theme;
  dark: Theme;
}

const lightColors: Theme = {
  dark: false,
  colors: {
    background: '#F8F9FA',
    primary: '#2C3E50',
    card: '#FFFFFF',
    text: '#1C1C1E',
    border: '#E1E4E8',
    notification: '#FF3B30',
  },
  fonts: {
    regular: {
      fontFamily: 'Poppins-Regular',
      fontWeight: '400',
    },
    medium: {
      fontFamily: 'Poppins-Regular',
      fontWeight: '400',
    },
    bold: {
      fontFamily: 'Poppins-Bold',
      fontWeight: 'bold',
    },
    heavy: {
      fontFamily: 'Poppins-Bold',
      fontWeight: 'bold',
    },
  },
};

const darkColors: Theme = {
  dark: true,
  colors: {
    background: '#0D1117', // Negro azulado suave (como GitHub Dark)
    primary: '#E6EDF3', // Blanco azulado para texto principal
    card: '#161B22', // Gris muy oscuro para cards
    text: '#C9D1D9', // Gris claro para texto
    border: '#30363D', // Gris oscuro para bordes
    notification: '#FF6B6B', // Rojo más suave para dark mode
  },
  fonts: lightColors.fonts,
};

export const appThemes: AppThemes = {
  light: lightColors,
  dark: darkColors,
};

export const appTypography: AppTypography = {
  h1: {
    fontFamily: 'Poppins-Bold',
    fontSize: 28,
    fontWeight: 'bold',
  },
  body: {
    fontFamily: 'Poppins-Regular',
    fontSize: 18,
    lineHeight: 28,
  },
};

export const appLayout = {
  paddingHeader: {
    paddingTop: 40,
  },
};
