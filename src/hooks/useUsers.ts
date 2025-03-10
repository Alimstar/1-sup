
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

  const addUser = (userData: Omit<User, 'id' | 'createdAt'>) => {
    try {
      const newUser = db.addUser(userData);
      setUsers(db.getUsers());
      return true;
    } catch (error) {
      console.error('Error adding user:', error);
      return false;
    }
  };

  const updateUser = (updatedUser: User) => {
    try {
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
