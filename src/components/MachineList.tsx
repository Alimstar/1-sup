
import React from 'react';
import { useMachines } from '@/hooks/useMachines';
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

const MachineList: React.FC = () => {
  const { machines } = useMachines();

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nom</TableHead>
            <TableHead>IP</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Localisation</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {machines.map((machine) => (
            <TableRow key={machine.id}>
              <TableCell>{machine.name}</TableCell>
              <TableCell>{machine.ip}</TableCell>
              <TableCell>
                <Badge variant={
                  machine.type === 'server' ? 'secondary' :
                  machine.type === 'network' ? 'outline' :
                  machine.type === 'security' ? 'destructive' : 'default'
                }>
                  {machine.type}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant={machine.supervised ? 'default' : 'destructive'}>
                  {machine.supervised ? 'Supervisé' : 'Non supervisé'}
                </Badge>
              </TableCell>
              <TableCell>{machine.location}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default MachineList;
