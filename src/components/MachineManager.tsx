import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus } from "lucide-react";
import { MachineForm } from './machines/MachineForm';
import { MachineTable } from './machines/MachineTable';
import { MachineFilters } from './machines/MachineFilters';
import { MonitoringDashboard } from './machines/dashboard/MonitoringDashboard';
import { useMachines } from '@/hooks/useMachines';
import { useNetworkMonitoring } from '@/hooks/useNetworkMonitoring';
import { Machine } from '@/db/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const MachineManager = () => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [machineToDelete, setMachineToDelete] = useState<string | null>(null);
  const { 
    machines, 
    allMachines,
    addMachine, 
    updateMachine, 
    deleteMachine,
    toggleSupervision,
    searchTerm,
    setSearchTerm,
    filterType,
    setFilterType
  } = useMachines();

  const {
    monitoringStatus,
    deviceStatuses,
    startMonitoring,
    stopMonitoring,
    pollNow,
    setPollingInterval
  } = useNetworkMonitoring(allMachines);

  const { toast } = useToast();

  const handleAddMachine = () => {
    setIsAdding(true);
    setEditingId(null);
  };

  const handleEditMachine = (machine: Machine) => {
    setEditingId(machine.id);
    setIsAdding(false);
  };

  const handleDeleteConfirm = () => {
    if (machineToDelete) {
      const success = deleteMachine(machineToDelete);
      
      if (success) {
        toast({
          title: "Machine supprimée",
          description: "L'équipement a été définitivement supprimé du système",
        });
      } else {
        toast({
          title: "Échec de la suppression",
          description: "Une erreur s'est produite lors de la suppression de l'équipement",
          variant: "destructive"
        });
      }
      
      setMachineToDelete(null);
    }
  };

  const handleCancelEdit = () => {
    setIsAdding(false);
    setEditingId(null);
  };

  const handleToggleSupervision = (id: string, supervised: boolean) => {
    const success = toggleSupervision(id, supervised);
    
    if (success) {
      toast({
        title: supervised ? "Supervision activée" : "Supervision désactivée",
        description: `La supervision a été ${supervised ? 'activée' : 'désactivée'} pour cet équipement`,
      });
      
      if (supervised && monitoringStatus.isActive) {
        pollNow();
      }
    } else {
      toast({
        title: "Échec de l'opération",
        description: "Impossible de modifier l'état de supervision",
        variant: "destructive"
      });
    }
  };

  const handleSubmit = (formData: Machine) => {
    const existingMachine = allMachines.find(m => m.ip === formData.ip && m.id !== formData.id);
    if (existingMachine) {
      toast({
        title: "IP en double",
        description: "Cette adresse IP est déjà attribuée à un autre équipement",
        variant: "destructive"
      });
      return;
    }

    let success;
    if (isAdding) {
      success = addMachine(formData);
      
      if (success) {
        toast({
          title: "Équipement ajouté",
          description: "Le nouvel équipement a été ajouté avec succès au système",
        });
      } else {
        toast({
          title: "Échec de l'ajout",
          description: "Une erreur s'est produite lors de l'ajout de l'équipement",
          variant: "destructive"
        });
        return;
      }
    } else if (editingId) {
      success = updateMachine(formData);
      
      if (success) {
        toast({
          title: "Équipement mis à jour",
          description: "Les informations de l'équipement ont été mises à jour",
        });
      } else {
        toast({
          title: "Échec de la mise à jour",
          description: "Une erreur s'est produite lors de la mise à jour de l'équipement",
          variant: "destructive"
        });
        return;
      }
    }

    setIsAdding(false);
    setEditingId(null);
  };

  const handleStartMonitoring = () => {
    startMonitoring();
    toast({
      title: "Supervision démarrée",
      description: "Le système surveille maintenant activement les équipements",
    });
  };

  const handleStopMonitoring = () => {
    stopMonitoring();
    toast({
      title: "Supervision arrêtée",
      description: "Le système a arrêté de surveiller les équipements",
    });
  };

  const handlePollNow = () => {
    pollNow();
    toast({
      title: "Vérification manuelle",
      description: "Une vérification manuelle des équipements est en cours",
    });
  };

  const handleSetPollingInterval = (seconds: number) => {
    setPollingInterval(seconds);
    toast({
      title: "Intervalle mis à jour",
      description: `L'intervalle de vérification est maintenant de ${seconds} secondes`,
    });
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="machines" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="machines">Liste des équipements</TabsTrigger>
          <TabsTrigger value="monitoring">Supervision</TabsTrigger>
        </TabsList>

        <TabsContent value="machines">
          <div className="rounded-md border">
            <div className="bg-muted/50 p-4 border-b flex justify-between items-center">
              <div>
                <h3 className="text-lg font-medium">Équipements supervisés</h3>
                <p className="text-sm text-muted-foreground">Gérer les équipements réseau</p>
              </div>
              <Button onClick={handleAddMachine} className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Ajouter un équipement
              </Button>
            </div>
            
            <MachineFilters 
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              filterType={filterType}
              onFilterChange={setFilterType}
              totalMachines={allMachines.length}
              filteredCount={machines.length}
            />
            
            {(isAdding || editingId) && (
              <MachineForm
                onSubmit={handleSubmit}
                onCancel={handleCancelEdit}
                editingMachine={editingId ? allMachines.find(m => m.id === editingId) : undefined}
              />
            )}
            
            <MachineTable
              machines={machines}
              onEdit={handleEditMachine}
              onDelete={(id) => setMachineToDelete(id)}
              onToggleSupervision={handleToggleSupervision}
              monitoringStatuses={deviceStatuses}
            />
          </div>
        </TabsContent>

        <TabsContent value="monitoring">
          <MonitoringDashboard 
            allMachines={allMachines}
            monitoringStatus={monitoringStatus}
            deviceStatuses={deviceStatuses}
            onStartMonitoring={handleStartMonitoring}
            onStopMonitoring={handleStopMonitoring}
            onPollNow={handlePollNow}
            onSetPollingInterval={handleSetPollingInterval}
            onEdit={handleEditMachine}
            onDelete={(id) => setMachineToDelete(id)}
            onToggleSupervision={handleToggleSupervision}
          />
        </TabsContent>
      </Tabs>

      <AlertDialog open={!!machineToDelete} onOpenChange={(open) => !open && setMachineToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action ne peut pas être annulée. L'équipement sera définitivement supprimé du système.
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
    </div>
  );
};

export default MachineManager;
