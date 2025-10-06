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
    light: ThemeColors;
    dark: ThemeColors;
}

const lightColors: ThemeColors = {
    background: '#FFFFFF',
    textPrimary: '#1E1E1E',
    cardBackground: '#F5F5F5',
    brandPrimary: '#F76B8D',
};

const darkColors: ThemeColors = {
    background: '#121212',
    textPrimary: '#E0E0E0',
    cardBackground: '#2E2E2E',
    brandPrimary: '#FF99A9',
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
    }
};

export const appLayout = {
    paddingHeader: {
        paddingTop: 50,
    }
}