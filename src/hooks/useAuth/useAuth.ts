import { useState, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '../../config/firebase';

const USER_TOKEN_KEY = 'user_auth_token';

export const useAuthProvider = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isGuest, setIsGuest] = useState(false);

  const setGuestMode = async () => {
    setIsGuest(true);
    setIsLoading(false);
  };

  // 1. Cargar el estado de autenticación al inicio
  useEffect(() => {
    // Escucha los cambios de estado de Firebase
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
      } else {
        setUser(null);
        setIsGuest(false);
        // Opcional: Limpia el token de SecureStore al cerrar sesión
        await SecureStore.deleteItemAsync(USER_TOKEN_KEY);
      }
      setIsLoading(false);
    });

    return unsubscribe;
  }, []);

  // 2. Función para iniciar sesión y guardar el token
  const signIn = async (_token: string, newUser: User) => {
    // En una aplicación real, guardarías el token JWT aquí.
    // Firebase ya maneja la sesión con onAuthStateChanged, pero para una API externa, usarías:
    // await SecureStore.setItemAsync(USER_TOKEN_KEY, token);
    setUser(newUser);
  };

  // 3. Función para cerrar sesión
  const signOut = async () => {
    await auth.signOut();
    setUser(null);
    await SecureStore.deleteItemAsync(USER_TOKEN_KEY);
  };

  return { user, isLoading, isGuest, signIn, signOut, setGuestMode };
};
