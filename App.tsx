import Library from "./src/app/Library/Library";
import useAppFonts from "./src/hooks/useFonts/useFonts";
import Splash from "./src/app/Splash/Splash";
import {NavigationContainer, useRoute} from "@react-navigation/native";
import {createNativeStackNavigator, NativeStackNavigationProp} from "@react-navigation/native-stack";
import {Text} from "react-native";
import LayoutView from "./src/components/LayoutView/LayoutView";
import Reader from "./src/app/Reader/Reader";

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
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded) {
    return <Splash />;
  }

  return (
      <NavigationContainer>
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
