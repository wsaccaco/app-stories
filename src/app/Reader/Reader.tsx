import { useRoute } from '@react-navigation/native';
import LayoutView from '../../components/LayoutView/LayoutView';
import { Dimensions, FlatList, View } from 'react-native';
import React, { useRef, useState } from 'react';
import PageBook from '../../components/PageBook/PageBook';

const { height: screenHeight } = Dimensions.get('window');

const Reader = () => {
  const route = useRoute();
  const [currentParagraphIndex, setCurrentParagraphIndex] = useState(0);
  const flatListRef = useRef<FlatList>(null);
  const { storyId, storyTitle } = route.params as { storyId: string; storyTitle: string };
  const data = new Array(40).fill(null);
  const totalPages = data.length;

  const scrollToPage = (index: number) => {
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({
        index,
        animated: true,
      });
      setCurrentParagraphIndex(index);
    }
  };

  const goToNextPage = () => {
    const nextIndex = currentParagraphIndex + 1;
    if (nextIndex < totalPages) {
      scrollToPage(nextIndex);
    }
  };

  const goToPrevPage = () => {
    const prevIndex = currentParagraphIndex - 1;
    if (prevIndex >= 0) {
      scrollToPage(prevIndex);
    }
  };

  const handleMomentumScrollEnd = (event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const pageIndex = Math.round(offsetY / screenHeight);
    setCurrentParagraphIndex(pageIndex);
  };

  return (
    <LayoutView>
      <FlatList
        ref={flatListRef}
        data={data}
        keyExtractor={(item, index) => index.toString()}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        renderItem={({ item, index }) => (
          <PageBook
            currentPage={index + 1}
            totalPages={data.length}
            onGoToNextPage={goToNextPage}
            onGoToPrevPage={goToPrevPage}
          />
        )}
      />
    </LayoutView>
  );
};

export default Reader;
