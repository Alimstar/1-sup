
import React from 'react';
import { MonitoringStatus } from './MonitoringStatus';
import { DeviceStats } from './DeviceStats';
import { MonitoringControls } from './MonitoringControls';
import { MachineTable } from '../MachineTable';
import { Machine } from '@/db/types';
import { MonitoringStatus as MonitoringStatusType, DeviceStatus } from '@/hooks/useNetworkMonitoring';

interface MonitoringDashboardProps {
  allMachines: Machine[];
  monitoringStatus: MonitoringStatusType;
  deviceStatuses: Record<string, DeviceStatus>;
  onStartMonitoring: () => void;
  onStopMonitoring: () => void;
  onPollNow: () => void;
  onSetPollingInterval: (seconds: number) => void;
  onEdit: (machine: Machine) => void;
  onDelete: (id: string) => void;
  onToggleSupervision: (id: string, supervised: boolean) => void;
}

export const MonitoringDashboard: React.FC<MonitoringDashboardProps> = ({ 
  allMachines,
  monitoringStatus,
  deviceStatuses,
  onStartMonitoring,
  onStopMonitoring,
  onPollNow,
  onSetPollingInterval,
  onEdit,
  onDelete,
  onToggleSupervision
}) => {
  return (
    <div className="space-y-6">
      <div className="rounded-md border">
        <div className="bg-muted/50 p-4 border-b">
          <h3 className="text-lg font-medium">Tableau de supervision</h3>
          <p className="text-sm text-muted-foreground">Statut du réseau et des équipements supervisés</p>
        </div>
        
        <div className="p-4 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <MonitoringStatus 
              monitoringStatus={monitoringStatus} 
              onSetPollingInterval={onSetPollingInterval}
            />
            <DeviceStats allMachines={allMachines} deviceStatuses={deviceStatuses} />
            <MonitoringControls 
              isActive={monitoringStatus.isActive}
              onStartMonitoring={onStartMonitoring}
              onStopMonitoring={onStopMonitoring}
              onPollNow={onPollNow}
            />
          </div>
          
          <MachineTable
            machines={allMachines.filter(m => m.supervised)}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleSupervision={onToggleSupervision}
            monitoringStatuses={deviceStatuses}
          />
        </div>
      </div>
    </div>
  );
};
