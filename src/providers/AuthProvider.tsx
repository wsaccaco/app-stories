import { User } from 'firebase/auth';
import React, { useContext } from 'react';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  signIn: (token: string, user: User) => Promise<void>;
  signOut: () => Promise<void>;
}

const initialAuthContext: AuthContextType = {
  user: null,
  isLoading: true,
  signIn: async () => {},
  signOut: async () => {},
};

export const AuthContext = React.createContext<AuthContextType>(initialAuthContext);
export const useAuthContext = (): AuthContextType => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuthContext debe ser usado dentro de un AuthProvider');
  }

  return context;
};
