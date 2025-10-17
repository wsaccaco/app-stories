import { Text, View, Button, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useAuth } from '../../providers/AuthProvider';

export default function LoginScreen() {
  const { colors } = useTheme();
  const { setGuestMode } = useAuth();
  // Aquí iría el formulario y la llamada a Firebase:
  // const handleLogin = () => auth.signInWithEmailAndPassword(...)

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.primary }]}>Login de Usuario</Text>
      <Text style={{ color: colors.text, marginBottom: 20 }}>Accede para ver tu librería.</Text>
      {/* Aquí iría el botón de Sign In (simulado) */}
      <Button title="Login (Simulado)" onPress={() => alert('Lógica de Firebase aquí')} />

      <TouchableOpacity style={styles.guestButton} onPress={setGuestMode}>
        <Text style={[styles.guestText, { color: colors.text }]}>
          Continuar sin cuenta (Modo Invitado)
        </Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold' },
  guestButton: {
    marginTop: 30,
    padding: 10,
  },
  guestText: {
    fontSize: 16,
    textDecorationLine: 'underline',
    opacity: 0.7,
  },
});
