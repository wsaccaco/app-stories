import {useRoute} from "@react-navigation/native";
import LayoutView from "../../components/LayoutView/LayoutView";
import {FlatList, useColorScheme} from "react-native";
import {appThemes} from "../../theme/theme";
import React from "react";
import PageBook from "../../components/PageBook/PageBook";

const Reader = () => {
    const colorScheme = useColorScheme();
    const theme = appThemes[colorScheme || 'light'];

    const route = useRoute();
    const {storyId, storyTitle} = route.params as { storyId: string, storyTitle: string };

    return (
        <LayoutView theme={theme}>
            <FlatList
                data={new Array(3).fill(null)}
                keyExtractor={(item, index) => index.toString()}
                pagingEnabled
                showsVerticalScrollIndicator={false}
                renderItem={() => <PageBook theme={theme} />} />

        </LayoutView>
    )
}

export default Reader;