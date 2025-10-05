import React from 'react';
import { View, ActivityIndicator, StyleSheet, useColorScheme } from 'react-native';
import {appThemes} from "../../theme/theme";

export default function Splash() {
    const colorScheme = useColorScheme();
    const theme = appThemes[colorScheme || 'light'];

    const indicatorColor = theme.brandPrimary;
    const backgroundColor = theme.background;

    return (
        <View style={[styles.container, { backgroundColor }]}>
            <ActivityIndicator size="large" color={indicatorColor} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
});