import {useRoute} from "@react-navigation/native";
import LayoutView from "../../components/LayoutView/LayoutView";
import {Text, useColorScheme} from "react-native";
import {appThemes} from "../../theme/theme";

const Reader = () => {
    const colorScheme = useColorScheme();
    const theme = appThemes[colorScheme || 'light'];

    const route = useRoute();
    const {storyId, storyTitle} = route.params as { storyId: string, storyTitle: string };

    return (
        <LayoutView theme={theme}>
            <Text style={{color: theme.textPrimary}}>{storyId}</Text>
        </LayoutView>
    )
}

export default Reader;