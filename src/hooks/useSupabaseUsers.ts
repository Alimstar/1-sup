
import { useState, useEffect } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { useToast } from '@/hooks/use-toast'
import { Database } from '@/integrations/supabase/types'

type Profile = Database['public']['Tables']['profiles']['Row']
type ProfileInsert = Database['public']['Tables']['profiles']['Insert']
type ProfileUpdate = Database['public']['Tables']['profiles']['Update']

export const useSupabaseUsers = () => {
  const [users, setUsers] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const { toast } = useToast()

  const fetchUsers = async () => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setUsers(data || [])
    } catch (error) {
      console.error('Error fetching users:', error)
      toast({
        title: "Erreur",
        description: "Impossible de charger les utilisateurs",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()

    // S'abonner aux changements en temps réel
    const subscription = supabase
      .channel('profiles-changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'profiles'
      }, () => {
        fetchUsers()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(subscription)
    }
  }, [])

  const addUser = async (userData: { email: string; password: string; full_name: string; role?: 'admin' | 'user' | 'supervisor'; department?: string }) => {
    try {
      // Créer l'utilisateur dans auth.users
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: userData.email,
        password: userData.password,
        options: {
          data: {
            full_name: userData.full_name
          }
        }
      })

      if (authError) throw authError

      if (authData.user) {
        // Mettre à jour le profil avec les informations supplémentaires
        const { error: profileError } = await supabase
          .from('profiles')
          .update({
            role: userData.role || 'user',
            department: userData.department,
            is_active: true
          })
          .eq('id', authData.user.id)

        if (profileError) throw profileError
      }
      
      toast({
        title: "Utilisateur ajouté",
        description: "L'utilisateur a été créé avec succès"
      })
      
      return true
    } catch (error) {
      console.error('Error adding user:', error)
      toast({
        title: "Erreur",
        description: "Impossible de créer l'utilisateur",
        variant: "destructive"
      })
      return false
    }
  }

  const updateUser = async (id: string, updates: ProfileUpdate) => {
    try {
      const { error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', id)

      if (error) throw error
      
      toast({
        title: "Utilisateur mis à jour",
        description: "L'utilisateur a été mis à jour avec succès"
      })
      
      return true
    } catch (error) {
      console.error('Error updating user:', error)
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour l'utilisateur",
        variant: "destructive"
      })
      return false
    }
  }

  const deleteUser = async (id: string) => {
    try {
      // Désactiver l'utilisateur au lieu de le supprimer
      const { error } = await supabase
        .from('profiles')
        .update({ is_active: false })
        .eq('id', id)

      if (error) throw error
      
      toast({
        title: "Utilisateur désactivé",
        description: "L'utilisateur a été désactivé avec succès"
      })
      
      return true
    } catch (error) {
      console.error('Error deactivating user:', error)
      toast({
        title: "Erreur",
        description: "Impossible de désactiver l'utilisateur",
        variant: "destructive"
      })
      return false
    }
  }

  const toggleUserStatus = async (id: string, isActive: boolean) => {
    return updateUser(id, { is_active: !isActive })
  }

  return {
    users,
    loading,
    addUser,
    updateUser,
    deleteUser,
    toggleUserStatus,
    refreshUsers: fetchUsers
  }
}
