
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DeviceStatus } from '@/hooks/useNetworkMonitoring';
import { Machine } from '@/db/types';

interface DeviceStatsProps {
  allMachines: Machine[];
  deviceStatuses: Record<string, DeviceStatus>;
}

export const DeviceStats: React.FC<DeviceStatsProps> = ({ allMachines, deviceStatuses }) => {
  // Calculate statistics
  const supervisedCount = allMachines.filter(m => m.supervised).length;
  const onlineCount = Object.values(deviceStatuses).filter(d => d.isReachable).length;
  const offlineCount = Object.values(deviceStatuses).filter(d => !d.isReachable).length;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Équipements supervisés</CardTitle>
        <CardDescription>Vue d'ensemble du réseau</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold">{supervisedCount}</div>
          <div className="text-xs text-muted-foreground">
            sur {allMachines.length} équipements
          </div>
        </div>
        <div className="flex justify-between mt-2">
          <Badge variant="success" className="py-1">
            {onlineCount} En ligne
          </Badge>
          <Badge variant="destructive" className="py-1">
            {offlineCount} Hors ligne
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};
