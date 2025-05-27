
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MonitoredDeviceStatus } from '@/hooks/useNetworkMonitoring';
import { Machine } from '@/utils/mockMachines';
import { ChevronRight, Wifi, WifiOff, AlertTriangle } from "lucide-react";

interface DeviceStatusListProps {
  devices: MonitoredDeviceStatus[];
  machines: Machine[];
  onSelectDevice: (deviceId: string) => void;
}

export const DeviceStatusList: React.FC<DeviceStatusListProps> = ({ 
  devices, 
  machines,
  onSelectDevice 
}) => {
  if (devices.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        Aucun appareil surveillé. Démarrez la surveillance ou ajoutez des appareils à surveiller.
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>État</TableHead>
            <TableHead>Appareil</TableHead>
            <TableHead>Type</TableHead>
            <TableHead>IP</TableHead>
            <TableHead>Temps de réponse</TableHead>
            <TableHead>CPU</TableHead>
            <TableHead>Mémoire</TableHead>
            <TableHead>Alertes</TableHead>
            <TableHead className="w-10"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {devices.map((device) => {
            const machine = machines.find(m => m.id === device.deviceId);
            if (!machine) return null;
            
            return (
              <TableRow key={device.deviceId}>
                <TableCell>
                  {device.isReachable ? (
                    <Wifi className="h-4 w-4 text-green-500" />
                  ) : (
                    <WifiOff className="h-4 w-4 text-red-500" />
                  )}
                </TableCell>
                <TableCell className="font-medium">{machine.name}</TableCell>
                <TableCell>
                  <Badge variant="outline">{machine.type}</Badge>
                </TableCell>
                <TableCell>{machine.ip}</TableCell>
                <TableCell>
                  {device.lastResponseTime ? `${device.lastResponseTime} ms` : '-'}
                </TableCell>
                <TableCell>
                  {device.metrics.cpuLoad !== undefined ? 
                    <Badge 
                      variant={device.metrics.cpuLoad > 80 ? "destructive" : "outline"}
                      className={device.metrics.cpuLoad > 50 && device.metrics.cpuLoad <= 80 
                        ? "bg-amber-500 hover:bg-amber-600" 
                        : device.metrics.cpuLoad <= 50 
                          ? "bg-green-500 hover:bg-green-600" 
                          : ""}
                    >
                      {Math.round(device.metrics.cpuLoad)}%
                    </Badge> : 
                    '-'
                  }
                </TableCell>
                <TableCell>
                  {device.metrics.memoryUsage !== undefined ? 
                    <Badge 
                      variant={device.metrics.memoryUsage > 80 ? "destructive" : "outline"}
                      className={device.metrics.memoryUsage > 50 && device.metrics.memoryUsage <= 80 
                        ? "bg-amber-500 hover:bg-amber-600" 
                        : device.metrics.memoryUsage <= 50 
                          ? "bg-green-500 hover:bg-green-600" 
                          : ""}
                    >
                      {Math.round(device.metrics.memoryUsage)}%
                    </Badge> : 
                    '-'
                  }
                </TableCell>
                <TableCell>
                  {device.errors.length > 0 ? (
                    <div className="flex items-center">
                      <AlertTriangle className="h-4 w-4 text-amber-500 mr-1" />
                      <span>{device.errors.length}</span>
                    </div>
                  ) : '-'}
                </TableCell>
                <TableCell>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => onSelectDevice(device.deviceId)}
                    title={device.isReachable ? "Voir les détails" : "Voir les détails (appareil hors ligne)"}
                  >
                    <ChevronRight className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
};
