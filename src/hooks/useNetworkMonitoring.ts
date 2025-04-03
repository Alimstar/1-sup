
import { useState, useEffect, useCallback } from 'react';
import { Machine } from '@/db/types';

export interface DeviceStatus {
  isReachable: boolean;
  lastPingTime?: number;
  lastCheck: Date;
}

export interface MonitoringStatus {
  isActive: boolean;
  pollingInterval: number;
  lastCheck?: Date;
}

export const useNetworkMonitoring = (machines: Machine[]) => {
  const [monitoringStatus, setMonitoringStatus] = useState<MonitoringStatus>({
    isActive: false,
    pollingInterval: 30,
  });
  
  const [deviceStatuses, setDeviceStatuses] = useState<Record<string, DeviceStatus>>({});
  const [intervalId, setIntervalId] = useState<number | null>(null);
  
  // Simulation d'un ping et collecte des résultats
  const checkDevices = useCallback(() => {
    const supervisedMachines = machines.filter(m => m.supervised);
    const now = new Date();
    
    const newStatuses: Record<string, DeviceStatus> = {};
    
    supervisedMachines.forEach(machine => {
      // Simulation de ping - 80% de chance d'être en ligne pour un test réaliste
      const isReachable = Math.random() > 0.2;
      const pingTime = isReachable ? Math.floor(Math.random() * 100) + 1 : undefined;
      
      newStatuses[machine.id] = {
        isReachable,
        lastPingTime: pingTime,
        lastCheck: now
      };
    });
    
    setDeviceStatuses(prev => ({
      ...prev,
      ...newStatuses
    }));
    
    setMonitoringStatus(prev => ({
      ...prev,
      lastCheck: now
    }));
  }, [machines]);
  
  // Démarrer la surveillance
  const startMonitoring = useCallback(() => {
    if (intervalId) {
      clearInterval(intervalId);
    }
    
    checkDevices();
    
    const id = window.setInterval(() => {
      checkDevices();
    }, monitoringStatus.pollingInterval * 1000);
    
    setIntervalId(id);
    setMonitoringStatus(prev => ({
      ...prev,
      isActive: true
    }));
  }, [checkDevices, monitoringStatus.pollingInterval, intervalId]);
  
  // Arrêter la surveillance
  const stopMonitoring = useCallback(() => {
    if (intervalId) {
      clearInterval(intervalId);
      setIntervalId(null);
    }
    
    setMonitoringStatus(prev => ({
      ...prev,
      isActive: false
    }));
  }, [intervalId]);
  
  // Vérification ponctuelle
  const pollNow = useCallback(() => {
    checkDevices();
  }, [checkDevices]);
  
  // Changer l'intervalle de surveillance
  const setPollingInterval = useCallback((seconds: number) => {
    setMonitoringStatus(prev => ({
      ...prev,
      pollingInterval: seconds
    }));
    
    // Si le monitoring est actif, redémarrer avec le nouvel intervalle
    if (monitoringStatus.isActive) {
      stopMonitoring();
      setTimeout(() => {
        startMonitoring();
      }, 100);
    }
  }, [monitoringStatus.isActive, startMonitoring, stopMonitoring]);
  
  // Nettoyer l'intervalle lors du démontage du composant
  useEffect(() => {
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [intervalId]);
  
  return {
    monitoringStatus,
    deviceStatuses,
    startMonitoring,
    stopMonitoring,
    pollNow,
    setPollingInterval
  };
};
