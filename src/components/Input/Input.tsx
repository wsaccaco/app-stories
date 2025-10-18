import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  TextInputProps,
  StyleProp,
  ViewStyle,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import inputStyle from './Input.styles';

interface InputProps extends TextInputProps {
  icon?: keyof typeof Ionicons.glyphMap;
  isPassword?: boolean;
  showPasswordToggle?: boolean;
  onTogglePassword?: () => void;
  error?: string;
  style?: StyleProp<ViewStyle>;
}

export default function Input({
  icon,
  isPassword = false,
  showPasswordToggle = false,
  onTogglePassword,
  error,
  style,
  ...textInputProps
}: InputProps) {
  const { colors } = useTheme();

  return (
    <View style={style}>
      <View
        style={[
          inputStyle.container,
          {
            borderColor: error ? colors.notification : colors.border,
            backgroundColor: colors.card,
          },
        ]}
      >
        {icon && <Ionicons name={icon} size={20} color={colors.text} style={inputStyle.icon} />}

        <TextInput
          style={[inputStyle.input, { color: colors.text }]}
          placeholderTextColor={colors.text + '60'}
          {...textInputProps}
        />

        {showPasswordToggle && (
          <TouchableOpacity onPress={onTogglePassword}>
            <Ionicons
              name={isPassword ? 'eye-off-outline' : 'eye-outline'}
              size={20}
              color={colors.text}
              style={inputStyle.icon}
            />
          </TouchableOpacity>
        )}
      </View>

      {error && <Text style={[inputStyle.errorText, { color: colors.notification }]}>{error}</Text>}
    </View>
  );
}
