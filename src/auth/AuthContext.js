import { createContext, useContext, useMemo, useState } from 'react';
import {
  clearAuthenticatedUser,
  readAuthenticatedUser,
  setAuthenticatedUser,
} from './authSession';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readAuthenticatedUser);

  const value = useMemo(() => {
    const login = (nextUser) => {
      setUser(nextUser);
      setAuthenticatedUser(nextUser);
    };

    const logout = () => {
      setUser(null);
      clearAuthenticatedUser();
    };

    return {
      user,
      isAuthenticated: Boolean(user),
      login,
      logout,
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }

  return context;
}