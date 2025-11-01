import { Image, Text, TouchableOpacity, View } from 'react-native';
import React, { FC } from 'react';
import bookCardStyles from './BookCard.styles';
import { useTheme } from '@react-navigation/native';
import { Story } from './story';

export interface BookCardProps {
  story: Story;
  onPress?: () => void;
}

const BookCard: FC<BookCardProps> = ({ story, onPress }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity style={bookCardStyles.cardContainer} onPress={onPress} activeOpacity={0.7}>
      <View style={bookCardStyles.imageWrapper}>
        <Image source={{ uri: story.coverUrl }} style={bookCardStyles.coverImage} />
      </View>

      <Text numberOfLines={2} style={[bookCardStyles.storyTitle, { color: colors.primary }]}>
        {story.title}
      </Text>
    </TouchableOpacity>
  );
};

export default BookCard;
