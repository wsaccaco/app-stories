import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  Alert,
  Platform,
  KeyboardAvoidingView,
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from 'react-native';
import { useTheme } from '@react-navigation/native';
import { useAuth } from '../../providers/AuthProvider';
import { useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { Ionicons } from '@expo/vector-icons';
import Button from '../../components/Button/Button';

export default function LoginScreen() {
  const { colors } = useTheme();
  const { setGuestMode } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // ============ LOGIN CON EMAIL/PASSWORD ============
  const handleLogin = async () => {
    Keyboard.dismiss();
    if (!email || !password) {
      Alert.alert('Error', 'Por favor ingresa email y contraseña');
      return;
    }

    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error: any) {
      console.error('Error al iniciar sesión:', error);
      let errorMessage = 'No se pudo iniciar sesión';

      if (error.code === 'auth/user-not-found') {
        errorMessage = 'Usuario no encontrado';
      } else if (error.code === 'auth/wrong-password') {
        errorMessage = 'Contraseña incorrecta';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Email inválido';
      } else if (error.code === 'auth/user-disabled') {
        errorMessage = 'Esta cuenta ha sido deshabilitada';
      }

      Alert.alert('Error', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async () => {
    Keyboard.dismiss();
    if (!email || !password) {
      Alert.alert('Error', 'Por favor ingresa email y contraseña');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    setIsLoading(true);
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      Alert.alert('¡Bienvenido!', 'Cuenta creada exitosamente');
    } catch (error: any) {
      console.error('Error al registrarse:', error);

      let errorMessage = 'No se pudo crear la cuenta';
      if (error.code === 'auth/email-already-in-use') {
        errorMessage = 'Este email ya está registrado';
      } else if (error.code === 'auth/invalid-email') {
        errorMessage = 'Email inválido';
      } else if (error.code === 'auth/weak-password') {
        errorMessage = 'La contraseña es muy débil';
      }

      Alert.alert('Error', errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  // ============ LOGIN CON GOOGLE ============
  const handleGoogleLogin = async () => {
    setIsLoading(true);
    try {
      Alert.alert(
        'Google Login',
        'Para implementar login con Google necesitas:\n\n' +
          '1. Instalar: @react-native-google-signin/google-signin\n' +
          '2. Configurar OAuth en Firebase Console\n' +
          '3. Obtener Web Client ID\n\n' +
          '¿Quieres que te muestre cómo?',
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo iniciar sesión con Google');
    } finally {
      setIsLoading(false);
    }
  };

  // ============ LOGIN CON APPLE ============
  const handleAppleLogin = async () => {
    setIsLoading(true);
    try {
      if (Platform.OS === 'ios') {
        Alert.alert(
          'Apple Login',
          'Para implementar login con Apple necesitas:\n\n' +
            '1. Instalar: expo-apple-authentication\n' +
            '2. Configurar en Firebase Console\n' +
            '3. Solo funciona en iOS 13+',
        );
      } else {
        Alert.alert('No disponible', 'Apple Sign-In solo está disponible en iOS');
      }
    } catch (error) {
      Alert.alert('Error', 'No se pudo iniciar sesión con Apple');
    } finally {
      setIsLoading(false);
    }
  };

  // ============ LOGIN CON FACEBOOK ============
  const handleFacebookLogin = async () => {
    setIsLoading(true);
    try {
      Alert.alert(
        'Facebook Login',
        'Para implementar login con Facebook necesitas:\n\n' +
          '1. Instalar: react-native-fbsdk-next\n' +
          '2. Crear app en Facebook Developers\n' +
          '3. Configurar en Firebase Console',
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo iniciar sesión con Facebook');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.content}>
            <Text style={[styles.title, { color: colors.primary }]}>Bienvenido</Text>
            <Text style={[styles.subtitle, { color: colors.text }]}>
              Inicia sesión para acceder a tu librería
            </Text>

            {/* ========== FORMULARIO EMAIL/PASSWORD ========== */}
            <View style={styles.form}>
              <View
                style={[
                  styles.inputContainer,
                  { borderColor: colors.border, backgroundColor: colors.background + '90' },
                ]}
              >
                <Ionicons
                  name="mail-outline"
                  size={20}
                  color={colors.text}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Email"
                  placeholderTextColor={colors.text + '90'}
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  editable={!isLoading}
                  returnKeyType="next"
                />
              </View>

              <View
                style={[
                  styles.inputContainer,
                  { borderColor: colors.border, backgroundColor: colors.background + '90' },
                ]}
              >
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color={colors.text}
                  style={styles.inputIcon}
                />
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Contraseña"
                  placeholderTextColor={colors.text + '90'}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  editable={!isLoading}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />
                <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                  <Ionicons
                    name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                    size={20}
                    color={colors.text}
                    style={styles.inputIcon}
                  />
                </TouchableOpacity>
              </View>

              <Button
                title="Iniciar Sesión"
                onPress={handleLogin}
                variant="primary"
                isLoading={isLoading}
                disabled
                style={{ marginTop: 8 }}
              />

              <Button
                title="Crear Cuenta"
                onPress={handleRegister}
                variant="outline"
                disabled={isLoading}
                style={{ marginTop: 12 }}
              />
            </View>

            {/* ========== DIVIDER ========== */}
            <View style={styles.divider}>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
              <Text style={[styles.dividerText, { color: colors.text }]}>o continúa con</Text>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            </View>

            {/* ========== BOTONES SOCIAL LOGIN ========== */}
            <View style={styles.socialButtons}>
              <TouchableOpacity
                style={[styles.socialButton, { backgroundColor: '#fff', borderColor: '#ddd' }]}
                onPress={handleGoogleLogin}
                disabled={isLoading}
              >
                <Ionicons name="logo-google" size={24} color="#DB4437" />
              </TouchableOpacity>

              {Platform.OS === 'ios' && (
                <TouchableOpacity
                  style={[styles.socialButton, { backgroundColor: '#000' }]}
                  onPress={handleAppleLogin}
                  disabled={isLoading}
                >
                  <Ionicons name="logo-apple" size={24} color="#fff" />
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[styles.socialButton, { backgroundColor: '#1877F2' }]}
                onPress={handleFacebookLogin}
                disabled={isLoading}
              >
                <Ionicons name="logo-facebook" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* ========== MODO INVITADO ========== */}

            <Button
              title="Continuar sin cuenta"
              icon={<Ionicons name="person-outline" size={16} color={colors.text} />}
              onPress={setGuestMode}
              variant="ghost"
              fullWidth={false}
              style={{ marginBottom: 20 }}
            />
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    minHeight: 600,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 32,
    opacity: 0.7,
    textAlign: 'center',
  },
  form: {
    width: '100%',
    maxWidth: 400,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    height: 50,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 16,
    marginBottom: 16,
    backgroundColor: '#f9f9f9',
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    height: '100%',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    maxWidth: 400,
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 16,
    fontSize: 14,
    opacity: 0.6,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 16,
    marginBottom: 24,
  },
  socialButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
  },
});
