
import { supabase } from '@/integrations/supabase/client'
import { User } from '@/db/types'

export interface AuthUser {
  id: string
  email: string
  fullName: string
  role: 'admin' | 'user' | 'supervisor'
  department?: string
  isActive?: boolean
}

export const authService = {
  async signIn(email: string, password: string): Promise<AuthUser | null> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) {
        console.error('Sign in error:', error)
        return null
      }

      if (data.user) {
        const profile = await this.getUserProfile(data.user.id)
        return profile
      }

      return null
    } catch (error) {
      console.error('Sign in error:', error)
      return null
    }
  },

  async signOut(): Promise<void> {
    const { error } = await supabase.auth.signOut()
    if (error) {
      console.error('Sign out error:', error)
    }
  },

  async getCurrentUser(): Promise<AuthUser | null> {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        const profile = await this.getUserProfile(user.id)
        return profile
      }

      return null
    } catch (error) {
      console.error('Get current user error:', error)
      return null
    }
  },

  async getUserProfile(userId: string): Promise<AuthUser | null> {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single()

      if (error) {
        console.error('Get profile error:', error)
        return null
      }

      return {
        id: data.id,
        email: data.email,
        fullName: data.full_name,
        role: data.role,
        department: data.department || undefined,
        isActive: data.is_active || undefined
      }
    } catch (error) {
      console.error('Get profile error:', error)
      return null
    }
  },

  async signUp(email: string, password: string, fullName: string): Promise<AuthUser | null> {
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName
          }
        }
      })

      if (error) {
        console.error('Sign up error:', error)
        return null
      }

      if (data.user) {
        // L'utilisateur sera créé automatiquement dans la table profiles grâce au trigger
        const profile = await this.getUserProfile(data.user.id)
        return profile
      }

      return null
    } catch (error) {
      console.error('Sign up error:', error)
      return null
    }
  }
}
