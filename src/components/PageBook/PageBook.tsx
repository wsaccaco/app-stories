import { Dimensions, Image, Text, View } from 'react-native';
import { appLayout, appTypography } from '../../theme/theme';
import screenStyles from '../../theme/screen-layout';
import bookCardStyles from '../BookCard/BookCard.styles';
import React, { FC, useState } from 'react';
import { useTheme } from '@react-navigation/native';
import PlaybackControls from '../PlaybackControl/PlaybackControl';
import Pagination, { PaginationProps } from '../Pagination/Pagination';

interface PageBookProps extends PaginationProps {}

const PageBook: FC<PageBookProps> = ({
  currentPage,
  totalPages,
  onGoToPrevPage,
  onGoToNextPage,
}) => {
  const { colors } = useTheme();
  const [isPlay, setIsPlay] = useState(false);

  const { height } = Dimensions.get('window');

  return (
    <View style={{ height }}>
      <View style={{ flex: 1, marginTop: 50 }}>
        <View>
          <Text style={[appTypography.h1, screenStyles.headerTitle, { color: colors.primary }]}>
            El Dragón Amigable
          </Text>

          <Text style={[appTypography.body, { color: colors.primary }, { paddingBottom: 24 }]}>
            Había una vez un pequeño dragón llamado Chispa que vivía en un bosque de pinos gigantes.
            Que podra hacer cuando esto se transforme en lo que el mas teme Pero de que cosas debe
            ser para todomar todo lo que debe de hacer
          </Text>
        </View>

        <View style={[{ flex: 1, backgroundColor: 'blue', overflow: 'hidden', borderRadius: 8 }]}>
          <Image
            source={require('../../../assets/images/dragon_1.jpg')}
            style={[bookCardStyles.coverImage, { height: '100%', width: '100%' }]}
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
        <PlaybackControls isPlay={isPlay} togglePlayback={() => setIsPlay(!isPlay)} />
      </View>
    </View>
  );
};

export default PageBook;
