import {Image, Text, TouchableOpacity, View} from "react-native";
import React, {FC} from "react";
import bookCardStyles from "./BookCard.styles";
import {ThemeColors} from "../../theme/theme";
import {Story} from "../../data/story-library";

export interface BookCardProps {
    story: Story;
    theme: ThemeColors
    onPress?: () => void;
}


const BookCard: FC<BookCardProps> = ({story, onPress, theme}) => (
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
            style={[bookCardStyles.storyTitle, {color: theme.textPrimary}]}>
            {story.title}
        </Text>

    </TouchableOpacity>
);

export default BookCard;