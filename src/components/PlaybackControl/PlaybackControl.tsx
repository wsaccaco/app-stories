import React from 'react';
import { View, TouchableOpacity, Text, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { appTypography } from '../../theme/theme';
import { useTheme } from '@react-navigation/native';

interface PlaybackControlsProps {
  isPaused: boolean;
  onTogglePlayback?: () => void;
  style?: StyleProp<ViewStyle>;
}

export default function PlaybackControls({
  isPaused,
  onTogglePlayback,
  style,
}: PlaybackControlsProps) {
  const { colors } = useTheme();

  return (
    <View style={[style]}>
      <TouchableOpacity onPress={onTogglePlayback}>
        <View style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Text style={[appTypography.body, { color: colors.primary }]}>
            {!isPaused ? 'Pausar' : 'Escuchar'}
          </Text>
          <View>
            <Ionicons
              name={!isPaused ? 'pause' : 'volume-medium'}
              size={30}
              color={colors.primary}
            />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}
