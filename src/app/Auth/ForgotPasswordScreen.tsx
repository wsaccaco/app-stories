import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, Platform, TouchableOpacity } from 'react-native';
import { useTheme, useNavigation } from '@react-navigation/native';
import { useForm } from 'react-hook-form';
import { sendPasswordResetEmail } from 'firebase/auth';
import { auth } from '../../config/firebase';
import { useControlledInput } from '../../hooks/useControllerField/useControllerField';
import Button from '../../components/Button/Button';
import Input from '../../components/Input/Input';
import LayoutView from '../../components/LayoutView/LayoutView';
import { appTypography } from '../../theme/theme';
import { StackNavigationType } from '../../../App';
import { validationRules } from './validation-rules';
import styles from './ForgotPassword.styles';

interface ForgotPasswordFormData {
  email: string;
}

export default function ForgotPasswordScreen() {
  const { colors } = useTheme();
  const navigation = useNavigation<StackNavigationType>();
  const [isLoading, setIsLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { isValid },
  } = useForm<ForgotPasswordFormData>({
    defaultValues: { email: '' },
    mode: 'all',
  });

  const emailField = useControlledInput({
    control,
    name: 'email',
    rules: validationRules.email,
  });

  const onSendResetEmail = handleSubmit(async ({ email }) => {
    setIsLoading(true);
    try {
      await sendPasswordResetEmail(auth, email);

      Alert.alert(
        '¡Enlace Enviado!',
        `Hemos enviado un enlace para restablecer la contraseña a ${email}. Revisa tu bandeja de entrada.`,
      );

      navigation.goBack();
    } catch (error: any) {
      console.error('Error al enviar email de recuperación:', error);

      Alert.alert(
        'Instrucciones Enviadas',
        'Si este email está asociado a una cuenta, recibirás un enlace de recuperación en breve.',
      );
    } finally {
      setIsLoading(false);
    }
  });

  return (
    <LayoutView>
      <View style={styles.content}>
        <Text style={[appTypography.h1, styles.title, { color: colors.primary }]}>
          Restablecer Contraseña
        </Text>
        <Text style={[appTypography.body, styles.subtitle, { color: colors.text }]}>
          Ingresa el email asociado a tu cuenta. Te enviaremos un enlace de recuperación.
        </Text>

        <View style={styles.form}>
          <Input
            icon="mail-outline"
            placeholder="Email"
            autoCapitalize="none"
            keyboardType="email-address"
            editable={!isLoading}
            returnKeyType="done"
            onSubmitEditing={onSendResetEmail}
            {...emailField}
          />

          <Button
            title="Enviar Enlace de Recuperación"
            onPress={onSendResetEmail}
            variant="primary"
            isLoading={isLoading}
            disabled={!isValid || isLoading}
            style={{ marginTop: 24 }}
          />

          <View style={{ marginTop: 50 }}>
            <Button
              icon="arrow-back"
              title="Volver al inicio de sesión"
              onPress={() => navigation.goBack()}
              variant="ghost"
            />
          </View>
        </View>
      </View>
    </LayoutView>
  );
}
