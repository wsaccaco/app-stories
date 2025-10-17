import Library from '../app/Library/Library';
import Reader from '../app/Reader/Reader';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Library" component={Library} />
      <Stack.Screen name="Reader" component={Reader} />
    </Stack.Navigator>
  );
}
