
import React from 'react';
import { Check, Shield, User } from 'lucide-react';
import { useLocalizationContext } from '@/contexts/LocalizationContext';

/**
 * Returns the appropriate icon component based on the user role
 * @param role User role string
 * @returns React component for the role icon
 */
export const getRoleIcon = (role: string) => {
  switch (role) {
    case 'admin':
      return <Check className="h-5 w-5 text-blue-500" />;
    case 'supervisor':
      return <Shield className="h-5 w-5 text-green-600" />;
    default:
      return <User className="h-5 w-5 text-gray-500" />;
  }
};

/**
 * Custom hook that returns a localized display name for the user role
 */
export const useRoleName = () => {
  const { t } = useLocalizationContext();
  
  return (role: string): string => {
    switch (role) {
      case 'admin':
        return t('admin');
      case 'supervisor':
        return t('supervisor');
      default:
        return t('user');
    }
  };
};

/**
 * Returns a localized display name for the user role
 * @param role User role string
 * @returns Localized display name
 * @deprecated Use the useRoleName hook instead for localized role names
 */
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
