
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Machine } from '@/db/types';
import { supabaseService } from '@/services/supabaseService';
import { useToast } from '@/hooks/use-toast';
import { useCallback, useMemo } from 'react';

export const useAdvancedMachines = (filters?: {
  type?: string;
  supervised?: boolean;
  searchTerm?: string;
}) => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  // Query avec cache intelligent
  const {
    data: machines = [],
    isLoading,
    error,
    refetch
  } = useQuery({
    queryKey: ['machines', filters],
    queryFn: () => supabaseService.getMachines(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    cacheTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: false,
    retry: 3,
    retryDelay: (attemptIndex) => Math.min(1000 * 2 ** attemptIndex, 30000),
  });

  // Filtrage optimisé avec useMemo
  const filteredMachines = useMemo(() => {
    if (!machines.length) return [];
    
    return machines.filter(machine => {
      if (filters?.type && filters.type !== 'all' && machine.type !== filters.type) {
        return false;
      }
      
      if (filters?.supervised !== undefined && machine.supervised !== filters.supervised) {
        return false;
      }
      
      if (filters?.searchTerm) {
        const searchLower = filters.searchTerm.toLowerCase();
        return (
          machine.name.toLowerCase().includes(searchLower) ||
          machine.ip.includes(searchLower) ||
          machine.location.toLowerCase().includes(searchLower)
        );
      }
      
      return true;
    });
  }, [machines, filters]);

  // Statistiques calculées
  const statistics = useMemo(() => {
    return {
      total: machines.length,
      supervised: machines.filter(m => m.supervised).length,
      byType: machines.reduce((acc, machine) => {
        acc[machine.type] = (acc[machine.type] || 0) + 1;
        return acc;
      }, {} as Record<string, number>),
      online: Math.floor(machines.length * 0.85), // Simulation
      offline: Math.floor(machines.length * 0.15)
    };
  }, [machines]);

  // Mutations avec optimistic updates
  const addMachineMutation = useMutation({
    mutationFn: (machineData: Omit<Machine, 'id' | 'addedDate' | 'addedBy'>) =>
      supabaseService.addMachine(machineData),
    onMutate: async (newMachine) => {
      await queryClient.cancelQueries({ queryKey: ['machines'] });
      const previousMachines = queryClient.getQueryData(['machines']);
      
      const optimisticMachine = {
        ...newMachine,
        id: `temp-${Date.now()}`,
        addedDate: new Date(),
        addedBy: 'current-user'
      };
      
      queryClient.setQueryData(['machines'], (old: Machine[] = []) => [
        ...old,
        optimisticMachine
      ]);
      
      return { previousMachines };
    },
    onError: (err, newMachine, context) => {
      queryClient.setQueryData(['machines'], context?.previousMachines);
      toast({
        title: "Erreur",
        description: "Impossible d'ajouter la machine",
        variant: "destructive"
      });
    },
    onSuccess: () => {
      toast({
        title: "Succès",
        description: "Machine ajoutée avec succès"
      });
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['machines'] });
    }
  });

  const updateMachineMutation = useMutation({
    mutationFn: (machine: Machine) => supabaseService.updateMachine(machine),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['machines'] });
      toast({
        title: "Succès",
        description: "Machine mise à jour"
      });
    },
    onError: () => {
      toast({
        title: "Erreur",
        description: "Impossible de mettre à jour la machine",
        variant: "destructive"
      });
    }
  });

  const deleteMachineMutation = useMutation({
    mutationFn: (id: string) => supabaseService.deleteMachine(id),
    onMutate: async (deletedId) => {
      await queryClient.cancelQueries({ queryKey: ['machines'] });
      const previousMachines = queryClient.getQueryData(['machines']);
      
      queryClient.setQueryData(['machines'], (old: Machine[] = []) =>
        old.filter(machine => machine.id !== deletedId)
      );
      
      return { previousMachines };
    },
    onError: (err, deletedId, context) => {
      queryClient.setQueryData(['machines'], context?.previousMachines);
      toast({
        title: "Erreur",
        description: "Impossible de supprimer la machine",
        variant: "destructive"
      });
    },
    onSuccess: () => {
      toast({
        title: "Succès",
        description: "Machine supprimée"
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

  return {
    machines: filteredMachines,
    allMachines: machines,
    statistics,
    isLoading,
    error,
    addMachine,
    updateMachine,
    deleteMachine,
    refetch,
    isAdding: addMachineMutation.isPending,
    isUpdating: updateMachineMutation.isPending,
    isDeleting: deleteMachineMutation.isPending
  };
};
