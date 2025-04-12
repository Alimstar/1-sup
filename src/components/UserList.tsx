
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { User } from '@/db/types';
import { useUsers } from '@/hooks/useUsers';
import { useOTPVerification } from '@/hooks/useOTPVerification';
import UserListContainer from './user/UserListContainer';
import OTPDialog from './user/OTPDialog';
import DeleteConfirmDialog from './user/DeleteConfirmDialog';

const UserList = () => {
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
  
  return (
    <div className="rounded-md border">
      <div className="bg-muted/50 p-4 border-b">
        <h3 className="text-lg font-medium">Liste des utilisateurs</h3>
        <p className="text-sm text-muted-foreground">Gérez les utilisateurs qui ont accès au système</p>
      </div>
      
      <UserListContainer 
        users={users} 
        onDelete={handleDeleteUser} 
        onToggleAdmin={handleToggleAdmin} 
      />

      <DeleteConfirmDialog 
        open={!!userToDelete && !showOtpDialog} 
        onOpenChange={(open) => !open && setUserToDelete(null)}
        onConfirm={handleDeleteConfirm}
      />
      
      <OTPDialog 
        open={showOtpDialog} 
        onOpenChange={closeOtpDialog}
        otpValue={otpValue}
        onOtpChange={setOtpValue}
        onVerify={verifyOTP}
        actionType={actionType}
      />
    </div>
  );
};

export default UserList;
