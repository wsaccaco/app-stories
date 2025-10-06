import React from 'react';
import {
    Text,
    FlatList,
    useColorScheme, View,
} from 'react-native';
import BookCard from "../../components/BookCard/BookCard";
import {Story, StoryList} from "../../data/story-library";
import {appLayout, appThemes, appTypography} from "../../theme/theme";
import libraryStyle from "./Library.style";
import {useNavigation} from "@react-navigation/native";
import type {StackNavigationType} from "../../../App";
import screenStyles from "../../theme/screen-layout";
import LayoutView from "../../components/LayoutView/LayoutView";

export default function Library() {
    const colorScheme = useColorScheme();
    const theme = appThemes[colorScheme || 'light'];

    const navigation = useNavigation<StackNavigationType>();

    const handlePress = (story: Story) => {
        return () => {
            navigation.navigate('Reader', {
                storyId: story.id,
                storyTitle: story.title
            });
        }
    };

    return (
        <LayoutView theme={theme} fullHeight>
            <View style={[appLayout.paddingHeader]}>
                <Text style={[appTypography.h1, screenStyles.headerTitle, {color: theme.textPrimary}]}>
                    My Story Library 📚
                </Text>

                <FlatList
                    data={StoryList}
                    renderItem={({item}) => <BookCard story={item} theme={theme} onPress={handlePress(item)}/>}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    contentContainerStyle={libraryStyle.listPadding}
                    showsVerticalScrollIndicator={false}
                    removeClippedSubviews={true}
                />
            </View>
        </LayoutView>
    );
}
