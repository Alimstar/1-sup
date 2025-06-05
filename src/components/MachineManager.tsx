
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus } from "lucide-react";
import { MachineForm } from './machines/MachineForm';
import { MachineTable } from './machines/MachineTable';
import { MachineFilters } from './machines/MachineFilters';
import { useSupabaseMachines } from '@/hooks/useSupabaseMachines';
import { SupabaseMachine } from '@/services/supabaseMachines';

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
    searchTerm,
    setSearchTerm,
    filterType,
    setFilterType,
    loading
  } = useSupabaseMachines();
  const { toast } = useToast();

  const handleAddMachine = () => {
    setIsAdding(true);
    setEditingId(null);
  };

  const handleEditMachine = (machine: SupabaseMachine) => {
    setEditingId(machine.id);
    setIsAdding(false);
  };

  const handleDeleteConfirm = async () => {
    if (machineToDelete) {
      const success = await deleteMachine(machineToDelete);
      
      if (success) {
        toast({
          title: "Machine supprimée",
          description: "La machine a été supprimée avec succès",
        });
      } else {
        toast({
          title: "Erreur de suppression",
          description: "Une erreur s'est produite lors de la suppression",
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

  const handleSubmit = async (formData: Omit<SupabaseMachine, 'id' | 'addedDate' | 'addedBy'> & { id?: string }) => {
    // Vérifier s'il y a un IP en double
    const existingMachine = allMachines.find(m => m.ip === formData.ip && m.id !== formData.id);
    if (existingMachine) {
      toast({
        title: "IP dupliquée",
        description: "Cette adresse IP est déjà assignée à une autre machine",
        variant: "destructive"
      });
      return;
    }

    let success;
    if (isAdding) {
      // Ajouter une nouvelle machine
      const { id, ...machineData } = formData;
      success = await addMachine(machineData);
      
      if (success) {
        toast({
          title: "Machine ajoutée",
          description: "La nouvelle machine a été ajoutée avec succès",
        });
      } else {
        toast({
          title: "Erreur d'ajout",
          description: "Une erreur s'est produite lors de l'ajout",
          variant: "destructive"
        });
        return;
      }
    } else if (editingId) {
      // Mettre à jour une machine existante
      const machineToUpdate = allMachines.find(m => m.id === editingId);
      if (machineToUpdate) {
        success = await updateMachine({
          ...machineToUpdate,
          ...formData,
          id: editingId
        });
        
        if (success) {
          toast({
            title: "Machine modifiée",
            description: "Les informations ont été mises à jour",
          });
        } else {
          toast({
            title: "Erreur de modification",
            description: "Une erreur s'est produite lors de la modification",
            variant: "destructive"
          });
          return;
        }
      }
    }

    setIsAdding(false);
    setEditingId(null);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="rounded-md border">
          <div className="bg-muted/50 p-4 border-b">
            <h3 className="text-lg font-medium">Chargement des machines...</h3>
          </div>
          <div className="p-8 text-center">
            <div className="loading-spinner mx-auto"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="rounded-md border">
        <div className="bg-muted/50 p-4 border-b flex justify-between items-center">
          <div>
            <h3 className="text-lg font-medium">Machines surveillées</h3>
            <p className="text-sm text-muted-foreground">Gérer les machines du réseau</p>
          </div>
          <Button onClick={handleAddMachine} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Ajouter une machine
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
        />
      </div>

      <AlertDialog open={!!machineToDelete} onOpenChange={(open) => !open && setMachineToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action ne peut pas être annulée. Cela supprimera définitivement la machine du système.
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
