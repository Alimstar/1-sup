
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, X, InfoIcon, Wifi, Server, Shield, Laptop } from "lucide-react";
import { Machine } from '@/utils/mockMachines';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

interface MachineFormProps {
  onSubmit: (machine: Machine) => void;
  onCancel: () => void;
  editingMachine?: Machine;
}

// Schéma de validation Zod
const machineFormSchema = z.object({
  name: z.string().min(2, { message: "Le nom doit contenir au moins 2 caractères" }),
  ip: z.string().refine(
    (ip) => {
      const ipPattern = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
      if (!ipPattern.test(ip)) return false;
      return ip.split('.').map(Number).every(octet => octet >= 0 && octet <= 255);
    },
    { message: "Veuillez entrer une adresse IP valide (format: x.x.x.x)" }
  ),
  type: z.enum(["server", "network", "endpoint", "security"]),
  location: z.string().min(2, { message: "L'emplacement doit contenir au moins 2 caractères" }),
  supervised: z.boolean(),
  macAddress: z.string().optional().refine(
    (mac) => {
      if (!mac) return true; // Optionnel
      return /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/.test(mac);
    },
    { message: "Adresse MAC invalide (format: XX:XX:XX:XX:XX:XX)" }
  ),
  snmpCommunity: z.string().optional(),
  snmpVersion: z.enum(["1", "2c", "3"]).optional(),
  description: z.string().max(500).optional(),
});

