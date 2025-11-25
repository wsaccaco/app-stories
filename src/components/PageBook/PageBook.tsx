import { Dimensions, Text, View } from 'react-native';
import { appTypography } from '../../theme/theme';
import screenStyles from '../../theme/screen-layout';
import bookCardStyles from '../BookCard/BookCard.styles';
import React, { FC } from 'react';
import { useTheme } from '@react-navigation/native';
import PlaybackControls from '../PlaybackControl/PlaybackControl';
import Pagination, { PaginationProps } from '../Pagination/Pagination';
import { Page } from './story';
import { Image } from 'expo-image';
import { useAudioPlayer } from '../../hooks/useAudioPlayer/useAudioPlayer';

interface PageBookProps extends PaginationProps {
  page: Page;
  title?: string;
}

const PageBook: FC<PageBookProps> = ({
  currentPage,
  totalPages,
  onGoToPrevPage,
  onGoToNextPage,
  page,
  title,
}) => {
  const { colors } = useTheme();
  const { height } = Dimensions.get('window');
  const { isPlaying, togglePlayback } = useAudioPlayer({
    uri: page?.audioUrl,
    onPlaybackEnd: onGoToNextPage,
  });

  return (
    <View style={{ height }}>
      <View style={{ flex: 1, marginTop: 50 }}>
        <View>
          {currentPage === 1 && (
            <Text style={[appTypography.h1, screenStyles.headerTitle, { color: colors.primary }]}>
              {title}
            </Text>
          )}

          <Text style={[appTypography.body, { color: colors.primary }, { paddingBottom: 24 }]}>
            {page?.text}
          </Text>
        </View>

        <View style={[{ flex: 1, backgroundColor: '#CCC', overflow: 'hidden', borderRadius: 8 }]}>
          <Image
            source={{ uri: page?.imageUrl }}
            style={[bookCardStyles.coverImage, { height: '100%', width: '100%' }]}
            transition={500}
          />
        </View>
      </View>

      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 20,
        }}
      >
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onGoToPrevPage={onGoToPrevPage}
          onGoToNextPage={onGoToNextPage}
        />
        {page?.audioUrl && (
          <PlaybackControls isPaused={!isPlaying} onTogglePlayback={togglePlayback} />
        )}
      </View>
    </View>
  );
};

export default PageBook;
