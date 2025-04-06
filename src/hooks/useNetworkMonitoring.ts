
import { useState, useEffect } from 'react';
import { Machine } from '@/db/types';
import { NetworkMonitoringStatus, MonitoredDeviceStatus } from './network/types';
import { pollAllDevices } from './network/polling';
import { 
  notifyPollingComplete, 
  notifyMonitoringStarted, 
  notifyMonitoringStopped,
  notifyPollingStarted,
  notifyIntervalInvalid,
  notifyIntervalUpdated
} from './network/notification';

export type { NetworkMonitoringStatus, MonitoredDeviceStatus };

export function useNetworkMonitoring(machines: Machine[]) {
  const [monitoringStatus, setMonitoringStatus] = useState<NetworkMonitoringStatus>({
    isActive: false,
    lastCheck: null,
    errors: [],
    pollingInterval: 60,
  });

  const [deviceStatuses, setDeviceStatuses] = useState<Record<string, MonitoredDeviceStatus>>({});
  
  const pollDevices = async () => {
    const now = new Date();
    
    const supervisedMachines = machines.filter(m => m.supervised);
    
    if (supervisedMachines.length === 0) {
      setMonitoringStatus(prev => ({
        ...prev,
        lastCheck: now,
        isActive: true,
        errors: ['Aucun appareil supervisé trouvé'],
      }));
      return;
    }
    
    const newStatuses = pollAllDevices(supervisedMachines);
    
    setDeviceStatuses(newStatuses);
    setMonitoringStatus(prev => ({
      ...prev,
      lastCheck: now,
      isActive: true,
      errors: [],
    }));

    notifyPollingComplete(newStatuses, monitoringStatus);
  };
  
  const startMonitoring = (interval?: number) => {
    const newInterval = interval || monitoringStatus.pollingInterval;
    
    setMonitoringStatus(prev => ({
      ...prev,
      isActive: true,
      pollingInterval: newInterval
    }));
    
    notifyMonitoringStarted(newInterval);
  };
  
  const stopMonitoring = () => {
    setMonitoringStatus(prev => ({
      ...prev,
      isActive: false
    }));
    
    notifyMonitoringStopped();
  };
  
  const pollNow = () => {
    notifyPollingStarted();
    pollDevices();
  };
  
  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;
    
    if (monitoringStatus.isActive) {
      pollDevices();
      
      intervalId = setInterval(pollDevices, monitoringStatus.pollingInterval * 1000);
    }
    
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [monitoringStatus.isActive, monitoringStatus.pollingInterval, machines]);
  
  return {
    monitoringStatus,
    deviceStatuses,
    startMonitoring,
    stopMonitoring,
    pollNow,
    setPollingInterval: (interval: number) => {
      if (interval < 5) {
        notifyIntervalInvalid();
        return;
      }
      
      setMonitoringStatus(prev => ({
        ...prev,
        pollingInterval: interval
      }));
      
      notifyIntervalUpdated(interval);
    }
  };
}
