import {Image, Text, TouchableOpacity, View} from "react-native";
import React, {FC} from "react";
import bookCardStyles from "./BookCard.styles";
import {Story} from "../../data/story-library";
import {useTheme} from "@react-navigation/native";

export interface BookCardProps {
    story: Story;
    onPress?: () => void;
}


const BookCard: FC<BookCardProps> = ({story, onPress}) => {
    const {colors} = useTheme()

    return (
        <TouchableOpacity
            style={bookCardStyles.cardContainer}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={bookCardStyles.imageWrapper}>
                <Image
                    source={story.imageSource}
                    style={bookCardStyles.coverImage}
                />
            </View>

            <Text
                numberOfLines={2}
                style={[bookCardStyles.storyTitle, {color: colors.primary}]}>
                {story.title}
            </Text>

        </TouchableOpacity>
    )
};

export default BookCard;