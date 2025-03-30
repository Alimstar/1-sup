
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LocalStorageDB from '@/db/localStorageDB';

interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: 'admin' | 'user' | 'supervisor';
}

export const useAuth = () => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const db = LocalStorageDB.getInstance();

  useEffect(() => {
    const checkAuth = () => {
      try {
        const storedUser = localStorage.getItem('currentUser');
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error('Erreur lors de la vérification de l\'authentification:', error);
        localStorage.removeItem('currentUser');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = (userData: AuthUser) => {
    localStorage.setItem('currentUser', JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
    navigate('/login');
  };

  const authenticate = (email: string, password: string): boolean => {
    const user = db.getUserByEmail(email);
    return user ? user.password === password : false;
  };

  const isAuthenticated = (): boolean => {
    return user !== null;
  };

  const isAdmin = (): boolean => {
    return user?.role === 'admin';
  };

  const isSupervisor = (): boolean => {
    return user?.role === 'supervisor';
  };

  return {
    user,
    loading,
    login,
    logout,
    authenticate,
    isAuthenticated,
    isAdmin,
    isSupervisor
  };
};
