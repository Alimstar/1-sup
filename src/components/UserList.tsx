
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { mockUsers, User } from '@/utils/mockUsers';
import { Shield, ShieldCheck, UserCog, Trash2, UserPlus } from 'lucide-react';

const UserList = () => {
  const [users, setUsers] = useState<User[]>(mockUsers);
  const { toast } = useToast();
  
  const handleDeleteUser = (userId: string) => {
    // Ne pas permettre la suppression de l'administrateur principal
    if (userId === "admin1") {
      toast({
        title: "Action non autorisée",
        description: "L'administrateur principal ne peut pas être supprimé",
        variant: "destructive"
      });
      return;
    }
    
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
    toast({
      title: "Utilisateur supprimé",
      description: "L'utilisateur a été supprimé avec succès"
    });
  };
  
  const handleToggleAdmin = (userId: string) => {
    // Ne pas permettre de changer le rôle de l'administrateur principal
    if (userId === "admin1") {
      toast({
        title: "Action non autorisée",
        description: "Le rôle de l'administrateur principal ne peut pas être modifié",
        variant: "destructive"
      });
      return;
    }
    
    setUsers(prevUsers => 
      prevUsers.map(user => 
        user.id === userId 
          ? {...user, role: user.role === 'admin' ? 'user' : 'admin'} 
          : user
      )
    );
    
    const targetUser = users.find(user => user.id === userId);
    const newRole = targetUser?.role === 'admin' ? 'utilisateur' : 'administrateur';
    
    toast({
      title: "Rôle modifié",
      description: `Utilisateur promu au rôle de ${newRole}`
    });
  };
  
  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <ShieldCheck className="h-5 w-5 text-blue-500" />;
      case 'supervisor':
        return <Shield className="h-5 w-5 text-green-600" />;
      default:
        return <UserCog className="h-5 w-5 text-gray-500" />;
    }
  };
  
  return (
    <div className="rounded-md border">
      <div className="bg-muted/50 p-4 border-b">
        <h3 className="text-lg font-medium">Liste des utilisateurs</h3>
        <p className="text-sm text-muted-foreground">Gérez les utilisateurs qui ont accès au système</p>
      </div>
      
      <div className="divide-y">
        {users.map(user => (
          <div key={user.id} className="p-4 flex justify-between items-center">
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
                <span>
                  {user.role === 'admin' ? 'Administrateur' : 
                   user.role === 'supervisor' ? 'Superviseur' : 'Utilisateur'}
                </span>
              </div>
              
              <button
                onClick={() => handleToggleAdmin(user.id)}
                className="p-1.5 rounded-full hover:bg-blue-50 transition-colors"
                title={user.role === 'admin' ? "Rétrograder en utilisateur" : "Promouvoir en administrateur"}
              >
                <UserPlus className="h-4 w-4 text-blue-500" />
              </button>
              
              <button
                onClick={() => handleDeleteUser(user.id)}
                className="p-1.5 rounded-full hover:bg-red-50 transition-colors"
                title="Supprimer l'utilisateur"
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
