import Library from "./src/app/Library/Library";
import useAppFonts from "./src/hooks/useFonts/useFonts";
import Splash from "./src/app/Splash/Splash";
import {NavigationContainer} from "@react-navigation/native";
import {createNativeStackNavigator, NativeStackNavigationProp} from "@react-navigation/native-stack";
import Reader from "./src/app/Reader/Reader";
import {useColorScheme} from "react-native";
import {useState} from "react";
import {appThemes} from "./src/theme/theme";

export type RootStackParamList = {
    Library: undefined;
    Reader: {
        storyId: string;
        storyTitle: string;
    };
};

export type StackNavigationType = NativeStackNavigationProp<RootStackParamList>;

const Stack = createNativeStackNavigator();

export default function App() {
    const colorScheme = useColorScheme();
    const [isDarkMode, setIsDarkMode] = useState(colorScheme === 'dark');
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) {
    return <Splash />;
  }

  return (
      <NavigationContainer theme={isDarkMode ? appThemes['dark'] : appThemes['light']}>
          <Stack.Navigator
              initialRouteName="Library"
              screenOptions={{
                  headerShown: false,
              }}
          >
              <Stack.Screen name="Library" component={Library} />

              <Stack.Screen name="Reader" component={Reader} />
          </Stack.Navigator>
      </NavigationContainer>
  );
}
