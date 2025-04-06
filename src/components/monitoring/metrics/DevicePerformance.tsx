
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Activity } from "lucide-react";
import { MonitoredDeviceStatus } from '@/hooks/useNetworkMonitoring';

interface DevicePerformanceProps {
  device: MonitoredDeviceStatus;
}

export const DevicePerformance: React.FC<DevicePerformanceProps> = ({ device }) => {
  const getCpuLoadColor = (load: number) => {
    if (load > 80) return "#ef4444";
    if (load > 50) return "#f59e0b";
    return "#22c55e";
  };

  const getMemoryUsageColor = (usage: number) => {
    if (usage > 80) return "#ef4444";
    if (usage > 50) return "#f59e0b";
    return "#22c55e";
  };

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <Activity className="h-4 w-4 text-muted-foreground" />
          Performances Actuelles
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Utilisation CPU</span>
              <span className="text-sm font-bold">{Math.round(device.metrics.cpuLoad || 0)}%</span>
            </div>
            <Progress 
              value={device.metrics.cpuLoad} 
              style={{ "--progress-indicator-color": getCpuLoadColor(device.metrics.cpuLoad || 0) } as React.CSSProperties}
            />
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Utilisation Mémoire</span>
              <span className="text-sm font-bold">{Math.round(device.metrics.memoryUsage || 0)}%</span>
            </div>
            <Progress 
              value={device.metrics.memoryUsage} 
              style={{ "--progress-indicator-color": getMemoryUsageColor(device.metrics.memoryUsage || 0) } as React.CSSProperties}
            />
          </div>
          
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Espace Disque</span>
              <span className="text-sm font-bold">{Math.round(device.metrics.diskUsage || 0)}%</span>
            </div>
            <Progress value={device.metrics.diskUsage} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
