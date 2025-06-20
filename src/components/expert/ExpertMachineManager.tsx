
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Plus, Search, Filter, Download, Upload, Settings, MoreVertical } from "lucide-react";
import { useExpertMachines } from '@/hooks/useExpertMachines';
import { useAdvancedToast } from '@/components/advanced/AdvancedToastProvider';
import { MachineForm } from '@/components/machines/MachineForm';
import { AdvancedMachineTable } from '@/components/machines/AdvancedMachineTable';
import { Machine } from '@/db/types';

interface MachineFilters {
  type?: string;
  supervised?: boolean;
  searchTerm?: string;
  location?: string;
  sortBy?: keyof Machine;
  sortOrder?: 'asc' | 'desc';
}

export const ExpertMachineManager: React.FC = () => {
  const [filters, setFilters] = useState<MachineFilters>({
    type: 'all',
    supervised: undefined,
    searchTerm: '',
    location: '',
    sortBy: 'name',
    sortOrder: 'asc'
  });
  
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [machineToDelete, setMachineToDelete] = useState<string | null>(null);
  
  const { 
    machines, 
    allMachines, 
    metrics, 
    addMachine, 
    updateMachine, 
    deleteMachine,
    isLoading,
    isAdding: isAddingMutation,
    isUpdating,
    isDeleting
  } = useExpertMachines(filters);
  
  const { showToast } = useAdvancedToast();

  const handleAddMachine = () => {
    setIsAdding(true);
    setEditingId(null);
  };

  const handleEditMachine = (machine: Machine) => {
    setEditingId(machine.id);
    setIsAdding(false);
  };

  const handleViewMachine = (machine: Machine) => {
    showToast({
      type: 'info',
      title: 'Détails de la machine',
      description: `${machine.name} - ${machine.ip}`,
      duration: 3000
    });
  };

  const handleDeleteConfirm = () => {
    if (machineToDelete) {
      deleteMachine(machineToDelete);
      setMachineToDelete(null);
    }
  };

  const handleCancelEdit = () => {
    setIsAdding(false);
    setEditingId(null);
  };

  const handleSubmit = (formData: Omit<Machine, 'id' | 'addedDate' | 'addedBy'> & { id?: string }) => {
    // Vérification IP en doublon
    const existingMachine = allMachines.find(m => m.ip === formData.ip && m.id !== formData.id);
    if (existingMachine) {
      showToast({
        type: 'error',
        title: 'IP en doublon',
        description: 'Cette adresse IP est déjà assignée à une autre machine',
        persistent: true
      });
      return;
    }

    if (isAdding) {
      const { id, ...machineData } = formData;
      addMachine(machineData);
    } else if (editingId) {
      const machineToUpdate = allMachines.find(m => m.id === editingId);
      if (machineToUpdate) {
        updateMachine({
          ...machineToUpdate,
          ...formData,
          id: editingId
        });
      }
    }

    setIsAdding(false);
    setEditingId(null);
  };

  const handleFilterChange = (key: keyof MachineFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(machines, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `machines_export_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    
    showToast({
      type: 'success',
      title: 'Export réussi',
      description: `${machines.length} machines exportées`,
      duration: 3000
    });
  };

  return (
    <div className="space-y-6">
      {/* En-tête avec métriques rapides */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl font-bold">{metrics.total}</p>
              </div>
              <Badge variant="outline">{metrics.total} machines</Badge>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">En ligne</p>
                <p className="text-2xl font-bold text-green-600">{metrics.online}</p>
              </div>
              <Badge className="bg-green-500">{((metrics.online / metrics.total) * 100).toFixed(0)}%</Badge>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Surveillées</p>
                <p className="text-2xl font-bold text-blue-600">{metrics.supervised}</p>
              </div>
              <Badge variant="secondary">{metrics.supervised} actives</Badge>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Santé</p>
                <p className="text-2xl font-bold text-purple-600">{metrics.healthScore}%</p>
              </div>
              <Badge variant="outline">Score global</Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Interface principale */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Gestion Avancée des Machines
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Interface experte pour la gestion du parc informatique
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleExport}
                className="flex items-center gap-2"
              >
                <Download className="h-4 w-4" />
                Exporter
              </Button>
              <Button onClick={handleAddMachine} className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Ajouter
              </Button>
            </div>
          </div>
        </CardHeader>

        {/* Filtres avancés */}
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Rechercher par nom, IP, localisation..."
                value={filters.searchTerm || ''}
                onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
                className="pl-10"
              />
            </div>
            
            <Select 
              value={filters.type || 'all'} 
              onValueChange={(value) => handleFilterChange('type', value)}
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Tous les types</SelectItem>
                <SelectItem value="server">Serveur</SelectItem>
                <SelectItem value="network">Réseau</SelectItem>
                <SelectItem value="endpoint">Point final</SelectItem>
                <SelectItem value="security">Sécurité</SelectItem>
              </SelectContent>
            </Select>
            
            <Select 
              value={
                filters.supervised === undefined ? 'all' : 
                filters.supervised ? 'supervised' : 'unsupervised'
              } 
              onValueChange={(value) => 
                handleFilterChange('supervised', 
                  value === 'all' ? undefined : value === 'supervised'
                )
              }
            >
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Surveillance" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Toutes</SelectItem>
                <SelectItem value="supervised">Surveillées</SelectItem>
                <SelectItem value="unsupervised">Non surveillées</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Formulaire d'ajout/édition */}
          {(isAdding || editingId) && (
            <div className="mb-6 p-4 border rounded-lg bg-muted/50">
              <MachineForm
                onSubmit={handleSubmit}
                onCancel={handleCancelEdit}
                editingMachine={editingId ? allMachines.find(m => m.id === editingId) : undefined}
              />
            </div>
          )}

          {/* Tableau des machines */}
          <AdvancedMachineTable
            machines={machines}
            statistics={metrics}
            onEdit={handleEditMachine}
            onDelete={(id) => setMachineToDelete(id)}
            onView={handleViewMachine}
            isLoading={isLoading}
          />
        </CardContent>
      </Card>

      {/* Dialog de confirmation de suppression */}
      <AlertDialog open={!!machineToDelete} onOpenChange={(open) => !open && setMachineToDelete(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. La machine sera définitivement supprimée du système.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteConfirm} 
              className="bg-red-600 hover:bg-red-700"
              disabled={isDeleting}
            >
              {isDeleting ? 'Suppression...' : 'Supprimer'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};
