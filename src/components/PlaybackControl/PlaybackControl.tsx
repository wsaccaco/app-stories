import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleProp,
  ViewStyle,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { appTypography } from '../../theme/theme';
import { useTheme } from '@react-navigation/native';

interface PlaybackControlsProps {
  isPaused: boolean;
  onTogglePlayback?: () => void;
  style?: StyleProp<ViewStyle>;
  didJustFinish?: boolean;
  isLoading?: boolean;
}

export default function PlaybackControls({
  isPaused,
  onTogglePlayback,
  style,
  didJustFinish,
  isLoading,
}: PlaybackControlsProps) {
  const { colors } = useTheme();

  return (
    <View style={[style]}>
      <TouchableOpacity onPress={onTogglePlayback} disabled={isLoading}>
        <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text style={[appTypography.body, { color: colors.primary }]}>
            {isLoading
              ? 'Cargando...'
              : didJustFinish
                ? 'Repetir'
                : !isPaused
                  ? 'Pausar'
                  : 'Escuchar'}
          </Text>
          <View>
            {isLoading ? (
              <ActivityIndicator color={colors.primary} />
            ) : (
              <Ionicons
                name={didJustFinish ? 'repeat' : !isPaused ? 'pause' : 'volume-medium'}
                size={30}
                color={colors.primary}
              />
            )}
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}
