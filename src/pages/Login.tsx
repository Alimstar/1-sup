
import React, { useState } from 'react';
import { LoginForm } from '@/components/auth/LoginForm';
import { LoginHeader } from '@/components/auth/LoginHeader';
import { getDemoCredentials } from '@/utils/authUtils';

const Login = () => {
  // Fonction pour remplir automatiquement les informations de démonstration
  const fillDemoCredentials = (userType: 'admin' | 'user') => {
    const credentials = getDemoCredentials(userType);
    
    // Trigger "change" event with demo credentials
    const changeEvent = new CustomEvent('demoLogin', { 
      detail: credentials 
    });
    document.dispatchEvent(changeEvent);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-white p-4">
      <div className="w-full max-w-md">
        <LoginHeader />
        <LoginForm onDemoLogin={fillDemoCredentials} />
      </div>
    </div>
  );
};

export default Login;
