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
import { useNavigation, useTheme } from '@react-navigation/native';
import { useAuth } from '../../providers/AuthProvider';
import { useEffect, useState } from 'react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { Ionicons } from '@expo/vector-icons';
import Button from '../../components/Button/Button';
import Input from '../../components/Input/Input';
import styles from './LoginScreen.styles';
import { useForm } from 'react-hook-form';
import { useControlledInput } from '../../hooks/useControllerField/useControllerField';
import { validationRules } from './validation-rules';
import { StackNavigationType } from '../../../App';

interface LoginFormData {
  email: string;
  password: string;
}

const getAuthErrorMessage = (errorCode: string): string => {
  const errorMessages: Record<string, string> = {
    'auth/user-not-found': 'Usuario no encontrado',
    'auth/wrong-password': 'Contraseña incorrecta',
    'auth/invalid-email': 'Email inválido',
    'auth/user-disabled': 'Esta cuenta ha sido deshabilitada',
    'auth/email-already-in-use': 'Este email ya está registrado',
    'auth/weak-password': 'La contraseña es muy débil',
    'auth/invalid-credential': 'Credenciales inválidas',
  };
  return errorMessages[errorCode] || 'Ha ocurrido un error';
};

export default function LoginScreen() {
  const { colors } = useTheme();
  const { setGuestMode } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const navigation = useNavigation<StackNavigationType>();

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<LoginFormData>({
    defaultValues: {
      email: '',
      password: '',
    },
    mode: 'all',
  });
  const emailField = useControlledInput({ control, name: 'email', rules: validationRules.email });
  const passwordField = useControlledInput({
    control,
    name: 'password',
    rules: validationRules.password,
  });

  const onLogin = handleSubmit(async ({ email, password }) => {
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
      const errorMessage = getAuthErrorMessage(error.code);
      Alert.alert('Error', errorMessage);
    } finally {
      setIsLoading(false);
    }
  });

  const onRegister = handleSubmit(async ({ email, password }) => {
    Keyboard.dismiss();
    console.log('onRegister', { email, password });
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
      const errorMessage = getAuthErrorMessage(error.code);
      Alert.alert('Error', errorMessage);
    } finally {
      setIsLoading(false);
    }
  });

  const onGoogleLogin = async () => {
    // Keyboard.dismiss();
    // setIsLoading(true);
    //
    // try {
    //   // 1. Obtener el idToken de Google Sign-In
    //   // La promesa devuelve el objeto de usuario de Google con el idToken
    //   const { data } = await GoogleSignin.signIn();
    //
    //   if (!data?.idToken) {
    //     throw new Error('Google Sign-In falló: No se recibió idToken.');
    //   }
    //
    //   // 2. Crear credencial de Firebase con el ID Token
    //   const googleCredential = GoogleAuthProvider.credential(data.idToken);
    //
    //   // 3. Iniciar sesión en Firebase usando la credencial
    //   await signInWithCredential(auth, googleCredential);
    //
    //   // Éxito
    //   Alert.alert('¡Bienvenido!', 'Inicio de sesión con Google exitoso.');
    // } catch (error: any) {
    //   console.error('Error al iniciar sesión con Google:', error);
    //   let errorMessage = 'No se pudo iniciar sesión con Google.';
    //
    //   if (error.code === 'DEVELOPER_ERROR' || error.message.includes('developer error')) {
    //     errorMessage = 'Error de configuración. Revisa tus IDs de cliente y el SHA-1.';
    //   }
    //
    //   Alert.alert('Error', errorMessage);
    // } finally {
    //   setIsLoading(false);
    // }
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

  const onForgotPassword = async () => {
    navigation.navigate('ForgotPassword');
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
              <View style={{ gap: 16 }}>
                <Input
                  icon="mail-outline"
                  placeholder="Email"
                  autoCapitalize="none"
                  keyboardType="email-address"
                  editable={!isLoading}
                  returnKeyType="next"
                  {...emailField}
                />

                <Input
                  icon="lock-closed-outline"
                  placeholder="Contraseña"
                  secureTextEntry={showPassword}
                  autoCapitalize="none"
                  editable={!isLoading}
                  returnKeyType="done"
                  onSubmitEditing={onLogin}
                  isPassword={showPassword}
                  showPasswordToggle
                  onTogglePassword={() => setShowPassword(!showPassword)}
                  {...passwordField}
                />
              </View>

              <Button
                title="¿Olvidaste tu contraseña?"
                onPress={onForgotPassword}
                variant="ghost"
              />

              <Button
                title="Iniciar Sesión"
                onPress={onLogin}
                variant="primary"
                isLoading={isLoading}
                disabled={!isValid}
                style={{ marginTop: 8 }}
              />

              <Button
                title="Crear Cuenta"
                onPress={onRegister}
                variant="outline"
                disabled={isLoading || !isValid}
                style={{ marginTop: 12 }}
              />
            </View>

            <View style={styles.divider}>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
              <Text style={[styles.dividerText, { color: colors.text }]}>o continúa con</Text>
              <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
            </View>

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
              icon="person-outline"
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
