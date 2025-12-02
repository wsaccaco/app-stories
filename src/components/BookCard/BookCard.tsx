import { Text, TouchableOpacity, View, ViewStyle } from 'react-native';
import React, { FC } from 'react';
import bookCardStyles from './BookCard.styles';
import { useTheme } from '@react-navigation/native';
import { Cover } from './cover';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';

export interface BookCardProps {
  story: Cover;
  onPress?: () => void;
  style?: ViewStyle;
}

const BookCard: FC<BookCardProps> = ({ story, onPress, style }) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity style={[bookCardStyles.cardContainer, style]} onPress={onPress} activeOpacity={0.7}>
      <View style={bookCardStyles.imageWrapper}>
        <Image
          source={{ uri: story.coverUrl }}
          style={bookCardStyles.coverImage}
          transition={500}
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.8)']}
          style={bookCardStyles.titleContainer}
        >
          <Text numberOfLines={2} style={bookCardStyles.storyTitle}>
            {story.title}
          </Text>
        </LinearGradient>
      </View>
    </TouchableOpacity>
  );
};

export default BookCard;
