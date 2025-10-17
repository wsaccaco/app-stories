import { Text, View, Button, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';

export default function LoginScreen() {
  const { colors } = useTheme();
  // Aquí iría el formulario y la llamada a Firebase:
  // const handleLogin = () => auth.signInWithEmailAndPassword(...)

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.primary }]}>Login de Usuario</Text>
      <Text style={{ color: colors.text, marginBottom: 20 }}>Accede para ver tu librería.</Text>
      {/* Aquí iría el botón de Sign In (simulado) */}
      <Button title="Login (Simulado)" onPress={() => alert('Lógica de Firebase aquí')} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
});
