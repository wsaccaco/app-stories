import {
  Text,
  View,
  TouchableOpacity,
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
import Input from '../../components/Input/Input';
import styles from './LoginScreen.styles';

export default function LoginScreen() {
  const { colors } = useTheme();
  const { setGuestMode } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onLogin = async () => {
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

  const onRegister = async () => {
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

  const onGoogleLogin = async () => {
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

  const onAppleLogin = async () => {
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

  const onFacebookLogin = async () => {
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

            <View style={styles.form}>
              <Input
                icon="mail-outline"
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                editable={!isLoading}
                returnKeyType="next"
              />

              <Input
                icon="lock-closed-outline"
                placeholder="Contraseña"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={showPassword}
                autoCapitalize="none"
                editable={!isLoading}
                returnKeyType="done"
                onSubmitEditing={onLogin}
                isPassword={showPassword}
                showPasswordToggle
                onTogglePassword={() => setShowPassword(!showPassword)}
              />

              <Button
                title="Iniciar Sesión"
                onPress={onLogin}
                variant="primary"
                isLoading={isLoading}
                disabled
                style={{ marginTop: 8 }}
              />

              <Button
                title="Crear Cuenta"
                onPress={onRegister}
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
                onPress={onGoogleLogin}
                disabled={isLoading}
              >
                <Ionicons name="logo-google" size={24} color="#DB4437" />
              </TouchableOpacity>

              {Platform.OS === 'ios' && (
                <TouchableOpacity
                  style={[styles.socialButton, { backgroundColor: '#000' }]}
                  onPress={onAppleLogin}
                  disabled={isLoading}
                >
                  <Ionicons name="logo-apple" size={24} color="#fff" />
                </TouchableOpacity>
              )}

              <TouchableOpacity
                style={[styles.socialButton, { backgroundColor: '#1877F2' }]}
                onPress={onFacebookLogin}
                disabled={isLoading}
              >
                <Ionicons name="logo-facebook" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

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
