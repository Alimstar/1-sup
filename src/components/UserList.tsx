
import React from 'react';
import { useUserActions } from '@/hooks/useUserActions';
import UserListContainer from './user/UserListContainer';
import OTPDialog from './user/OTPDialog';
import DeleteConfirmDialog from './user/DeleteConfirmDialog';

const UserList = () => {
  const {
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
  } = useUserActions();
  
  return (
    <div className="rounded-md border">
      <div className="bg-muted/50 p-4 border-b">
        <h3 className="text-lg font-medium">Liste des utilisateurs</h3>
        <p className="text-sm text-muted-foreground">Gérez les utilisateurs qui ont accès au système</p>
      </div>
      
      {/* User list container component */}
      <UserListContainer 
        users={users} 
        onDelete={handleDeleteUser} 
        onToggleAdmin={handleToggleAdmin} 
      />

      {/* Confirm dialog for user deletion */}
      <DeleteConfirmDialog 
        open={!!userToDelete && !showOtpDialog} 
        onOpenChange={(open) => !open && setUserToDelete(null)}
        onConfirm={handleDeleteConfirm}
      />
      
      {/* OTP verification dialog */}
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
