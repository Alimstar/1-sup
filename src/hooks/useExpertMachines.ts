
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Machine } from '@/db/types';
import { supabaseService } from '@/services/supabaseService';
import { useAdvancedToast } from '@/components/advanced/AdvancedToastProvider';
import { useCallback, useMemo, useState, useEffect } from 'react';

interface MachineFilters {
  type?: string;
  supervised?: boolean;
  searchTerm?: string;
  location?: string;
  sortBy?: keyof Machine;
  sortOrder?: 'asc' | 'desc';
}

interface MachineMetrics {
  total: number;
  online: number;
  offline: number;
  supervised: number;
  byType: Record<string, number>;
  byLocation: Record<string, number>;
  averageResponseTime: number;
  healthScore: number;
}

export const useExpertMachines = (filters?: MachineFilters) => {
  const queryClient = useQueryClient();
  const { showToast } = useAdvancedToast();
  const [optimisticUpdates, setOptimisticUpdates] = useState<Machine[]>([]);

  // Query principal avec stratégies de cache avancées
  const {
    data: machines = [],
    isLoading,
    error,
    refetch,
    isFetching,
    isStale
  } = useQuery({
    queryKey: ['expert-machines', filters],
    queryFn: () => supabaseService.getMachines(),
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: true,
    refetchInterval: 30 * 1000, // Actualisation automatique toutes les 30s
    retry: (failureCount, error) => {
      if (failureCount < 3) {
        showToast({
          type: 'warning',
          title: 'Tentative de reconnexion',
          description: `Essai ${failureCount + 1}/3`,
          duration: 2000
        });
        return true;
      }
      return false;
    },
    retryDelay: (attemptIndex) => Math.min(1000 * Math.pow(2, attemptIndex), 30000)
  });

  // Fusion des données réelles avec les mises à jour optimistes
  const mergedMachines = useMemo(() => {
    const realMachines = Array.isArray(machines) ? machines : [];
    const optimisticMap = new Map(optimisticUpdates.map(m => [m.id, m]));
    
    return realMachines.map(machine => 
      optimisticMap.has(machine.id) ? optimisticMap.get(machine.id)! : machine
    );
  }, [machines, optimisticUpdates]);

  // Filtrage et tri avancés
  const processedMachines = useMemo(() => {
    let result = [...mergedMachines];
    
    // Filtrage
    if (filters?.type && filters.type !== 'all') {
      result = result.filter(m => m.type === filters.type);
    }
    
    if (filters?.supervised !== undefined) {
      result = result.filter(m => m.supervised === filters.supervised);
    }
    
    if (filters?.location) {
      result = result.filter(m => 
        m.location.toLowerCase().includes(filters.location!.toLowerCase())
      );
    }
    
    if (filters?.searchTerm) {
      const search = filters.searchTerm.toLowerCase();
      result = result.filter(m =>
        m.name.toLowerCase().includes(search) ||
        m.ip.includes(search) ||
        m.location.toLowerCase().includes(search) ||
        (m.description && m.description.toLowerCase().includes(search))
      );
    }
    
    // Tri
    if (filters?.sortBy) {
      result.sort((a, b) => {
        const aVal = a[filters.sortBy!];
        const bVal = b[filters.sortBy!];
        
        let comparison = 0;
        if (aVal < bVal) comparison = -1;
        if (aVal > bVal) comparison = 1;
        
        return filters.sortOrder === 'desc' ? -comparison : comparison;
      });
    }
    
    return result;
  }, [mergedMachines, filters]);

  // Métriques calculées
  const metrics = useMemo((): MachineMetrics => {
    const total = processedMachines.length;
    const supervised = processedMachines.filter(m => m.supervised).length;
    
    // Simulation de métriques en temps réel
    const online = Math.floor(total * (0.85 + Math.random() * 0.1));
    const offline = total - online;
    
    const byType = processedMachines.reduce((acc, machine) => {
      acc[machine.type] = (acc[machine.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    const byLocation = processedMachines.reduce((acc, machine) => {
      acc[machine.location] = (acc[machine.location] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);
    
    return {
      total,
      online,
      offline,
      supervised,
      byType,
      byLocation,
      averageResponseTime: Math.floor(20 + Math.random() * 30),
      healthScore: Math.floor(85 + Math.random() * 15)
    };
  }, [processedMachines]);

  // Mutations avec gestion d'erreurs avancée
  const addMachineMutation = useMutation({
    mutationFn: (machineData: Omit<Machine, 'id' | 'addedDate' | 'addedBy'>) =>
      supabaseService.addMachine(machineData),
    
    onMutate: async (newMachine) => {
      // Annulation des requêtes en cours
      await queryClient.cancelQueries({ queryKey: ['expert-machines'] });
      
      // Sauvegarde des données précédentes
      const previousMachines = queryClient.getQueryData(['expert-machines']);
      
      // Mise à jour optimiste
      const optimisticMachine: Machine = {
        ...newMachine,
        id: `temp-${Date.now()}`,
        addedDate: new Date(),
        addedBy: 'current-user'
      };
      
      setOptimisticUpdates(prev => [...prev, optimisticMachine]);
      
      showToast({
        type: 'info',
        title: 'Ajout en cours...',
        description: 'La machine est en cours d\'ajout',
        duration: 2000
      });
      
      return { previousMachines, optimisticMachine };
    },
    
    onError: (err, variables, context) => {
      // Restauration des données précédentes
      if (context?.previousMachines) {
        queryClient.setQueryData(['expert-machines'], context.previousMachines);
      }
      
      // Suppression de la mise à jour optimiste
      if (context?.optimisticMachine) {
        setOptimisticUpdates(prev => 
          prev.filter(m => m.id !== context.optimisticMachine.id)
        );
      }
      
      showToast({
        type: 'error',
        title: 'Erreur d\'ajout',
        description: 'Impossible d\'ajouter la machine. Vérifiez votre connexion.',
        action: {
          label: 'Réessayer',
          onClick: () => addMachineMutation.mutate(variables)
        },
        persistent: true
      });
    },
    
    onSuccess: (data, variables, context) => {
      // Suppression de la mise à jour optimiste
      if (context?.optimisticMachine) {
        setOptimisticUpdates(prev => 
          prev.filter(m => m.id !== context.optimisticMachine.id)
        );
      }
      
      showToast({
        type: 'success',
        title: 'Machine ajoutée',
        description: `${data.name} a été ajoutée avec succès`,
        duration: 3000
      });
    },
    
    onSettled: () => {
      // Invalidation du cache
      queryClient.invalidateQueries({ queryKey: ['expert-machines'] });
    }
  });

  const updateMachineMutation = useMutation({
    mutationFn: (machine: Machine) => supabaseService.updateMachine(machine),
    
    onMutate: async (updatedMachine) => {
      await queryClient.cancelQueries({ queryKey: ['expert-machines'] });
      
      const previousMachines = queryClient.getQueryData(['expert-machines']);
      
      // Mise à jour optimiste
      setOptimisticUpdates(prev => {
        const existing = prev.find(m => m.id === updatedMachine.id);
        if (existing) {
          return prev.map(m => m.id === updatedMachine.id ? updatedMachine : m);
        }
        return [...prev, updatedMachine];
      });
      
      return { previousMachines };
    },
    
    onError: (err, variables, context) => {
      if (context?.previousMachines) {
        queryClient.setQueryData(['expert-machines'], context.previousMachines);
      }
      
      setOptimisticUpdates(prev => prev.filter(m => m.id !== variables.id));
      
      showToast({
        type: 'error',
        title: 'Erreur de mise à jour',
        description: 'Impossible de mettre à jour la machine',
        action: {
          label: 'Réessayer',
          onClick: () => updateMachineMutation.mutate(variables)
        }
      });
    },
    
    onSuccess: (data) => {
      setOptimisticUpdates(prev => prev.filter(m => m.id !== data.id));
      
      showToast({
        type: 'success',
        title: 'Machine mise à jour',
        description: `${data.name} a été mis à jour`,
        duration: 2000
      });
    },
    
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['expert-machines'] });
    }
  });

  const deleteMachineMutation = useMutation({
    mutationFn: (id: string) => supabaseService.deleteMachine(id),
    
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: ['expert-machines'] });
      
      const previousMachines = queryClient.getQueryData(['expert-machines']);
      const machineToDelete = mergedMachines.find(m => m.id === deletedId);
      
      // Suppression optimiste
      queryClient.setQueryData(['expert-machines'], (old: Machine[] = []) =>
        old.filter(machine => machine.id !== deletedId)
      );
      
      return { previousMachines, machineToDelete };
    },
    
    onError: (err, deletedId, context) => {
      if (context?.previousMachines) {
        queryClient.setQueryData(['expert-machines'], context.previousMachines);
      }
      
      showToast({
        type: 'error',
        title: 'Erreur de suppression',
        description: 'Impossible de supprimer la machine',
        action: {
          label: 'Réessayer',
          onClick: () => deleteMachineMutation.mutate(deletedId)
        }
      });
    },
    
    onSuccess: (_, deletedId, context) => {
      showToast({
        type: 'success',
        title: 'Machine supprimée',
        description: context?.machineToDelete 
          ? `${context.machineToDelete.name} a été supprimée`
          : 'La machine a été supprimée',
        action: {
          label: 'Annuler',
          onClick: () => {
            if (context?.machineToDelete) {
              const { id, addedDate, addedBy, ...machineData } = context.machineToDelete;
              addMachineMutation.mutate(machineData);
            }
          }
        },
        duration: 10000
      });
    }
  });

  // Actions optimisées
  const addMachine = useCallback((machineData: Omit<Machine, 'id' | 'addedDate' | 'addedBy'>) => {
    addMachineMutation.mutate(machineData);
  }, [addMachineMutation]);

  const updateMachine = useCallback((machine: Machine) => {
    updateMachineMutation.mutate(machine);
  }, [updateMachineMutation]);

  const deleteMachine = useCallback((id: string) => {
    deleteMachineMutation.mutate(id);
  }, [deleteMachineMutation]);

  const refreshData = useCallback(() => {
    refetch();
    showToast({
      type: 'info',
      title: 'Actualisation',
      description: 'Données mises à jour',
      duration: 1500
    });
  }, [refetch, showToast]);

  return {
    machines: processedMachines,
    allMachines: mergedMachines,
    metrics,
    isLoading,
    isFetching,
    isStale,
    error,
    addMachine,
    updateMachine,
    deleteMachine,
    refreshData,
    isAdding: addMachineMutation.isPending,
    isUpdating: updateMachineMutation.isPending,
    isDeleting: deleteMachineMutation.isPending
  };
};