type MachineFormValues = z.infer<typeof machineFormSchema>;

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
  const { toast } = useToast();
  const [showAdvanced, setShowAdvanced] = useState(false);

  const getInitialFormValues = (): MachineFormValues => {
    const machine = editingMachine || emptyMachine;
    return {
      name: machine.name,
      ip: machine.ip,
      type: machine.type,
      location: machine.location,
      supervised: machine.supervised,
      macAddress: machine.macAddress || '',
      snmpCommunity: machine.snmpCommunity || 'public',
      snmpVersion: machine.snmpVersion || '2c',
      description: machine.description || '',
    };
  };

  const form = useForm<MachineFormValues>({
    resolver: zodResolver(machineFormSchema),
    defaultValues: getInitialFormValues(),
  });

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
  
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'server': return <Server className="h-4 w-4" />;
      case 'network': return <Wifi className="h-4 w-4" />;
      case 'endpoint': return <Laptop className="h-4 w-4" />;
      case 'security': return <Shield className="h-4 w-4" />;
      default: return <Server className="h-4 w-4" />;
    }
  };

  const getTypeDescription = (type: string) => {
    switch (type) {
      case 'server': return "Utilisé pour superviser des serveurs d'application, web, bases de données, etc.";
      case 'network': return "Pour les routeurs, switches, points d'accès, etc.";
      case 'endpoint': return "Pour les postes de travail, ordinateurs portables, etc.";
      case 'security': return "Pour les firewalls, VPN, IDS/IPS, etc.";
      default: return "";
    }
  };

  const handleSubmitForm = (data: MachineFormValues) => {
    // Tout est valide, soumettre le formulaire
    const submittedMachine: Machine = {
      id: editingMachine?.id || '',
      addedDate: editingMachine?.addedDate || new Date(),
      addedBy: editingMachine?.addedBy || 'admin1',
      ...data
    };
    
    onSubmit(submittedMachine);
    
    // Notification de succès
    toast({
      title: editingMachine ? "Équipement mis à jour" : "Équipement ajouté",
      description: `L'équipement ${data.name} a été ${editingMachine ? 'mis à jour' : 'ajouté'} avec succès.`,
      variant: "default"
    });
  };

  const ipIsPrivate = form.watch('ip') && checkIPConflicts(form.watch('ip'));

  return (
    <TooltipProvider>
      <div className="p-4 border-b bg-blue-50">
        <h4 className="font-medium mb-4">
          {editingMachine ? 'Modifier l\'équipement' : 'Ajouter un nouvel équipement'}
          <span className="text-sm text-gray-500 ml-2">Configurez les paramètres pour la supervision</span>
        </h4>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmitForm)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Nom de l'équipement</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="ex: Routeur-Principal"
                      />
                    </FormControl>
                    <FormMessage />
                    <p className="text-xs text-gray-500">Nom unique pour identifier l'équipement dans NetVision</p>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="ip"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <div className="flex items-center justify-between">
                      <FormLabel>Adresse IP</FormLabel>
                      {field.value && /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.test(field.value) && (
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
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="ex: 192.168.1.10"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="type"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Type d'équipement</FormLabel>
                    <Select 
                      value={field.value} 
                      onValueChange={field.onChange}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Sélectionner un type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="server">
                          <div className="flex items-center gap-2">
                            <Server className="h-4 w-4" />
                            <span>Serveur</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="network">
                          <div className="flex items-center gap-2">
                            <Wifi className="h-4 w-4" />
                            <span>Équipement réseau</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="endpoint">
                          <div className="flex items-center gap-2">
                            <Laptop className="h-4 w-4" />
                            <span>Terminal</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="security">
                          <div className="flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            <span>Équipement de sécurité</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">{getTypeDescription(field.value)}</p>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Emplacement</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="ex: Salle serveur"
                      />
                    </FormControl>
                    <FormMessage />
                    <p className="text-xs text-gray-500">Indiquez l'emplacement physique pour faciliter les interventions.</p>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="supervised"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Supervision</FormLabel>
                    <Select 
                      value={field.value ? "true" : "false"} 
                      onValueChange={(value) => field.onChange(value === "true")}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="État de supervision" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="true">Activée</SelectItem>
                        <SelectItem value="false">Désactivée</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-500">
                      {field.value 
                        ? "NetVision collectera activement des données sur cet équipement." 
                        : "Cet équipement sera enregistré mais pas supervisé."}
                    </p>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="space-y-2 md:col-span-2">
                    <FormLabel>Description (optionnelle)</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="ex: Routeur principal connectant le réseau local à Internet"
                      />
                    </FormControl>
                    <FormMessage />
                    <p className="text-xs text-gray-500">Ajoutez des notes ou descriptions pour documenter cet équipement</p>
                  </FormItem>
                )}
              />
            </div>

            <div className="border-t pt-3">
              <Button 
                type="button" 
                variant="ghost" 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-sm mb-3"
              >
                {showAdvanced ? "Masquer les paramètres avancés" : "Afficher les paramètres avancés"}
              </Button>

              {showAdvanced && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 animate-in fade-in-50 duration-300">
                  <FormField
                    control={form.control}
                    name="macAddress"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel>Adresse MAC (optionnelle)</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="ex: 00:1A:2B:3C:4D:5E"
                          />
                        </FormControl>
                        <FormMessage />
                        <p className="text-xs text-gray-500">Format: XX:XX:XX:XX:XX:XX</p>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="snmpCommunity"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel>Communauté SNMP</FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="ex: public"
                          />
                        </FormControl>
                        <FormMessage />
                        <p className="text-xs text-gray-500">Communauté SNMP pour l'accès en lecture</p>
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="snmpVersion"
                    render={({ field }) => (
                      <FormItem className="space-y-2">
                        <FormLabel>Version SNMP</FormLabel>
                        <Select 
                          value={field.value || "2c"} 
                          onValueChange={field.onChange}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Version SNMP" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="1">SNMPv1</SelectItem>
                            <SelectItem value="2c">SNMPv2c</SelectItem>
                            <SelectItem value="3">SNMPv3</SelectItem>
                          </SelectContent>
                        </Select>
                        <p className="text-xs text-gray-500">
                          Version du protocole SNMP utilisée pour la supervision
                        </p>
                      </FormItem>
                    )}
                  />
                </div>
              )}
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={onCancel} className="flex items-center gap-1">
                <X className="h-4 w-4" />
                Annuler
              </Button>
              <Button type="submit" className="flex items-center gap-1">
                <Check className="h-4 w-4" />
                {editingMachine ? 'Enregistrer' : 'Ajouter'}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </TooltipProvider>
  );
};
