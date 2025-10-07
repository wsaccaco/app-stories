import {Dimensions, Image, Text, View} from "react-native";
import {appLayout, appTypography, ThemeColors} from "../../theme/theme";
import screenStyles from "../../theme/screen-layout";
import bookCardStyles from "../BookCard/BookCard.styles";
import React, {FC, useState} from "react";
import {useTheme} from "@react-navigation/native";
import PlaybackControls from "../PlaybackControl/PlaybackControl";
import Pagination, {PaginationProps} from "../Pagination/Pagination";

interface PageBookProps extends PaginationProps {}

const PageBook: FC<PageBookProps> = ({ currentPage, totalPages }) => {
    const {colors} = useTheme()
    const [isPlay, setIsPlay] = useState(false)

    const { height } = Dimensions.get('window');

    return (
        <View style={{height}}>
            <Text style={[appTypography.h1, screenStyles.headerTitle, appLayout.paddingHeader, { color: colors.primary }]}>
                El Dragón Amigable
            </Text>

            <Text style={[appTypography.body, { color: colors.primary }, {paddingBottom: 24}]}>
                Había una vez un pequeño dragón llamado Chispa que vivía en un bosque de pinos gigantes.
            </Text>

            <View style={bookCardStyles.imageWrapper}>
                <Image
                    source={require('../../../assets/images/dragon_1.jpg')}
                    style={bookCardStyles.coverImage}
                />
            </View>

            <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingBottom: 20}}>
                <Pagination currentPage={currentPage} totalPages={totalPages} />
                <PlaybackControls isPlay={isPlay} togglePlayback={() => setIsPlay(!isPlay)}  />
            </View>
        </View>
    )
}

export default PageBook;