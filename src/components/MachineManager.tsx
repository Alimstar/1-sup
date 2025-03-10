
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { MachineForm } from './machines/MachineForm';
import { MachineTable } from './machines/MachineTable';
import { MachineFilters } from './machines/MachineFilters';
import { useMachines } from '@/hooks/useMachines';
import { Machine } from '@/utils/mockMachines';

const MachineManager = () => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { 
    machines, 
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

  const handleDeleteMachine = (id: string) => {
    deleteMachine(id);
    
    toast({
      title: "Machine Deleted",
      description: "The machine has been successfully deleted",
    });
  };

  const handleCancelEdit = () => {
    setIsAdding(false);
    setEditingId(null);
  };

  const handleSubmit = (formData: Machine) => {
    const existingMachine = machines.find(m => m.ip === formData.ip && m.id !== formData.id);
    if (existingMachine) {
      toast({
        title: "Duplicate IP",
        description: "This IP address is already assigned to another machine",
        variant: "destructive"
      });
      return;
    }

    if (isAdding) {
      const newMachine: Machine = {
        ...formData,
        id: `machine${Date.now()}`,
        addedDate: new Date(),
        addedBy: 'admin1',
      };
      
      addMachine(newMachine);
      toast({
        title: "Machine Added",
        description: "The new machine has been successfully added",
      });
    } else if (editingId) {
      updateMachine({...formData});
      toast({
        title: "Machine Updated",
        description: "The machine information has been updated",
      });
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
        />
        
        {(isAdding || editingId) && (
          <MachineForm
            onSubmit={handleSubmit}
            onCancel={handleCancelEdit}
            editingMachine={editingId ? machines.find(m => m.id === editingId) : undefined}
          />
        )}
        
        <MachineTable
          machines={machines}
          onEdit={handleEditMachine}
          onDelete={handleDeleteMachine}
        />
      </div>
    </div>
  );
};

export default MachineManager;
