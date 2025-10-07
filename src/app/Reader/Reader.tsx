import {useRoute} from "@react-navigation/native";
import LayoutView from "../../components/LayoutView/LayoutView";
import {FlatList, View} from "react-native";
import React, {useState} from "react";
import PageBook from "../../components/PageBook/PageBook";
import PlaybackControls from "../../components/PlaybackControl/PlaybackControl";

const Reader = () => {
    const route = useRoute();
    const {storyId, storyTitle} = route.params as { storyId: string, storyTitle: string };

    return (
        <LayoutView>
            <FlatList
                data={new Array(3).fill(null)}
                keyExtractor={(item, index) => index.toString()}
                pagingEnabled
                showsVerticalScrollIndicator={false}
                renderItem={() => <PageBook />} />
        </LayoutView>
    )
}

export default Reader;