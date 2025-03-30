
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Shield, User, KeyRound, Save, HomeIcon } from 'lucide-react';

const Profile = () => {
  const { user, updateUserProfile } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState(user?.fullName || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const getRoleLabel = (role: string) => {
    switch (role) {
      case 'admin':
        return 'Administrateur';
      case 'supervisor':
        return 'Superviseur';
      default:
        return 'Utilisateur';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return <Shield className="h-5 w-5 text-red-500" />;
      case 'supervisor':
        return <Shield className="h-5 w-5 text-blue-500" />;
      default:
        return <User className="h-5 w-5 text-green-500" />;
    }
  };

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isEditing) {
      if (fullName.trim() === '') {
        toast({
          title: "Erreur",
          description: "Le nom complet ne peut pas être vide",
          variant: "destructive"
        });
        return;
      }

      if (newPassword || confirmPassword || currentPassword) {
        if (!currentPassword) {
          toast({
            title: "Mot de passe actuel requis",
            description: "Veuillez entrer votre mot de passe actuel pour le modifier",
            variant: "destructive"
          });
          return;
        }

        if (newPassword !== confirmPassword) {
          toast({
            title: "Erreur",
            description: "Les nouveaux mots de passe ne correspondent pas",
            variant: "destructive"
          });
          return;
        }
      }

      const success = updateUserProfile({
        fullName
      });

      if (success) {
        toast({
          title: "Profil mis à jour",
          description: "Vos informations ont été mises à jour avec succès"
        });
        setIsEditing(false);
      } else {
        toast({
          title: "Erreur",
          description: "Une erreur s'est produite lors de la mise à jour du profil",
          variant: "destructive"
        });
      }
    } else {
      setIsEditing(true);
    }
  };

  const cancelEditing = () => {
    setFullName(user?.fullName || '');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setIsEditing(false);
  };

  if (!user) return null;

  return (
    <Layout>
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-semibold">Mon Profil</h1>
          <Button variant="outline" onClick={() => navigate('/')} className="flex items-center gap-2">
            <HomeIcon className="h-4 w-4" />
            Retour au tableau de bord
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-1">
            <CardHeader className="text-center">
              <Avatar className="h-24 w-24 mx-auto mb-4">
                <AvatarFallback className="bg-blue-100 text-blue-700 text-xl">
                  {user.fullName.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              <CardTitle>{user.fullName}</CardTitle>
              <CardDescription className="flex items-center justify-center gap-1">
                {getRoleIcon(user.role)}
                <span>{getRoleLabel(user.role)}</span>
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-sm">
                  <span className="text-gray-500">Email:</span>
                  <p>{user.email}</p>
                </div>
                <div className="text-sm">
                  <span className="text-gray-500">Identifiant:</span>
                  <p>{user.id}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <form onSubmit={handleUpdateProfile}>
              <CardHeader>
                <CardTitle>Informations personnelles</CardTitle>
                <CardDescription>
                  Modifier vos informations personnelles
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Nom complet</Label>
                  <Input
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Adresse email</Label>
                  <Input
                    id="email"
                    value={user.email}
                    disabled
                  />
                  <p className="text-xs text-gray-500">L'email ne peut pas être modifié</p>
                </div>

                {isEditing && (
                  <div className="space-y-4 pt-4 border-t">
                    <h3 className="font-medium flex items-center gap-2">
                      <KeyRound className="h-4 w-4" />
                      Changer votre mot de passe
                    </h3>
                    <div className="space-y-2">
                      <Label htmlFor="currentPassword">Mot de passe actuel</Label>
                      <Input
                        id="currentPassword"
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="newPassword">Nouveau mot de passe</Label>
                      <Input
                        id="newPassword"
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirmer le nouveau mot de passe</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                      />
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter className="flex justify-between">
                {isEditing ? (
                  <>
                    <Button type="button" variant="outline" onClick={cancelEditing}>
                      Annuler
                    </Button>
                    <Button type="submit" className="flex items-center gap-2">
                      <Save className="h-4 w-4" />
                      Enregistrer
                    </Button>
                  </>
                ) : (
                  <Button type="submit" className="ml-auto">
                    Modifier
                  </Button>
                )}
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Profile;
