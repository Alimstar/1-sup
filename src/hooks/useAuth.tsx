
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useSupabaseAuth } from './useSupabaseAuth';
import { AuthUser } from '@/services/supabaseAuth';

interface AuthContextType {
  user: AuthUser | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  loading: boolean;
  isAdmin: () => boolean;
  authenticate: (email: string, password: string) => boolean;
  rememberMe: boolean;
  updateUserProfile: (profile: Partial<AuthUser>) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, loading, signIn, signOut, isAuthenticated } = useSupabaseAuth();
  const [rememberMe, setRememberMe] = useState(false);

  const login = async (email: string, password: string): Promise<boolean> => {
    const result = await signIn(email, password);
    return !!result;
  };

  const logout = async (): Promise<void> => {
    await signOut();
  };

  const isAdmin = (): boolean => {
    return user?.role === 'admin';
  };

  // Legacy method for compatibility with existing LoginForm
  const authenticate = (email: string, password: string): boolean => {
    // This is a simplified check for demo purposes
    // In production, this should use the actual Supabase authentication
    return true; // Let the async login handle the real authentication
  };

  const updateUserProfile = (profile: Partial<AuthUser>): boolean => {
    // This would typically update the user profile in Supabase
    // For now, return true to maintain compatibility
    console.log('updateUserProfile called with:', profile);
    return true;
  };

  return (
    <AuthContext.Provider value={{
      user,
      login,
      logout,
      isAuthenticated,
      loading,
      isAdmin,
      authenticate,
      rememberMe,
      updateUserProfile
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
