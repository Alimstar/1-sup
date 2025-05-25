
import { useState, useEffect } from 'react';
import { Machine } from '@/db/types';
import { NetworkMonitoringStatus, MonitoredDeviceStatus } from './network/types';
import { 
  pollDevices,
  startMonitoring as startMonitoringFn,
  stopMonitoring as stopMonitoringFn,
  pollNow as pollNowFn
} from './network/monitoringControls';
import { setPollingInterval as setPollingIntervalFn } from './network/intervalControl';

export type { NetworkMonitoringStatus, MonitoredDeviceStatus };

export function useNetworkMonitoring(machines: Machine[]) {
  const [monitoringStatus, setMonitoringStatus] = useState<NetworkMonitoringStatus>({
    isActive: false,
    lastCheck: null,
    errors: [],
    pollingInterval: 60,
  });

  const [deviceStatuses, setDeviceStatuses] = useState<Record<string, MonitoredDeviceStatus>>({});
  
  // Wrap the extracted functions to provide them with the necessary state and props
  const startMonitoringWrapper = (interval?: number) => {
    startMonitoringFn(interval, monitoringStatus, setMonitoringStatus);
  };
  
  const stopMonitoringWrapper = () => {
    stopMonitoringFn(setMonitoringStatus);
  };
  
  const pollNowWrapper = () => {
    pollNowFn(machines, setDeviceStatuses, setMonitoringStatus, monitoringStatus);
  };
  
  const setPollingIntervalWrapper = (interval: number) => {
    setPollingIntervalFn(interval, setMonitoringStatus);
  };
  
  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;
    
    if (monitoringStatus.isActive) {
      // Poll devices immediately when monitoring becomes active
      pollDevices(machines, setDeviceStatuses, setMonitoringStatus, monitoringStatus);
      
      // Set up the interval for polling
      intervalId = setInterval(() => {
        pollDevices(machines, setDeviceStatuses, setMonitoringStatus, monitoringStatus);
      }, monitoringStatus.pollingInterval * 1000);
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
    startMonitoring: startMonitoringWrapper,
    stopMonitoring: stopMonitoringWrapper,
    pollNow: pollNowWrapper,
    setPollingInterval: setPollingIntervalWrapper
  };
}
