import {Dimensions, Text, View} from "react-native";
import screenStyles from "../../theme/screen-layout";
import {ThemeColors} from "../../theme/theme";
import {FC} from "react";

interface LayoutViewProps extends React.PropsWithChildren {
    theme: ThemeColors
    fullHeight?: boolean
}

const LayoutView: FC<LayoutViewProps> = ({theme, fullHeight, children}) => {
  const { height } = Dimensions.get('window');

  return (
      <View style={[screenStyles.screen, {backgroundColor: theme.background, height: fullHeight ? height: undefined }]}>
          {children}
      </View>
  );
};

export default LayoutView;