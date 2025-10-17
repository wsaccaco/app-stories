import { createNativeStackNavigator } from '@react-navigation/native-stack';
import useAppFonts from '../hooks/useFonts/useFonts';
import Splash from '../app/Splash/Splash';
import AuthStack from './AuthStack';
import AppStack from './AppStack';
import { useAuthContext } from '../providers/AuthProvider';

const Stack = createNativeStackNavigator();

export default function RootNavigation() {
  const { isLoading, user } = useAuthContext();
  const fontsLoaded = useAppFonts();

  if (!fontsLoaded || isLoading) {
    return <Splash />;
  }

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {user ? (
        <Stack.Screen name="AppStack" component={AppStack} />
      ) : (
        <Stack.Screen name="AuthStack" component={AuthStack} />
      )}
    </Stack.Navigator>
  );
}
