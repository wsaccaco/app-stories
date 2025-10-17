import { User } from 'firebase/auth';
import React, { useContext } from 'react';
import { useAuthProvider } from '../hooks/useAuth/useAuth';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (token: string, user: User) => Promise<void>;
  signOut: () => Promise<void>;
  isGuest: boolean;
  setGuestMode: () => Promise<void>;
}

const initialAuthContext: AuthContextType = {
  user: null,
  isLoading: true,
  isGuest: false,
  signIn: async () => {},
  signOut: async () => {},
  setGuestMode: async () => {},
};

export const AuthContext = React.createContext<AuthContextType>(initialAuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const auth = useAuthProvider();

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuthContext debe ser usado dentro de un AuthProvider');
  }

  return context;
};
