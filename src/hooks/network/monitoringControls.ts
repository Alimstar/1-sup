
import { NetworkMonitoringStatus, MonitoredDeviceStatus } from './types';
import { pollAllDevices } from './polling';
import { 
  notifyMonitoringStarted, 
  notifyMonitoringStopped,
  notifyPollingStarted,
  notifyPollingComplete
} from './notification';

export const pollDevices = async (
  machines: any[], 
  setDeviceStatuses: React.Dispatch<React.SetStateAction<Record<string, MonitoredDeviceStatus>>>,
  setMonitoringStatus: React.Dispatch<React.SetStateAction<NetworkMonitoringStatus>>,
  monitoringStatus: NetworkMonitoringStatus
) => {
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

export const startMonitoring = (
  interval: number | undefined,
  monitoringStatus: NetworkMonitoringStatus,
  setMonitoringStatus: React.Dispatch<React.SetStateAction<NetworkMonitoringStatus>>
) => {
  const newInterval = interval || monitoringStatus.pollingInterval;
  
  setMonitoringStatus(prev => ({
    ...prev,
    isActive: true,
    pollingInterval: newInterval
  }));
  
  notifyMonitoringStarted(newInterval);
};

export const stopMonitoring = (
  setMonitoringStatus: React.Dispatch<React.SetStateAction<NetworkMonitoringStatus>>
) => {
  setMonitoringStatus(prev => ({
    ...prev,
    isActive: false
  }));
  
  notifyMonitoringStopped();
};

export const pollNow = (
  machines: any[],
  setDeviceStatuses: React.Dispatch<React.SetStateAction<Record<string, MonitoredDeviceStatus>>>,
  setMonitoringStatus: React.Dispatch<React.SetStateAction<NetworkMonitoringStatus>>,
  monitoringStatus: NetworkMonitoringStatus
) => {
  notifyPollingStarted();
  pollDevices(machines, setDeviceStatuses, setMonitoringStatus, monitoringStatus);
};
