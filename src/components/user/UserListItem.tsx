
import React from 'react';
import { User } from '@/db/types';
import { UserPlus, Trash2, Shield } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { getRoleIcon, useRoleName } from '@/utils/userRoleIcons';
import { useLocalizationContext } from '@/contexts/LocalizationContext';

interface UserListItemProps {
  user: User;
  onDelete: (userId: string) => void;
  onToggleAdmin: (userId: string) => void;
}

const UserListItem = ({ user, onDelete, onToggleAdmin }: UserListItemProps) => {
  const { toast } = useToast();
  const { t } = useLocalizationContext();
  const getRoleName = useRoleName();
  
  const handleToggleAdmin = () => {
    if (user.id === "admin1") {
      toast({
        title: t('actionNotAllowed'),
        description: t('primaryAdminRoleChange'),
        variant: "destructive"
      });
      return;
    }
    
    onToggleAdmin(user.id);
  };
  
  const handleDelete = () => {
    onDelete(user.id);
  };

  // Determine if user is the primary admin
  const isPrimaryAdmin = user.id === "admin1";

  return (
    <div className="p-4 flex justify-between items-center hover:bg-muted/30 transition-colors">
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
          {user.fullName.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <p className="font-medium">{user.fullName}</p>
          <p className="text-sm text-muted-foreground">{user.email}</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 bg-muted/60 px-2 py-1 rounded text-xs">
          {getRoleIcon(user.role)}
          <span>{getRoleName(user.role)}</span>
        </div>
        
        <button
          onClick={handleToggleAdmin}
          className={`p-1.5 rounded-full transition-colors ${isPrimaryAdmin ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-50'}`}
          title={user.role === 'admin' ? t('demoteToUser') : t('promoteToAdmin')}
          disabled={isPrimaryAdmin}
        >
          <UserPlus className="h-4 w-4 text-blue-500" />
        </button>
        
        <button
          onClick={handleDelete}
          className={`p-1.5 rounded-full transition-colors ${isPrimaryAdmin ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-50'}`}
          title={t('deleteUser')}
          disabled={isPrimaryAdmin}
        >
          <Trash2 className="h-4 w-4 text-red-500" />
        </button>
      </div>
    </div>
  );
};

export default UserListItem;
