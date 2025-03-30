
import React from 'react';
import { Shield } from 'lucide-react';

export const LoginHeader = () => {
  return (
    <div className="text-center mb-8">
      <div className="inline-flex items-center justify-center h-16 w-16 bg-blue-500 rounded-xl mb-4">
        <Shield className="h-8 w-8 text-white" />
      </div>
      <h1 className="text-2xl font-semibold">NetVision</h1>
      <p className="text-gray-500">Connectez-vous pour accéder au système</p>
    </div>
  );
};
