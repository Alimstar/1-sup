
import React from 'react';
import { User } from '@/db/types';
import UserListItem from './UserListItem';
import { useLocalizationContext } from '@/contexts/LocalizationContext';

interface UserListContainerProps {
  users: User[];
  onDelete: (userId: string) => void;
  onToggleAdmin: (userId: string) => void;
}

const UserListContainer = ({ users, onDelete, onToggleAdmin }: UserListContainerProps) => {
  const { t } = useLocalizationContext();
  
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
          {t('noUsersFound')}
        </div>
      )}
    </div>
  );
};

export default UserListContainer;
