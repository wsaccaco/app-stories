import React from 'react';
import {
  TouchableOpacity,
  Text,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
  View,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import buttonStyles from './Button.styles';
import { Ionicons } from '@expo/vector-icons';
import inputStyle from '../Input/Input.styles';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  isLoading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: keyof typeof Ionicons.glyphMap;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  isLoading = false,
  disabled = false,
  fullWidth = true,
  style,
  textStyle,
  icon,
}: ButtonProps) {
  const { colors, dark } = useTheme();

  const isDisabled = disabled || isLoading;

  // ============ ESTILOS DINÁMICOS POR VARIANTE ============
  const getButtonStyle = (): ViewStyle => {
    // Cuando está disabled, usar colores más apagados
    if (isDisabled && !isLoading) {
      return {
        backgroundColor: colors.border,
        borderWidth: variant === 'outline' ? 2 : 0,
        borderColor: colors.border,
        opacity: 0.6,
      };
    }

    switch (variant) {
      case 'primary':
        return {
          backgroundColor: colors.primary,
          borderWidth: 0,
        };

      case 'secondary':
        return {
          backgroundColor: dark ? colors.card : colors.border,
          borderWidth: 0,
        };

      case 'outline':
        return {
          backgroundColor: 'transparent',
          borderWidth: 2,
          borderColor: colors.primary,
        };

      case 'ghost':
        return {
          backgroundColor: 'transparent',
          borderWidth: 0,
        };

      default:
        return {};
    }
  };

  const getTextStyle = (): TextStyle => {
    // Texto grisáceo cuando está disabled
    if (isDisabled && !isLoading) {
      return {
        color: colors.text,
        opacity: 0.5,
      };
    }

    switch (variant) {
      case 'primary':
        return {
          color: dark ? colors.background : '#FFFFFF',
        };

      case 'secondary':
        return {
          color: colors.text,
        };

      case 'outline':
      case 'ghost':
        return {
          color: colors.primary,
        };

      default:
        return {
          color: colors.text,
        };
    }
  };

  return (
    <TouchableOpacity
      style={[buttonStyles.button, fullWidth && buttonStyles.fullWidth, getButtonStyle(), style]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.7}
    >
      {isLoading ? (
        <ActivityIndicator
          color={variant === 'primary' ? (dark ? colors.background : '#FFFFFF') : colors.primary}
          size="small"
        />
      ) : (
        <View
          style={{ flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 6 }}
        >
          {icon && <Ionicons name={icon} size={20} color={colors.text} style={inputStyle.icon} />}
          <Text style={[buttonStyles.text, getTextStyle(), textStyle]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}
