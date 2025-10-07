import React from 'react';
import {View, TouchableOpacity, StyleSheet, Platform, Text, StyleProp, ViewStyle} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { appTypography} from "../../theme/theme";
import {useTheme} from "@react-navigation/native";

interface PlaybackControlsProps {
    isPaused: boolean;
    togglePlayback: () => void;
    style?: StyleProp<ViewStyle>;
}

export default function PlaybackControls({ isPaused, togglePlayback, style }: PlaybackControlsProps) {
    const { colors } = useTheme();

    return (
        <View style={style}>
            <TouchableOpacity
                onPress={togglePlayback}
            >
                <View style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6}}>
                    <Text style={[appTypography.body, { color: colors.primary }]}>{isPaused ? "Escuchar" : "Pausar"}</Text>
                    <View>
                        <Ionicons
                            name={isPaused ? "volume-medium" : "pause"}
                            size={30}
                            color={colors.primary}
                        />
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    );
}
