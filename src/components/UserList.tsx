
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { mockUsers, User } from '@/utils/mockUsers';
import { Shield, ShieldCheck, UserCog, Trash2, UserPlus } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

const STORAGE_KEY = 'savedUsers';

const UserList = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const { toast } = useToast();
  
  // Charger les utilisateurs depuis localStorage ou utiliser mockUsers au démarrage
  useEffect(() => {
    const savedUsers = localStorage.getItem(STORAGE_KEY);
    if (savedUsers) {
      try {
        const parsedUsers = JSON.parse(savedUsers).map((user: any) => ({
          ...user,
          createdAt: user.createdAt ? new Date(user.createdAt) : undefined
        }));
        setUsers(parsedUsers);
      } catch (error) {
        console.error('Error loading users:', error);
        setUsers(mockUsers);
      }
    } else {
      setUsers(mockUsers);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockUsers));
    }
  }, []);

  // Mettre à jour localStorage à chaque changement d'utilisateurs
  useEffect(() => {
    if (users.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
    }
  }, [users]);
  
  const handleDeleteConfirm = () => {
    // Ne pas permettre la suppression de l'administrateur principal
    if (userToDelete === "admin1") {
      toast({
        title: "Action non autorisée",
        description: "L'administrateur principal ne peut pas être supprimé",
        variant: "destructive"
      });
      setUserToDelete(null);
      return;
    }
    
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userToDelete));
    toast({
      title: "Utilisateur supprimé",
      description: "L'utilisateur a été supprimé définitivement du système"
    });
    setUserToDelete(null);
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
                onClick={() => setUserToDelete(user.id)}
                className="p-1.5 rounded-full hover:bg-red-50 transition-colors"
                title="Supprimer l'utilisateur"
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </button>
            </div>
          </div>
        ))}
        
        {users.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            Aucun utilisateur trouvé. Utilisez le formulaire ci-dessus pour ajouter des utilisateurs.
          </div>
        )}
      </div>

      <AlertDialog open={!!userToDelete} onOpenChange={(open) => !open && setUserToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. L'utilisateur sera définitivement supprimé du système.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-red-600 hover:bg-red-700">
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default UserList;
