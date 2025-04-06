
import React from 'react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft } from "lucide-react";
import { MonitoredDeviceStatus } from '@/hooks/useNetworkMonitoring';
import { Machine } from '@/db/types';
import { DeviceInfo } from './metrics/DeviceInfo';
import { DevicePerformance } from './metrics/DevicePerformance';
import { MetricsChart } from './metrics/MetricsChart';
import { AlertsTable } from './metrics/AlertsTable';
import { generateHistoricData } from './metrics/MetricsUtils';

interface DeviceMetricsDetailProps {
  device: MonitoredDeviceStatus;
  machine: Machine | undefined;
  onBack: () => void;
}

export const DeviceMetricsDetail: React.FC<DeviceMetricsDetailProps> = ({ 
  device, 
  machine,
  onBack
}) => {
  if (!machine) return null;

  const cpuHistoricData = generateHistoricData(device.metrics.cpuLoad || 50);
  const memoryHistoricData = generateHistoricData(device.metrics.memoryUsage || 40);

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onBack}
          className="flex items-center gap-1"
        >
          <ChevronLeft className="h-4 w-4" />
          Retour
        </Button>
        
        <h2 className="text-xl font-medium">{machine.name}</h2>
        <Badge variant="outline">{machine.type}</Badge>
        {device.isReachable ? (
          <Badge className="bg-green-500 hover:bg-green-600 text-white">En ligne</Badge>
        ) : (
          <Badge variant="destructive">Hors ligne</Badge>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <DeviceInfo device={device} machine={machine} />
        <DevicePerformance device={device} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <MetricsChart 
          title="Historique CPU" 
          data={cpuHistoricData}
          color="#3b82f6"
          fillColor="#3b82f680"
          icon="activity"
        />
        <MetricsChart 
          title="Historique Mémoire" 
          data={memoryHistoricData}
          color="#8b5cf6"
          fillColor="#8b5cf680"
          icon="database"
        />
      </div>

      <AlertsTable errors={device.errors} />
    </div>
  );
};
