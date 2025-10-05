import React from 'react';
import {
    View,
    Text,
    FlatList,
    useColorScheme,
} from 'react-native';

import BookCard from "../../components/BookCard/BookCard";
import {StoryList} from "../../data/story-library";
import {appThemes, appTypography} from "../../theme/theme";
import libraryStyle from "./Library.style";

export default function Library() {
    const colorScheme = useColorScheme();
    console.log({colorScheme})
    const theme = appThemes[colorScheme || 'light'];

    return (
        <View style={[libraryStyle.screen, {backgroundColor: theme.background}]}>

            <Text style={[appTypography.h1, libraryStyle.headerTitle, {color: theme.textPrimary}]}>
                My Story Library 📚
            </Text>

            <FlatList
                data={StoryList}
                renderItem={({item}) => <BookCard story={item} theme={theme}/>}
                keyExtractor={item => item.id}
                numColumns={2}
                contentContainerStyle={libraryStyle.listPadding}
                showsVerticalScrollIndicator={false}
                removeClippedSubviews={true}
            />
        </View>
    );
}
