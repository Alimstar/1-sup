
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Trash2, ServerCog, Edit, Plus, Check, X } from "lucide-react";
import { cn } from '@/lib/utils';
import { Machine, mockMachines } from '@/utils/mockMachines';

const STORAGE_KEY = 'savedMachines';

const MachineManager = () => {
  const [machines, setMachines] = useState<Machine[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const { toast } = useToast();
  
  // Charger les machines depuis localStorage ou utiliser les mockMachines au démarrage
  useEffect(() => {
    const savedMachines = localStorage.getItem(STORAGE_KEY);
    if (savedMachines) {
      try {
        // Convertir les dates stockées en tant que chaînes en objets Date
        const parsedMachines = JSON.parse(savedMachines).map((machine: any) => ({
          ...machine,
          addedDate: new Date(machine.addedDate)
        }));
        setMachines(parsedMachines);
      } catch (error) {
        console.error('Erreur lors du chargement des machines:', error);
        setMachines(mockMachines);
      }
    } else {
      // Si aucune donnée n'est trouvée dans localStorage, utiliser les mockMachines
      setMachines(mockMachines);
      // Initialiser le localStorage avec les mockMachines
      localStorage.setItem(STORAGE_KEY, JSON.stringify(mockMachines));
    }
  }, []);
  
  // Mettre à jour localStorage chaque fois que machines change
  useEffect(() => {
    if (machines.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(machines));
    }
  }, [machines]);
  
  // Formulaire pour ajouter/éditer une machine
  const emptyMachine: Machine = {
    id: '',
    name: '',
    ip: '',
    type: 'server',
    location: '',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
  };
  
  const [formData, setFormData] = useState<Machine>(emptyMachine);
  
  const handleAddMachine = () => {
    setIsAdding(true);
    setFormData(emptyMachine);
  };
  
  const handleEditMachine = (machine: Machine) => {
    setEditingId(machine.id);
    setFormData({...machine});
  };
  
  const handleDeleteMachine = (id: string) => {
    const updatedMachines = machines.filter(machine => machine.id !== id);
    setMachines(updatedMachines);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMachines));
    
    toast({
      title: "Machine supprimée",
      description: "La machine a été supprimée avec succès",
    });
  };
  
  const handleCancelEdit = () => {
    setIsAdding(false);
    setEditingId(null);
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({...prev, [name]: value}));
  };
  
  const handleSelectChange = (name: string, value: string) => {
    if (name === 'supervised') {
      setFormData(prev => ({...prev, [name]: value === "true"}));
    } else {
      setFormData(prev => ({...prev, [name]: value}));
    }
  };
  
  const validateIPAddress = (ip: string) => {
    const ipPattern = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
    if (!ipPattern.test(ip)) return false;
    
    const octets = ip.split('.').map(Number);
    for (const octet of octets) {
      if (octet < 0 || octet > 255) return false;
    }
    
    return true;
  };
  
  const handleSubmit = () => {
    // Validation de base
    if (!formData.name || !formData.ip || !formData.location) {
      toast({
        title: "Erreur de validation",
        description: "Tous les champs sont obligatoires",
        variant: "destructive"
      });
      return;
    }
    
    // Validation de l'adresse IP
    if (!validateIPAddress(formData.ip)) {
      toast({
        title: "Adresse IP invalide",
        description: "Veuillez entrer une adresse IP valide (format: x.x.x.x)",
        variant: "destructive"
      });
      return;
    }
    
    // Vérification de l'unicité de l'IP
    const ipExists = machines.some(m => m.ip === formData.ip && m.id !== formData.id);
    if (ipExists) {
      toast({
        title: "Adresse IP existante",
        description: "Cette adresse IP est déjà attribuée à une machine",
        variant: "destructive"
      });
      return;
    }
    
    let updatedMachines;
    
    if (isAdding) {
      // Ajouter une nouvelle machine
      const newMachine: Machine = {
        ...formData,
        id: `machine${Date.now()}`,
        addedDate: new Date(),
        addedBy: 'admin1', // Nous utiliserions l'ID de l'utilisateur connecté dans une vraie application
      };
      
      updatedMachines = [...machines, newMachine];
      setMachines(updatedMachines);
      
      toast({
        title: "Machine ajoutée",
        description: "La nouvelle machine a été ajoutée avec succès",
      });
    } else if (editingId) {
      // Modifier une machine existante
      updatedMachines = machines.map(machine => 
        machine.id === editingId ? {...formData} : machine
      );
      setMachines(updatedMachines);
      
      toast({
        title: "Machine mise à jour",
        description: "Les informations de la machine ont été mises à jour",
      });
    }
    
    // Mise à jour du localStorage
    if (updatedMachines) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedMachines));
    }
    
    // Réinitialisation du formulaire
    setIsAdding(false);
    setEditingId(null);
    setFormData(emptyMachine);
  };
  
  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'server': return 'Serveur';
      case 'network': return 'Réseau';
      case 'endpoint': return 'Terminal';
      case 'security': return 'Sécurité';
      default: return type;
    }
  };
  
  const getTypeIcon = (type: string) => {
    return <ServerCog className="h-4 w-4" />;
  };
  
  return (
    <div className="space-y-6">
      <div className="rounded-md border">
        <div className="bg-muted/50 p-4 border-b flex justify-between items-center">
          <div>
            <h3 className="text-lg font-medium">Machines supervisées</h3>
            <p className="text-sm text-muted-foreground">Gérer les machines du réseau</p>
          </div>
          <Button onClick={handleAddMachine} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Ajouter une machine
          </Button>
        </div>
        
        {(isAdding || editingId) && (
          <div className="p-4 border-b bg-blue-50">
            <h4 className="font-medium mb-4">
              {isAdding ? 'Ajouter une nouvelle machine' : 'Modifier la machine'}
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nom de la machine</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="ex: Serveur-Principal"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="ip">Adresse IP</Label>
                <Input
                  id="ip"
                  name="ip"
                  value={formData.ip}
                  onChange={handleInputChange}
                  placeholder="ex: 192.168.1.10"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="type">Type</Label>
                <Select 
                  value={formData.type} 
                  onValueChange={(value) => handleSelectChange('type', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="server">Serveur</SelectItem>
                    <SelectItem value="network">Équipement réseau</SelectItem>
                    <SelectItem value="endpoint">Terminal</SelectItem>
                    <SelectItem value="security">Sécurité</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">Emplacement</Label>
                <Input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="ex: Salle serveur"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="supervised">Supervision</Label>
                <Select 
                  value={formData.supervised ? "true" : "false"} 
                  onValueChange={(value) => handleSelectChange('supervised', value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="État de supervision" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="true">Activée</SelectItem>
                    <SelectItem value="false">Désactivée</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={handleCancelEdit} className="flex items-center gap-1">
                <X className="h-4 w-4" />
                Annuler
              </Button>
              <Button onClick={handleSubmit} className="flex items-center gap-1">
                <Check className="h-4 w-4" />
                {isAdding ? 'Ajouter' : 'Enregistrer'}
              </Button>
            </div>
          </div>
        )}
        
        <div className="p-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nom</TableHead>
                <TableHead>IP</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Emplacement</TableHead>
                <TableHead>Supervision</TableHead>
                <TableHead>Date d'ajout</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {machines.map(machine => (
                <TableRow key={machine.id}>
                  <TableCell>
                    <div className="font-medium">{machine.name}</div>
                  </TableCell>
                  <TableCell>{machine.ip}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {getTypeIcon(machine.type)}
                      <span>{getTypeLabel(machine.type)}</span>
                    </div>
                  </TableCell>
                  <TableCell>{machine.location}</TableCell>
                  <TableCell>
                    <span className={cn(
                      "px-2 py-1 rounded-full text-xs font-medium",
                      machine.supervised 
                        ? "bg-green-100 text-green-800" 
                        : "bg-gray-100 text-gray-800"
                    )}>
                      {machine.supervised ? "Activée" : "Désactivée"}
                    </span>
                  </TableCell>
                  <TableCell>
                    {machine.addedDate.toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleEditMachine(machine)}
                        className="h-8 w-8"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleDeleteMachine(machine.id)}
                        className="h-8 w-8 text-red-500 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              
              {machines.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-6 text-muted-foreground">
                    Aucune machine ajoutée. Cliquez sur "Ajouter une machine" pour commencer.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};

export default MachineManager;
