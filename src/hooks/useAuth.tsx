
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useSupabaseAuth } from './useSupabaseAuth';
import { AuthUser } from '@/services/supabaseAuth';

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading, signIn, signOut, isAuthenticated } = useSupabaseAuth();

  const login = async (email: string, password: string): Promise<boolean> => {
    const result = await signIn(email, password);
    return !!result;
  };

  const logout = async (): Promise<void> => {
    await signOut();
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated,
      loading
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
