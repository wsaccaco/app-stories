import {Text, View} from "react-native";
import screenStyles from "../../theme/screen-layout";
import {ThemeColors} from "../../theme/theme";
import {FC} from "react";

interface LayoutViewProps extends React.PropsWithChildren {
    theme: ThemeColors
}

const LayoutView: FC<LayoutViewProps> = ({theme, children}) => {
  return (
      <View style={[screenStyles.screen, {backgroundColor: theme.background}]}>
          {children}
      </View>
  );
};

export default LayoutView;