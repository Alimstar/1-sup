
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus } from "lucide-react";
import { MachineForm } from './machines/MachineForm';
import { MachineTable } from './machines/MachineTable';
import { MachineFilters } from './machines/MachineFilters';
import { useMachines } from '@/hooks/useMachines';
import { Machine } from '@/db/types';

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
    setFilterType
  } = useMachines();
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
          title: "Machine Deleted",
          description: "The machine has been permanently deleted from the system",
        });
      } else {
        toast({
          title: "Deletion Failed",
          description: "There was an error deleting the machine",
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

  const handleSubmit = (formData: Omit<Machine, 'id' | 'addedDate' | 'addedBy'> & { id?: string }) => {
    // Vérifier s'il y a un IP en double
    const existingMachine = allMachines.find(m => m.ip === formData.ip && m.id !== formData.id);
    if (existingMachine) {
      toast({
        title: "Duplicate IP",
        description: "This IP address is already assigned to another machine",
        variant: "destructive"
      });
      return;
    }

    let success;
    if (isAdding) {
      // Ajouter une nouvelle machine
      const { id, addedDate, ...machineData } = formData;
      success = addMachine(machineData);
      
      if (success) {
        toast({
          title: "Machine Added",
          description: "The new machine has been successfully added to the system",
        });
      } else {
        toast({
          title: "Addition Failed",
          description: "There was an error adding the machine",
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
            title: "Machine Updated",
            description: "The machine information has been updated",
          });
        } else {
          toast({
            title: "Update Failed",
            description: "There was an error updating the machine",
            variant: "destructive"
          });
          return;
        }
      }
    }

    setIsAdding(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-md border">
        <div className="bg-muted/50 p-4 border-b flex justify-between items-center">
          <div>
            <h3 className="text-lg font-medium">Monitored Machines</h3>
            <p className="text-sm text-muted-foreground">Manage network machines</p>
          </div>
          <Button onClick={handleAddMachine} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Machine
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
            <AlertDialogTitle>Confirm machine deletion</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the machine from the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm} className="bg-red-600 hover:bg-red-700">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default MachineManager;
