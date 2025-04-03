
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus, PlayCircle, StopCircle, RefreshCw } from "lucide-react";
import { MachineForm } from './machines/MachineForm';
import { MachineTable } from './machines/MachineTable';
import { MachineFilters } from './machines/MachineFilters';
import { useMachines } from '@/hooks/useMachines';
import { useNetworkMonitoring } from '@/hooks/useNetworkMonitoring';
import { Machine } from '@/db/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
      
      // Si on vient d'activer la supervision et que le monitoring est actif, lancer un polling immédiat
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

  const handleSubmit = (formData: Omit<Machine, 'id' | 'addedDate' | 'addedBy'> & { id?: string }) => {
    // Vérifier s'il y a un IP en double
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
      // Ajouter une nouvelle machine
      const { id, ...machineData } = formData;
      success = addMachine(machineData);
      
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
      // Mettre à jour une machine existante
      const machineToUpdate = allMachines.find(m => m.id === editingId);
      if (machineToUpdate) {
        success = updateMachine({
          ...machineToUpdate,
          ...formData,
          id: editingId
        });
        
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

  // Calculer quelques statistiques
  const supervisedCount = allMachines.filter(m => m.supervised).length;
  const onlineCount = Object.values(deviceStatuses).filter(d => d.isReachable).length;
  const offlineCount = Object.values(deviceStatuses).filter(d => !d.isReachable).length;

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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">État de la supervision</CardTitle>
                <CardDescription>Statut actuel du système</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <Badge variant={monitoringStatus.isActive ? "success" : "secondary"} className="py-1">
                    {monitoringStatus.isActive ? "Active" : "Inactive"}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    Intervalle: {monitoringStatus.pollingInterval} sec
                  </span>
                </div>
                {monitoringStatus.lastCheck && (
                  <p className="text-xs text-muted-foreground mt-2">
                    Dernière vérification: {monitoringStatus.lastCheck.toLocaleTimeString()}
                  </p>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Équipements supervisés</CardTitle>
                <CardDescription>Vue d'ensemble du réseau</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center">
                  <div className="text-2xl font-bold">{supervisedCount}</div>
                  <div className="text-xs text-muted-foreground">
                    sur {allMachines.length} équipements
                  </div>
                </div>
                <div className="flex justify-between mt-2">
                  <Badge variant="success" className="py-1">
                    {onlineCount} En ligne
                  </Badge>
                  <Badge variant="destructive" className="py-1">
                    {offlineCount} Hors ligne
                  </Badge>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Contrôles</CardTitle>
                <CardDescription>Actions de supervision</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col gap-2">
                  {monitoringStatus.isActive ? (
                    <Button variant="outline" onClick={handleStopMonitoring} className="w-full justify-start">
                      <StopCircle className="h-4 w-4 mr-2" />
                      Arrêter la supervision
                    </Button>
                  ) : (
                    <Button variant="outline" onClick={handleStartMonitoring} className="w-full justify-start">
                      <PlayCircle className="h-4 w-4 mr-2" />
                      Démarrer la supervision
                    </Button>
                  )}
                  <Button variant="outline" onClick={handlePollNow} className="w-full justify-start">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Vérifier maintenant
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <MachineTable
            machines={allMachines.filter(m => m.supervised)}
            onEdit={handleEditMachine}
            onDelete={(id) => setMachineToDelete(id)}
            onToggleSupervision={handleToggleSupervision}
            monitoringStatuses={deviceStatuses}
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
