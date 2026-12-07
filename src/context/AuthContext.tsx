import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';
import { isLoggedIn, login, logout } from '../api/authService';
import type { LoginRequest } from '../types/loginRequest.interface';

type AuthContextType = {
  userLogged: boolean;
  signIn: (data: LoginRequest) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userLogged, setUserLogged] = useState(isLoggedIn);

  const value = useMemo<AuthContextType>(
    () => ({
      userLogged,
      signIn: async data => {
        await login(data);
        setUserLogged(true);
      },
      signOut: async () => {
        await logout();
        setUserLogged(false);
      },
    }),
    [userLogged],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}


export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de un AuthProvider');
  return ctx;
};
