import useAppFonts from './src/hooks/useFonts/useFonts';
import Splash from './src/app/Splash/Splash';
import { NavigationContainer } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useColorScheme } from 'react-native';
import { useState } from 'react';
import { appThemes } from './src/theme/theme';
import RootNavigation from './src/navigation/RootNavigation';
import { AuthProvider } from './src/providers/AuthProvider';

export type RootStackParamList = {
  Library: undefined;
  Reader: {
    storyId: string;
    storyTitle: string;
  };
  ForgotPassword: undefined;
};

export type StackNavigationType = NativeStackNavigationProp<RootStackParamList>;

export default function App() {
  const colorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) {
    return <Splash />;
  }

  return (
    <AuthProvider>
      <NavigationContainer theme={isDarkMode ? appThemes['dark'] : appThemes['light']}>
        <RootNavigation />
      </NavigationContainer>
    </AuthProvider>
  );
}
