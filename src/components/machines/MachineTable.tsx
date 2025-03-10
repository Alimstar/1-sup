
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { ServerCog, Edit, Trash2, ArrowDown, ArrowUp } from "lucide-react";
import { cn } from '@/lib/utils';
import { Machine } from '@/utils/mockMachines';

interface MachineTableProps {
  machines: Machine[];
  onEdit: (machine: Machine) => void;
  onDelete: (id: string) => void;
}

const getTypeLabel = (type: string) => {
  switch (type) {
    case 'server': return 'Server';
    case 'network': return 'Network';
    case 'endpoint': return 'Terminal';
    case 'security': return 'Security';
    default: return type;
  }
};

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'server': return <ServerCog className="h-4 w-4" />;
    case 'network': return <ArrowUp className="h-4 w-4" />;
    case 'endpoint': return <ArrowDown className="h-4 w-4" />;
    case 'security': return <ServerCog className="h-4 w-4" />;
    default: return <ServerCog className="h-4 w-4" />;
  }
};

export const MachineTable = ({ machines, onEdit, onDelete }: MachineTableProps) => {
  return (
    <div className="p-2">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>IP</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Location</TableHead>
            <TableHead>Supervision</TableHead>
            <TableHead>Added Date</TableHead>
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
                  {machine.supervised ? "Enabled" : "Disabled"}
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
                    onClick={() => onEdit(machine)}
                    className="h-8 w-8"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onDelete(machine.id)}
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
                No machines found. {machines.length === 0 ? "Click \"Add Machine\" to start." : "Try adjusting your filters."}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
};
