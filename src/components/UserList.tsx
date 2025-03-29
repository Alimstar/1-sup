
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { User } from '@/db/types';
import { useUsers } from '@/hooks/useUsers';
import { Shield, ShieldCheck, UserCog, Trash2, UserPlus, KeyRound } from 'lucide-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";

const UserList = () => {
  const { users, updateUser, deleteUser } = useUsers();
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const [userToPromote, setUserToPromote] = useState<string | null>(null);
  const [otpValue, setOtpValue] = useState("");
  const [showOtpDialog, setShowOtpDialog] = useState(false);
  const [actionType, setActionType] = useState<'delete' | 'promote'>('delete');
  const { toast } = useToast();
  
  // Génération du code OTP
  const generateOTP = (): string => {
    return Math.floor(100000 + Math.random() * 900000).toString();
  };
  
  // Stockage du code OTP pour vérification
  const [currentOTP, setCurrentOTP] = useState<string>("");
  
  const initiateOTPVerification = (type: 'delete' | 'promote', userId: string) => {
    const generatedOTP = generateOTP();
    setCurrentOTP(generatedOTP);
    setActionType(type);
    
    if (type === 'delete') {
      setUserToDelete(userId);
    } else {
      setUserToPromote(userId);
    }
    
    setShowOtpDialog(true);
    setOtpValue("");
    
    // En production, vous enverriez ce code par email ou SMS
    console.log(`Votre code de vérification pour ${type}: ${generatedOTP}`);
    toast({
      title: "Code de vérification généré",
      description: `Pour des raisons de démonstration, le code est: ${generatedOTP}`
    });
  };
  
  const verifyOTP = () => {
    if (otpValue === currentOTP) {
      if (actionType === 'delete' && userToDelete) {
        handleDeleteConfirm();
      } else if (actionType === 'promote' && userToPromote) {
        handleToggleAdminConfirm();
      }
      setShowOtpDialog(false);
    } else {
      toast({
        title: "Code incorrect",
        description: "Le code de vérification est invalide",
        variant: "destructive"
      });
    }
  };
  
  const handleDeleteConfirm = () => {
    if (userToDelete) {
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
  
  const handleToggleAdminConfirm = () => {
    if (userToPromote) {
      const user = users.find(u => u.id === userToPromote);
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
      setUserToPromote(null);
    }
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
    
    // Demander la vérification OTP pour la promotion en admin
    initiateOTPVerification('promote', userId);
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
                onClick={() => initiateOTPVerification('delete', user.id)}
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

      <AlertDialog open={!!userToDelete && !showOtpDialog} onOpenChange={(open) => !open && setUserToDelete(null)}>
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
      
      <Dialog open={showOtpDialog} onOpenChange={setShowOtpDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Vérification de sécurité</DialogTitle>
            <DialogDescription>
              {actionType === 'delete' 
                ? 'Veuillez entrer le code à 6 chiffres pour confirmer la suppression' 
                : 'Veuillez entrer le code à 6 chiffres pour confirmer le changement de rôle'}
            </DialogDescription>
          </DialogHeader>
          
          <div className="flex items-center justify-center py-4">
            <div className="flex flex-col items-center gap-2">
              <KeyRound className="h-10 w-10 text-blue-500 mb-2" />
              <InputOTP maxLength={6} value={otpValue} onChange={setOtpValue}>
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowOtpDialog(false)}>Annuler</Button>
            <Button onClick={verifyOTP}>Vérifier</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserList;
