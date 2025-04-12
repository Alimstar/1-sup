
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useUsers } from '@/hooks/useUsers';
import { useOTPVerification } from '@/hooks/useOTPVerification';
import { User } from '@/db/types';
import { useLocalizationContext } from '@/contexts/LocalizationContext';

export const useUserActions = () => {
  const { users, updateUser, deleteUser } = useUsers();
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const { toast } = useToast();
  const { t } = useLocalizationContext();
  
  const handleVerifySuccess = (type: 'delete' | 'promote', targetId: string) => {
    if (type === 'delete') {
      setUserToDelete(targetId);
    } else if (type === 'promote') {
      handleToggleAdminConfirm(targetId);
    }
  };
  
  const {
    otpValue,
    setOtpValue,
    showOtpDialog,
    actionType,
    initiateOTPVerification,
    verifyOTP,
    closeOtpDialog
  } = useOTPVerification({ onVerifySuccess: handleVerifySuccess });
  
  const handleDeleteConfirm = () => {
    if (userToDelete) {
      if (userToDelete === "admin1") {
        toast({
          title: t('actionNotAllowed'),
          description: t('primaryAdminDeletion'),
          variant: "destructive"
        });
        setUserToDelete(null);
        return;
      }
      
      const success = deleteUser(userToDelete);
      
      if (success) {
        toast({
          title: t('userDeleted'),
          description: t('userDeletedDescription')
        });
      } else {
        toast({
          title: t('deletionFailed'),
          description: t('deletionFailedDescription'),
          variant: "destructive"
        });
      }
      
      setUserToDelete(null);
    }
  };
  
  const handleToggleAdminConfirm = (userId: string) => {
    const user = users.find(u => u.id === userId);
    if (user) {
      const updatedUser: User = {
        ...user,
        role: user.role === 'admin' ? 'user' as const : 'admin' as const
      };
      
      const success = updateUser(updatedUser);
      
      if (success) {
        const newRole = user.role === 'admin' ? t('user') : t('admin');
        toast({
          title: t('roleChanged'),
          description: t('roleChangedDescription', { role: newRole })
        });
      } else {
        toast({
          title: t('roleChangeFailed'),
          description: t('roleChangeFailedDescription'),
          variant: "destructive"
        });
      }
    }
  };
  
  const handleToggleAdmin = (userId: string) => {
    if (userId === "admin1") {
      toast({
        title: t('actionNotAllowed'),
        description: t('primaryAdminRoleChange'),
        variant: "destructive"
      });
      return;
    }
    
    initiateOTPVerification('promote', userId);
  };
  
  const handleDeleteUser = (userId: string) => {
    initiateOTPVerification('delete', userId);
  };

  return {
    users,
    userToDelete,
    showOtpDialog,
    otpValue,
    actionType,
    setUserToDelete,
    handleDeleteConfirm,
    handleToggleAdmin,
    handleDeleteUser,
    setOtpValue,
    verifyOTP,
    closeOtpDialog
  };
};
