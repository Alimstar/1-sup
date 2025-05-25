
import React from 'react';
import { 
  Table, TableBody, TableCell, TableRow 
} from "@/components/ui/table";
import { Machine } from '@/db/types';
import { MonitoredDeviceStatus } from '@/hooks/useNetworkMonitoring';
import { Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Server } from "lucide-react";

interface DeviceInfoProps {
  device: MonitoredDeviceStatus;
  machine: Machine;
}

export const DeviceInfo: React.FC<DeviceInfoProps> = ({ device, machine }) => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <Server className="h-4 w-4 text-muted-foreground" />
          Informations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableBody>
            <TableRow>
              <TableCell className="font-medium">Appareil</TableCell>
              <TableCell>{machine.name}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Type</TableCell>
              <TableCell>{machine.type}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Adresse IP</TableCell>
              <TableCell>{machine.ip}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Emplacement</TableCell>
              <TableCell>{machine.location}</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Temps de réponse</TableCell>
              <TableCell>
                {device.lastResponseTime ? `${device.lastResponseTime} ms` : '-'}
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="font-medium">Dernier check</TableCell>
              <TableCell className="flex items-center gap-1">
                <Clock className="h-3 w-3 text-muted-foreground" />
                {device.lastChecked ? device.lastChecked.toLocaleTimeString() : '-'}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};
