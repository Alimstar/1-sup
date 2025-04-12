
import React from 'react';
import { CheckCircle, Shield, UserCog } from 'lucide-react';

export const getRoleIcon = (role: string) => {
  switch (role) {
    case 'admin':
      return <CheckCircle className="h-5 w-5 text-blue-500" />;
    case 'supervisor':
      return <Shield className="h-5 w-5 text-green-600" />;
    default:
      return <UserCog className="h-5 w-5 text-gray-500" />;
  }
};

export const getRoleName = (role: string): string => {
  switch (role) {
    case 'admin':
      return 'Administrateur';
    case 'supervisor':
      return 'Superviseur';
    default:
      return 'Utilisateur';
  }
};
