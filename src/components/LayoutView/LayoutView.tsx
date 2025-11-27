import { Dimensions, Text, View } from 'react-native';
import screenStyles from '../../theme/screen-layout';
import { FC } from 'react';
import { useTheme } from '@react-navigation/native';

interface LayoutViewProps extends React.PropsWithChildren {
  fullHeight?: boolean;
}

const LayoutView: FC<LayoutViewProps> = ({ fullHeight, children }) => {
  const { colors } = useTheme();
  const { height } = Dimensions.get('window');

  return (
    <View
      style={[
        screenStyles.screen,
        { backgroundColor: colors.background, height: fullHeight ? height : undefined },
      ]}
    >
      {children}
    </View>
  );
};

export default LayoutView;
