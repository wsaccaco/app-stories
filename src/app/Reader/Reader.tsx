import { useRoute } from '@react-navigation/native';
import LayoutView from '../../components/LayoutView/LayoutView';
import { Dimensions, FlatList, View } from 'react-native';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import PageBook from '../../components/PageBook/PageBook';
import { useCollection } from '../../hooks/useCollection/useCollection';
import { Story } from '../../components/PageBook/story';
import { fetchStoryService } from '../../services/story-service';
import { useAudioPlayer } from '../../hooks/useAudioPlayer/useAudioPlayer';
import { useAudioPreloader } from '../../hooks/useAudioPreloader/useAudioPreloader';

const { height: screenHeight } = Dimensions.get('window');

const Reader = () => {
  const route = useRoute();
  const [currentPage, setCurrentPage] = useState(0);
  const [autoPlayEnabled, setAutoPlayEnabled] = useState(true);
  const flatListRef = useRef<FlatList>(null);
  const { storyId, storyTitle } = route.params as { storyId: string; storyTitle: string };

  const story = useCollection<Story | null>(fetchStoryService, storyId);
  const totalPages = story.data?.pages.length || 0;
  const audioUri = story.data?.pages[currentPage]?.audioUrl;
  const nextAudioUri = story.data?.pages[currentPage + 1]?.audioUrl;

  useAudioPreloader(nextAudioUri);

  const { isPlaying, isLoading, didJustFinish, togglePlayback, stop } = useAudioPlayer({
    uri: audioUri,
    autoPlay: autoPlayEnabled,
  });

  const scrollToPage = (index: number) => {
    if (flatListRef.current) {
      flatListRef.current.scrollToIndex({
        index,
        animated: true,
      });
      setCurrentPage(index);
    }
  };

  const goToNextPage = useCallback(() => {
    const nextIndex = currentPage + 1;
    if (nextIndex < totalPages) {
      stop();
      scrollToPage(nextIndex);
    }
  }, [currentPage, totalPages, stop]);

  const goToPrevPage = useCallback(() => {
    const prevIndex = currentPage - 1;
    if (prevIndex >= 0) {
      stop();
      scrollToPage(prevIndex);
    }
  }, [currentPage, stop]);

  useEffect(() => {
    if (didJustFinish) {
      goToNextPage();
    }
  }, [didJustFinish, goToNextPage]);

  const handleTogglePlayback = () => {
    if (isPlaying) {
      setAutoPlayEnabled(false);
    } else {
      setAutoPlayEnabled(true);
    }
    togglePlayback();
  };

  const handleMomentumScrollEnd = (event: any) => {
    const offsetY = event.nativeEvent.contentOffset.y;
    const pageIndex = Math.round(offsetY / screenHeight);
    setCurrentPage(pageIndex);
  };

  return (
    <LayoutView>
      <FlatList
        ref={flatListRef}
        data={story.data?.pages}
        keyExtractor={(item, index) => index.toString()}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        renderItem={({ item, index }) => (
          <PageBook
            currentPage={index}
            page={item}
            title={storyTitle}
            totalPages={totalPages}
            onGoToNextPage={goToNextPage}
            onGoToPrevPage={goToPrevPage}
            isPlaying={isPlaying}
            isLoading={isLoading}
            didJustFinish={didJustFinish}
            togglePlayback={handleTogglePlayback}
          />
        )}
      />
    </LayoutView>
  );
};

export default Reader;
