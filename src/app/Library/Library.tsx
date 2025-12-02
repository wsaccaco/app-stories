import React from 'react';
import { Text, FlatList, View } from 'react-native';
import BookCard from '../../components/BookCard/BookCard';
import { appLayout, appTypography } from '../../theme/theme';
import libraryStyle from './Library.style';
import { useNavigation, useTheme } from '@react-navigation/native';
import type { StackNavigationType } from '../../../App';
import screenStyles from '../../theme/screen-layout';
import LayoutView from '../../components/LayoutView/LayoutView';
import { fetchListStoriesServices } from '../../services/list-stories-service';
import { useCollection } from '../../hooks/useCollection/useCollection';
import { Cover } from '../../components/BookCard/cover';
import SkeletonBookCard from '../../components/Skeleton/SkeletonBookCard';

export default function Library() {
  const fetchListStories = useCollection<Cover[]>(fetchListStoriesServices);

  const { colors } = useTheme();

  const navigation = useNavigation<StackNavigationType>();

  const handlePress = (story: Cover) => {
    return () => {
      navigation.navigate('Reader', {
        storyId: story.id,
        storyTitle: story.title,
      });
    };
  };

  return (
    <LayoutView fullHeight>
      <View style={[appLayout.paddingHeader]}>
        <Text style={[appTypography.h1, screenStyles.headerTitle, { color: colors.primary }]}>
          My Story Library 📚
        </Text>

        <FlatList
          data={fetchListStories.isLoading ? Array(6).fill(null) : fetchListStories?.data}
          renderItem={({ item }) => (
            <SkeletonBookCard isLoading={fetchListStories.isLoading}>
              {item ? (
                <BookCard story={item} onPress={handlePress(item)} />
              ) : null}
            </SkeletonBookCard>
          )}
          keyExtractor={(item, index) => item?.id ?? index.toString()}
          numColumns={2}
          contentContainerStyle={libraryStyle.listPadding}
          showsVerticalScrollIndicator={false}
          removeClippedSubviews={true}
          aria-busy />
      </View>
    </LayoutView>
  );
}
