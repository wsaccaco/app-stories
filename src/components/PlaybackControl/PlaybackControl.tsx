import React from 'react';
import {View, TouchableOpacity, StyleSheet, Platform, Text, StyleProp, ViewStyle} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {appTypography} from "../../theme/theme";
import {useTheme} from "@react-navigation/native";

interface PlaybackControlsProps {
    isPlay: boolean;
    togglePlayback: () => void;
    style?: StyleProp<ViewStyle>;
}

export default function PlaybackControls({isPlay, togglePlayback, style}: PlaybackControlsProps) {
    const {colors} = useTheme();

    return (
        <View style={[style]}>
            <TouchableOpacity
                onPress={togglePlayback}
            >
                <View style={{display: 'flex', flexDirection: 'row', alignItems: 'center', gap: 6}}>
                    <Text style={[appTypography.body, {color: colors.primary}]}>{isPlay ? "Pausar" : "Escuchar"}</Text>
                    <View>
                        <Ionicons
                            name={isPlay ? "pause" : "volume-medium"}
                            size={30}
                            color={colors.primary}
                        />
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    );
}
