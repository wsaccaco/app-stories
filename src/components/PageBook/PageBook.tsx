import {Dimensions, Image, Text, View} from "react-native";
import {appLayout, appTypography, ThemeColors} from "../../theme/theme";
import screenStyles from "../../theme/screen-layout";
import bookCardStyles from "../BookCard/BookCard.styles";
import React, {FC} from "react";

interface PageBookProps {
    theme: ThemeColors
}

const PageBook: FC<PageBookProps> = ({theme}) => {
    const { height } = Dimensions.get('window');

    return (
        <View style={{height}}>
            <Text style={[appTypography.h1, screenStyles.headerTitle, appLayout.paddingHeader, { color: theme.textPrimary }]}>
                El Dragón Amigable
            </Text>

            <Text style={[appTypography.body, { color: theme.textPrimary }, {paddingBottom: 24}]}>
                Había una vez un pequeño dragón llamado Chispa que vivía en un bosque de pinos gigantes.
            </Text>

            <View style={bookCardStyles.imageWrapper}>
                <Image
                    source={require('../../../assets/images/dragon_1.jpg')}
                    style={bookCardStyles.coverImage}
                />
            </View>
        </View>
    )
}

export default PageBook;