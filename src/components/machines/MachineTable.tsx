
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Server, Edit, Trash2, Wifi, Laptop, Shield, Eye, EyeOff, Info } from "lucide-react";
import { cn } from '@/lib/utils';
import { Machine } from '@/db/types';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Switch } from "@/components/ui/switch";

interface MachineTableProps {
  machines: Machine[];
  onEdit: (machine: Machine) => void;
  onDelete: (id: string) => void;
  onToggleSupervision?: (id: string, supervised: boolean) => void;
  monitoringStatuses?: Record<string, any>;
}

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
  switch (type) {
    case 'server': return <Server className="h-4 w-4" />;
    case 'network': return <Wifi className="h-4 w-4" />;
    case 'endpoint': return <Laptop className="h-4 w-4" />;
    case 'security': return <Shield className="h-4 w-4" />;
    default: return <Server className="h-4 w-4" />;
  }
};

export const MachineTable = ({ machines, onEdit, onDelete, onToggleSupervision, monitoringStatuses }: MachineTableProps) => {
  return (
    <TooltipProvider>
      <div className="p-2">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nom</TableHead>
              <TableHead>IP</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Emplacement</TableHead>
              <TableHead>Supervision</TableHead>
              <TableHead>Statut</TableHead>
              <TableHead>Ajouté le</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {machines.map(machine => {
              const monitoringStatus = monitoringStatuses?.[machine.id];
              const isOnline = monitoringStatus?.isReachable;
              
              return (
                <TableRow key={machine.id}>
                  <TableCell>
                    <div className="font-medium">{machine.name}</div>
                    {machine.description && (
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <div className="text-xs text-gray-500 flex items-center gap-1 mt-1 cursor-help">
                            <Info className="h-3 w-3" />
                            <span className="truncate max-w-[180px]">{machine.description}</span>
                          </div>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="max-w-xs">{machine.description}</p>
                        </TooltipContent>
                      </Tooltip>
                    )}
                  </TableCell>
                  <TableCell>
                    <div>{machine.ip}</div>
                    {machine.macAddress && (
                      <div className="text-xs text-gray-500">{machine.macAddress}</div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      {getTypeIcon(machine.type)}
                      <span>{getTypeLabel(machine.type)}</span>
                    </div>
                  </TableCell>
                  <TableCell>{machine.location}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {onToggleSupervision ? (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Switch 
                              checked={machine.supervised} 
                              onCheckedChange={(checked) => onToggleSupervision(machine.id, checked)}
                            />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>{machine.supervised ? "Désactiver la supervision" : "Activer la supervision"}</p>
                          </TooltipContent>
                        </Tooltip>
                      ) : (
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs font-medium flex items-center gap-1 w-fit",
                          machine.supervised 
                            ? "bg-green-100 text-green-800" 
                            : "bg-gray-100 text-gray-800"
                        )}>
                          {machine.supervised ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                          {machine.supervised ? "Activée" : "Désactivée"}
                        </span>
                      )}
                      
                      {machine.supervised && machine.snmpVersion && (
                        <div className="text-xs text-gray-500 mt-1 ml-2">
                          SNMP v{machine.snmpVersion}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    {machine.supervised ? (
                      monitoringStatus ? (
                        <span className={cn(
                          "px-2 py-1 rounded-full text-xs font-medium",
                          isOnline 
                            ? "bg-green-100 text-green-800" 
                            : "bg-red-100 text-red-800"
                        )}>
                          {isOnline ? "En ligne" : "Hors ligne"}
                        </span>
                      ) : (
                        <span className="text-xs text-gray-500">En attente...</span>
                      )
                    ) : (
                      <span className="text-xs text-gray-400">Non supervisé</span>
                    )}
                    
                    {monitoringStatus?.lastResponseTime && (
                      <div className="text-xs text-gray-500 mt-1">
                        {monitoringStatus.lastResponseTime}ms
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    {machine.addedDate.toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => onEdit(machine)}
                            className="h-8 w-8"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Modifier</p>
                        </TooltipContent>
                      </Tooltip>
                      
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            size="icon"
                            variant="ghost"
                            onClick={() => onDelete(machine.id)}
                            className="h-8 w-8 text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Supprimer</p>
                        </TooltipContent>
                      </Tooltip>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
            
            {machines.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="text-center py-6 text-muted-foreground">
                  Aucun équipement trouvé. {machines.length === 0 ? "Cliquez sur \"Ajouter un équipement\" pour commencer." : "Essayez d'ajuster vos filtres."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </TooltipProvider>
  );
};
