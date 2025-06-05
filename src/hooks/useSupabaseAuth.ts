
import { useState, useEffect } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { authService, AuthUser } from '@/services/supabaseAuth'

export const useSupabaseAuth = () => {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Vérifier l'utilisateur actuel au chargement
    authService.getCurrentUser().then((currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })

    // Écouter les changements d'authentification
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        const profile = await authService.getUserProfile(session.user.id)
        setUser(profile)
      } else if (event === 'SIGNED_OUT') {
        setUser(null)
      }
      setLoading(false)
    })

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    setLoading(true)
    const user = await authService.signIn(email, password)
    setUser(user)
    setLoading(false)
    return user
  }

  const signOut = async () => {
    setLoading(true)
    await authService.signOut()
    setUser(null)
    setLoading(false)
  }

  const signUp = async (email: string, password: string, fullName: string) => {
    setLoading(true)
    const user = await authService.signUp(email, password, fullName)
    setUser(user)
    setLoading(false)
    return user
  }

  return {
    user,
    loading,
    signIn,
    signOut,
    signUp,
    isAuthenticated: !!user
  }
}
