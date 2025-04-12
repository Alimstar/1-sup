
import React from 'react';
import { User } from '@/db/types';
import UserListItem from './UserListItem';

interface UserListContainerProps {
  users: User[];
  onDelete: (userId: string) => void;
  onToggleAdmin: (userId: string) => void;
}

const UserListContainer = ({ users, onDelete, onToggleAdmin }: UserListContainerProps) => {
  return (
    <div className="divide-y">
      {users.map(user => (
        <UserListItem 
          key={user.id} 
          user={user} 
          onDelete={onDelete} 
          onToggleAdmin={onToggleAdmin} 
        />
      ))}
      
      {users.length === 0 && (
        <div className="p-8 text-center text-muted-foreground">
          Aucun utilisateur trouvé. Utilisez le formulaire ci-dessus pour ajouter des utilisateurs.
        </div>
      )}
    </div>
  );
};

export default UserListContainer;
