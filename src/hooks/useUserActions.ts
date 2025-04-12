
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { useUsers } from '@/hooks/useUsers';
import { useOTPVerification } from '@/hooks/useOTPVerification';
import { User } from '@/db/types';

export const useUserActions = () => {
  const { users, updateUser, deleteUser } = useUsers();
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const { toast } = useToast();
  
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
          title: "Action non autorisée",
          description: "L'administrateur principal ne peut pas être supprimé",
          variant: "destructive"
        });
        setUserToDelete(null);
        return;
      }
      
      const success = deleteUser(userToDelete);
      
      if (success) {
        toast({
          title: "Utilisateur supprimé",
          description: "L'utilisateur a été supprimé définitivement du système"
        });
      } else {
        toast({
          title: "Suppression échouée",
          description: "Une erreur s'est produite lors de la suppression de l'utilisateur",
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
        const newRole = user.role === 'admin' ? 'utilisateur' : 'administrateur';
        toast({
          title: "Rôle modifié",
          description: `Utilisateur promu au rôle de ${newRole}`
        });
      } else {
        toast({
          title: "Modification échouée",
          description: "Une erreur s'est produite lors de la modification du rôle",
          variant: "destructive"
        });
      }
    }
  };
  
  const handleToggleAdmin = (userId: string) => {
    if (userId === "admin1") {
      toast({
        title: "Action non autorisée",
        description: "Le rôle de l'administrateur principal ne peut pas être modifié",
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
