
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { Database } from '@/integrations/supabase/types';

type Profile = Database['public']['Tables']['profiles']['Row'];
type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: 'admin' | 'user' | 'supervisor';
  department?: string;
  isActive: boolean;
  createdAt: string;
}

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Charger les utilisateurs depuis Supabase
  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      const mappedUsers: User[] = (data || []).map(profile => ({
        id: profile.id,
        fullName: profile.full_name,
        email: profile.email,
        role: profile.role as 'admin' | 'user' | 'supervisor',
        department: profile.department || undefined,
        isActive: profile.is_active ?? true,
        createdAt: profile.created_at || new Date().toISOString()
      }));

      setUsers(mappedUsers);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast({
        title: "Erreur",
        description: "Impossible de charger les utilisateurs",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();

    // S'abonner aux changements en temps réel
    const subscription = supabase
      .channel('profiles-changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'profiles'
      }, () => {
        fetchUsers();
      })
      .subscribe();

    return () => {
      supabase.removeChannel(subscription);
    };
  }, []);

  const addUser = async (userData: Omit<ProfileInsert, 'id'>) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .insert([userData]);

      if (error) throw error;
      
      toast({
        title: "Utilisateur ajouté",
        description: "L'utilisateur a été ajouté avec succès"
      });
      
      return true;
    } catch (error) {
      console.error('Error adding user:', error);
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter l'utilisateur",
        variant: "destructive"
      });
      return false;
    }
  };

  const updateUser = async (id: string, updates: Partial<Profile>) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: "Utilisateur mis à jour",
        description: "L'utilisateur a été mis à jour avec succès"
      });
      
      return true;
    } catch (error) {
      console.error('Error updating user:', error);
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour l'utilisateur",
        variant: "destructive"
      });
      return false;
    }
  };

  const deleteUser = async (id: string) => {
    try {
      // Dans Supabase, on désactive généralement les utilisateurs au lieu de les supprimer
      const { error } = await supabase
        .from('profiles')
        .update({ is_active: false })
        .eq('id', id);

      if (error) throw error;
      
      toast({
        title: "Utilisateur supprimé",
        description: "L'utilisateur a été désactivé avec succès"
      });
      
      return true;
    } catch (error) {
      console.error('Error deleting user:', error);
      toast({
        title: "Erreur",
        description: "Impossible de supprimer l'utilisateur",
        variant: "destructive"
      });
      return false;
    }
  };

  const toggleAdminStatus = async (id: string, isAdmin: boolean) => {
    return await updateUser(id, { 
      role: isAdmin ? 'admin' : 'user' 
    });
  };

  return {
    users: users.filter(user => user.isActive), // Ne montrer que les utilisateurs actifs
    allUsers: users,
    loading,
    addUser,
    updateUser,
    deleteUser,
    toggleAdminStatus,
    refreshUsers: fetchUsers
  };
};
