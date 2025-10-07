import {Theme} from "@react-navigation/native";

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
        background: '#FFFFFF',
        primary: '#1A1A1A',
        card: '#F2F2F2',
        text: 'rgb(28, 28, 30)',
        border: 'rgb(199, 199, 204)',
        notification: 'rgb(255, 59, 48)',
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
        }
    }
};

const darkColors: Theme = {
    dark: true,
    colors: {
        background: '#121212',
        primary: '#E0E0E0',
        card: '#2E2E2E',
        text: "rgb(229, 229, 231)",
        border: "rgb(39, 39, 41)",
        notification: "rgb(255, 69, 58)",
    },
    fonts: lightColors.fonts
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