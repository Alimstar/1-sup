
import { useState, useEffect } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { useToast } from '@/hooks/use-toast'
import { Database } from '@/integrations/supabase/types'

type Machine = Database['public']['Tables']['machines']['Row']
type MachineInsert = Database['public']['Tables']['machines']['Insert']

export const useSupabaseMachines = () => {
  const [machines, setMachines] = useState<Machine[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string | null>(null)
  const { toast } = useToast()

  // Charger les machines
  const fetchMachines = async () => {
    try {
      const { data, error } = await supabase
        .from('machines')
        .select('*')
        .order('added_date', { ascending: false })

      if (error) throw error
      setMachines(data || [])
    } catch (error) {
      console.error('Error fetching machines:', error)
      toast({
        title: "Erreur",
        description: "Impossible de charger les machines",
        variant: "destructive"
      })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMachines()

    // S'abonner aux changements en temps réel
    const subscription = supabase
      .channel('machines-changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'machines'
      }, () => {
        fetchMachines()
      })
      .subscribe()

    return () => {
      supabase.removeChannel(subscription)
    }
  }, [])

  // Filtrer les machines
  const filteredMachines = machines.filter(machine => {
    const matchesSearch = searchTerm === '' || 
      machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      machine.ip.toString().includes(searchTerm) ||
      machine.location.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesFilter = !filterType || filterType === 'all' || machine.type === filterType
    
    return matchesSearch && matchesFilter
  })

  const addMachine = async (machineData: Omit<MachineInsert, 'added_by'>) => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) throw new Error('User not authenticated')

      const { error } = await supabase
        .from('machines')
        .insert({
          ...machineData,
          added_by: user.id
        })

      if (error) throw error
      
      toast({
        title: "Machine ajoutée",
        description: "La machine a été ajoutée avec succès"
      })
      
      return true
    } catch (error) {
      console.error('Error adding machine:', error)
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter la machine",
        variant: "destructive"
      })
      return false
    }
  }

  const updateMachine = async (id: string, updates: Partial<Machine>) => {
    try {
      const { error } = await supabase
        .from('machines')
        .update(updates)
        .eq('id', id)

      if (error) throw error
      
      toast({
        title: "Machine mise à jour",
        description: "La machine a été mise à jour avec succès"
      })
      
      return true
    } catch (error) {
      console.error('Error updating machine:', error)
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour la machine",
        variant: "destructive"
      })
      return false
    }
  }

  const deleteMachine = async (id: string) => {
    try {
      const { error } = await supabase
        .from('machines')
        .delete()
        .eq('id', id)

      if (error) throw error
      
      toast({
        title: "Machine supprimée",
        description: "La machine a été supprimée avec succès"
      })
      
      return true
    } catch (error) {
      console.error('Error deleting machine:', error)
      toast({
        title: "Erreur",
        description: "Impossible de supprimer la machine",
        variant: "destructive"
      })
      return false
    }
  }

  return {
    machines: filteredMachines,
    allMachines: machines,
    loading,
    addMachine,
    updateMachine,
    deleteMachine,
    searchTerm,
    setSearchTerm,
    filterType,
    setFilterType,
    refreshMachines: fetchMachines
  }
}
