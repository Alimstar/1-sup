
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, X, InfoIcon } from "lucide-react";
import { Machine } from '@/utils/mockMachines';
import { Tooltip } from "@/components/ui/tooltip";
import { TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

interface MachineFormProps {
  onSubmit: (machine: Machine) => void;
  onCancel: () => void;
  editingMachine?: Machine;
}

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

export const MachineForm = ({ onSubmit, onCancel, editingMachine }: MachineFormProps) => {
  const [formData, setFormData] = useState<Machine>(editingMachine || emptyMachine);
  const { toast } = useToast();
  const [ipError, setIpError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({...prev, [name]: value}));
    
    // Effacer l'erreur IP quand l'utilisateur corrige
    if (name === 'ip') {
      setIpError(null);
    }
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
    return ip.split('.').map(Number).every(octet => octet >= 0 && octet <= 255);
  };

  const handleSubmit = () => {
    // Validation des champs obligatoires
    if (!formData.name || !formData.ip || !formData.location) {
      toast({
        title: "Validation Error",
        description: "Tous les champs sont obligatoires",
        variant: "destructive"
      });
      return;
    }

    // Validation de l'adresse IP
    if (!validateIPAddress(formData.ip)) {
      setIpError("Veuillez entrer une adresse IP valide (format: x.x.x.x)");
      toast({
        title: "Adresse IP invalide",
        description: "Veuillez entrer une adresse IP valide (format: x.x.x.x)",
        variant: "destructive"
      });
      return;
    }

    // Tout est valide, soumettre le formulaire
    onSubmit(formData);
    
    // Notification de succès
    toast({
      title: editingMachine ? "Équipement mis à jour" : "Équipement ajouté",
      description: `L'équipement ${formData.name} a été ${editingMachine ? 'mis à jour' : 'ajouté'} avec succès.`,
      variant: "default"
    });
  };

  // Fonction d'aide pour détecter les conflits potentiels d'adresse IP
  const checkIPConflicts = (ip: string) => {
    const privateRanges = [
      { start: '10.0.0.0', end: '10.255.255.255' },
      { start: '172.16.0.0', end: '172.31.255.255' },
      { start: '192.168.0.0', end: '192.168.255.255' }
    ];
    
    // Convertir une IP en entier pour comparaison
    const ipToInt = (ip: string) => {
      const octets = ip.split('.').map(Number);
      return (octets[0] << 24) + (octets[1] << 16) + (octets[2] << 8) + octets[3];
    };
    
    // Vérifier si l'IP est dans une plage
    const isInRange = (ip: string, start: string, end: string) => {
      const ipInt = ipToInt(ip);
      return ipInt >= ipToInt(start) && ipInt <= ipToInt(end);
    };
    
    // Retourner true si l'IP est dans une plage privée
    return privateRanges.some(range => isInRange(ip, range.start, range.end));
  };
  
  const ipIsPrivate = validateIPAddress(formData.ip) && checkIPConflicts(formData.ip);

  return (
    <div className="p-4 border-b bg-blue-50">
      <h4 className="font-medium mb-4">
        {editingMachine ? 'Modifier l\'équipement' : 'Ajouter un nouvel équipement'}
        <span className="text-sm text-gray-500 ml-2">Configurez les paramètres pour la supervision</span>
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nom de l'équipement</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="ex: Routeur-Principal"
            className={!formData.name ? "border-red-300" : ""}
          />
          {!formData.name && <p className="text-xs text-red-500">Champ obligatoire</p>}
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="ip">Adresse IP</Label>
            {formData.ip && validateIPAddress(formData.ip) && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className={`text-xs px-2 py-0.5 rounded ${ipIsPrivate ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                    <InfoIcon className="h-3 w-3 inline mr-1" />
                    {ipIsPrivate ? "IP privée" : "IP publique"}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  {ipIsPrivate 
                    ? "Cette adresse est dans une plage IP privée, adaptée pour un réseau local." 
                    : "Cette adresse semble être une IP publique. Assurez-vous que c'est intentionnel."}
                </TooltipContent>
              </Tooltip>
            )}
          </div>
          <Input
            id="ip"
            name="ip"
            value={formData.ip}
            onChange={handleInputChange}
            placeholder="ex: 192.168.1.10"
            className={ipError ? "border-red-300" : ""}
          />
          {ipError && <p className="text-xs text-red-500">{ipError}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="type">Type d'équipement</Label>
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
              <SelectItem value="security">Équipement de sécurité</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-gray-500">
            {formData.type === 'server' && "Utilisé pour superviser des serveurs d'application, web, bases de données, etc."}
            {formData.type === 'network' && "Pour les routeurs, switches, points d'accès, etc."}
            {formData.type === 'endpoint' && "Pour les postes de travail, ordinateurs portables, etc."}
            {formData.type === 'security' && "Pour les firewalls, VPN, IDS/IPS, etc."}
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Emplacement</Label>
          <Input
            id="location"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            placeholder="ex: Salle serveur"
            className={!formData.location ? "border-red-300" : ""}
          />
          {!formData.location && <p className="text-xs text-red-500">Champ obligatoire</p>}
          <p className="text-xs text-gray-500">Indiquez l'emplacement physique pour faciliter les interventions.</p>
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
          <p className="text-xs text-gray-500">
            {formData.supervised 
              ? "NetVision collectera activement des données sur cet équipement." 
              : "Cet équipement sera enregistré mais pas supervisé."}
          </p>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel} className="flex items-center gap-1">
          <X className="h-4 w-4" />
          Annuler
        </Button>
        <Button onClick={handleSubmit} className="flex items-center gap-1">
          <Check className="h-4 w-4" />
          {editingMachine ? 'Enregistrer' : 'Ajouter'}
        </Button>
      </div>
    </div>
  );
};
