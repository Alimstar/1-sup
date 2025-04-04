
import { useState, useEffect } from 'react';
import { User } from '@/db/types';
import LocalStorageDB from '@/db/localStorageDB';

export const useUsers = () => {
  const db = LocalStorageDB.getInstance();
  const [users, setUsers] = useState<User[]>([]);

  // Charger les utilisateurs depuis la base de données
  useEffect(() => {
    const loadUsers = () => {
      const dbUsers = db.getUsers();
      setUsers(dbUsers);
    };
    
    loadUsers();
  }, []);

  // Obtenir l'adresse IP de l'utilisateur pour vérification
  const getClientIp = async (): Promise<string> => {
    try {
      // En production, vous pourriez utiliser un service comme ipify
      const response = await fetch('https://api.ipify.org?format=json');
      const data = await response.json();
      return data.ip;
    } catch (error) {
      console.error('Erreur lors de la récupération de l\'IP:', error);
      return '0.0.0.0'; // IP par défaut en cas d'erreur
    }
  };

  // Vérifier si l'IP est dans la liste blanche
  const isIpWhitelisted = (ip: string): boolean => {
    // Liste d'IPs autorisées - à configurer selon vos besoins
    const whitelistedIps = ['127.0.0.1', 'localhost', '::1'];
    
    // En environnement de développement, toujours autoriser
    if (process.env.NODE_ENV === 'development') {
      return true;
    }
    
    return whitelistedIps.includes(ip);
  };

  const addUser = async (userData: Omit<User, 'id' | 'createdAt'>) => {
    try {
      // Vérification de sécurité supplémentaire pour les rôles admin
      if (userData.role === 'admin') {
        const clientIp = await getClientIp();
        if (!isIpWhitelisted(clientIp)) {
          console.error('Tentative non autorisée de création d\'un administrateur depuis:', clientIp);
          return false;
        }
      }
      
      const newUser = db.addUser(userData);
      setUsers(db.getUsers());
      return true;
    } catch (error) {
      console.error('Error adding user:', error);
      return false;
    }
  };

  const updateUser = async (updatedUser: User) => {
    try {
      // Vérification de sécurité pour le changement de rôle
      if (updatedUser.role === 'admin') {
        const originalUser = db.getUserById(updatedUser.id);
        if (originalUser && originalUser.role !== 'admin') {
          const clientIp = await getClientIp();
          if (!isIpWhitelisted(clientIp)) {
            console.error('Tentative non autorisée de promotion en administrateur depuis:', clientIp);
            return false;
          }
        }
      }
      
      db.updateUser(updatedUser);
      setUsers(db.getUsers());
      return true;
    } catch (error) {
      console.error('Error updating user:', error);
      return false;
    }
  };

  const deleteUser = (id: string) => {
    try {
      // Vérifier si c'est l'administrateur principal
      if (id === 'admin1') {
        return false;
      }
      
      const success = db.deleteUser(id);
      if (success) {
        setUsers(db.getUsers());
      }
      return success;
    } catch (error) {
      console.error('Error deleting user:', error);
      return false;
    }
  };

  const getUserByEmail = (email: string) => {
    return db.getUserByEmail(email);
  };

  return {
    users,
    addUser,
    updateUser,
    deleteUser,
    getUserByEmail
  };
};
