
import React from 'react';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { AlertTriangle, X } from 'lucide-react';

interface LoginAlertProps {
  error: string;
  onDismiss: () => void;
}

export const LoginAlert = ({ error, onDismiss }: LoginAlertProps) => {
  return (
    <Alert variant="destructive" className="mb-6 pr-12 relative">
      <AlertTriangle className="h-4 w-4" />
      <AlertTitle className="font-medium">Connexion échouée</AlertTitle>
      <AlertDescription>
        {error}
      </AlertDescription>
      <button 
        onClick={onDismiss} 
        className="absolute right-4 top-4 rounded-full p-0.5 text-destructive hover:bg-destructive/10"
      >
        <X className="h-4 w-4" />
      </button>
    </Alert>
  );
};
