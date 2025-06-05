
import { useState, useEffect } from 'react'
import { machineService, SupabaseMachine } from '@/services/supabaseMachines'
import { useSupabaseAuth } from './useSupabaseAuth'

export const useSupabaseMachines = () => {
  const { user } = useSupabaseAuth()
  const [machines, setMachines] = useState<SupabaseMachine[]>([])
  const [filteredMachines, setFilteredMachines] = useState<SupabaseMachine[]>([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterType, setFilterType] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  // Charger les machines depuis Supabase
  const loadMachines = async () => {
    setLoading(true)
    const data = await machineService.getAllMachines()
    setMachines(data)
    setLoading(false)
  }

  useEffect(() => {
    loadMachines()
  }, [])

  // Filtrer et rechercher les machines
  useEffect(() => {
    let result = [...machines]
    
    if (searchTerm) {
      result = result.filter(machine => 
        machine.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        machine.ip.includes(searchTerm) ||
        machine.location.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }
    
    if (filterType && filterType !== 'all') {
      result = result.filter(machine => machine.type === filterType)
    }
    
    setFilteredMachines(result)
  }, [machines, searchTerm, filterType])

  const addMachine = async (machineData: Omit<SupabaseMachine, 'id' | 'addedDate' | 'addedBy'>) => {
    if (!user) return false

    const newMachine = await machineService.addMachine({
      ...machineData,
      addedBy: user.id
    })

    if (newMachine) {
      await loadMachines() // Recharger les machines
      return true
    }
    return false
  }

  const updateMachine = async (updatedMachine: SupabaseMachine) => {
    const result = await machineService.updateMachine(updatedMachine)
    if (result) {
      await loadMachines() // Recharger les machines
      return true
    }
    return false
  }

  const deleteMachine = async (id: string) => {
    const success = await machineService.deleteMachine(id)
    if (success) {
      await loadMachines() // Recharger les machines
    }
    return success
  }

  return {
    machines: filteredMachines.length > 0 || searchTerm || filterType ? filteredMachines : machines,
    allMachines: machines,
    addMachine,
    updateMachine,
    deleteMachine,
    searchTerm,
    setSearchTerm,
    filterType,
    setFilterType,
    loading,
    refresh: loadMachines
  }
}
