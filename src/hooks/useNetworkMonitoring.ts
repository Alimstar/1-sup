import { useState, useEffect } from 'react';
import { Machine, MonitoringError } from '@/db/types';
import { toast } from '@/hooks/use-toast';

export interface NetworkMonitoringStatus {
  isActive: boolean;
  lastCheck: Date | null;
  errors: string[];
  pollingInterval: number; // in seconds
}

export interface MonitoredDeviceStatus {
  deviceId: string;
  isReachable: boolean;
  lastResponseTime: number | null; // in ms
  lastChecked: Date | null;
  metrics: {
    cpuLoad?: number;
    memoryUsage?: number;
    diskUsage?: number;
    uptime?: number;
    temperature?: number;
    interfaceStatus?: Record<string, boolean>;
    trafficIn?: number;
    trafficOut?: number;
  };
  errors: MonitoringError[];
}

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
    const newStatuses: Record<string, MonitoredDeviceStatus> = {};
    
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
    
    for (const machine of supervisedMachines) {
      const isReachable = Math.random() < 0.9;
      
      const responseTime = isReachable ? Math.floor(Math.random() * 100) + 1 : null;
      
      const metrics = {
        cpuLoad: isReachable ? Math.random() * 100 : undefined,
        memoryUsage: isReachable ? Math.random() * 100 : undefined,
        diskUsage: isReachable ? Math.random() * 100 : undefined,
        uptime: isReachable ? Math.floor(Math.random() * 8640000) : undefined,
        temperature: isReachable ? Math.floor(Math.random() * 40) + 20 : undefined,
        interfaceStatus: isReachable ? {
          'eth0': Math.random() > 0.1,
          'eth1': Math.random() > 0.1
        } : undefined,
        trafficIn: isReachable ? Math.random() * 100 : undefined,
        trafficOut: isReachable ? Math.random() * 100 : undefined,
      };
      
      const errors: MonitoringError[] = [];
      if (!isReachable) {
        errors.push({
          severity: 'high',
          message: 'Équipement injoignable',
          timestamp: new Date()
        });
      } else if (metrics.cpuLoad && metrics.cpuLoad > 90) {
        errors.push({
          severity: 'high',
          message: 'Utilisation CPU critique',
          timestamp: new Date()
        });
      } else if (metrics.memoryUsage && metrics.memoryUsage > 90) {
        errors.push({
          severity: 'medium',
          message: 'Mémoire critique',
          timestamp: new Date()
        });
      }
      
      newStatuses[machine.id] = {
        deviceId: machine.id,
        isReachable,
        lastResponseTime: responseTime,
        lastChecked: now,
        metrics,
        errors
      };
    }
    
    setDeviceStatuses(newStatuses);
    setMonitoringStatus(prev => ({
      ...prev,
      lastCheck: now,
      isActive: true,
      errors: [],
    }));

    if (monitoringStatus.isActive) {
      toast({
        title: "Surveillance réseau",
        description: `${Object.values(newStatuses).filter(s => s.isReachable).length}/${Object.values(newStatuses).length} appareils joignables`,
        duration: 3000,
      });
    }
  };
  
  const startMonitoring = (interval?: number) => {
    const newInterval = interval || monitoringStatus.pollingInterval;
    
    setMonitoringStatus(prev => ({
      ...prev,
      isActive: true,
      pollingInterval: newInterval
    }));
    
    toast({
      title: "Surveillance réseau activée",
      description: `Intervalle de polling: ${newInterval} secondes`,
      duration: 3000,
    });
  };
  
  const stopMonitoring = () => {
    setMonitoringStatus(prev => ({
      ...prev,
      isActive: false
    }));
    
    toast({
      title: "Surveillance réseau désactivée",
      description: "Le monitoring a été arrêté",
      duration: 3000,
    });
  };
  
  const pollNow = () => {
    toast({
      title: "Surveillance réseau",
      description: "Vérification immédiate en cours...",
      duration: 2000,
    });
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
        toast({
          title: "Intervalle non valide",
          description: "L'intervalle minimum est de 5 secondes",
          variant: "destructive",
          duration: 3000,
        });
        return;
      }
      
      setMonitoringStatus(prev => ({
        ...prev,
        pollingInterval: interval
      }));
      
      toast({
        title: "Intervalle de polling mis à jour",
        description: `Nouvel intervalle: ${interval} secondes`,
        duration: 3000,
      });
    }
  };
}
