
import { useState, useEffect } from 'react';
import { Machine } from '@/utils/mockMachines';

interface NetworkMonitoringStatus {
  isActive: boolean;
  lastCheck: Date | null;
  errors: string[];
  pollingInterval: number; // in seconds
}

interface MonitoredDeviceStatus {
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
  errors: string[];
}

export function useNetworkMonitoring(machines: Machine[]) {
  const [monitoringStatus, setMonitoringStatus] = useState<NetworkMonitoringStatus>({
    isActive: false,
    lastCheck: null,
    errors: [],
    pollingInterval: 60,
  });

  const [deviceStatuses, setDeviceStatuses] = useState<Record<string, MonitoredDeviceStatus>>({});
  
  // Dans une implémentation réelle, cette fonction se connecterait aux appareils via SNMP
  const pollDevices = async () => {
    // Simulation du polling SNMP - dans une implémentation réelle, ceci utiliserait une 
    // bibliothèque SNMP pour interroger les appareils réseau
    
    const now = new Date();
    const newStatuses: Record<string, MonitoredDeviceStatus> = {};
    
    // Nous simulons uniquement des requêtes pour les appareils supervisés
    const supervisedMachines = machines.filter(m => m.supervised);
    
    for (const machine of supervisedMachines) {
      // Simuler une probabilité de 90% que l'appareil réponde
      const isReachable = Math.random() < 0.9;
      
      // Simuler un temps de réponse entre 1 et 100ms
      const responseTime = isReachable ? Math.floor(Math.random() * 100) + 1 : null;
      
      // Générer des métriques aléatoires pour la simulation
      const metrics = {
        cpuLoad: isReachable ? Math.random() * 100 : undefined,
        memoryUsage: isReachable ? Math.random() * 100 : undefined,
        diskUsage: isReachable ? Math.random() * 100 : undefined,
        uptime: isReachable ? Math.floor(Math.random() * 8640000) : undefined, // jusqu'à 100 jours en secondes
        temperature: isReachable ? Math.floor(Math.random() * 40) + 20 : undefined, // entre 20°C et 60°C
        interfaceStatus: isReachable ? {
          'eth0': Math.random() > 0.1,
          'eth1': Math.random() > 0.1
        } : undefined,
        trafficIn: isReachable ? Math.random() * 100 : undefined, // Mbps
        trafficOut: isReachable ? Math.random() * 100 : undefined, // Mbps
      };
      
      // Gérer les erreurs potentielles
      const errors: string[] = [];
      if (!isReachable) {
        errors.push('Équipement injoignable');
      } else if (metrics.cpuLoad && metrics.cpuLoad > 90) {
        errors.push('Utilisation CPU critique');
      } else if (metrics.memoryUsage && metrics.memoryUsage > 90) {
        errors.push('Mémoire critique');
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
    setMonitoringStatus({
      ...monitoringStatus,
      lastCheck: now,
      isActive: true,
      errors: [], // Réinitialiser les erreurs globales
    });
  };
  
  // Démarrer/Arrêter la supervision
  const startMonitoring = (interval?: number) => {
    setMonitoringStatus({
      ...monitoringStatus,
      isActive: true,
      pollingInterval: interval || monitoringStatus.pollingInterval
    });
  };
  
  const stopMonitoring = () => {
    setMonitoringStatus({
      ...monitoringStatus,
      isActive: false
    });
  };
  
  // Effectuer un polling immédiat
  const pollNow = () => {
    pollDevices();
  };
  
  // Gérer le polling périodique
  useEffect(() => {
    let intervalId: NodeJS.Timeout | null = null;
    
    if (monitoringStatus.isActive) {
      // Effectuer un polling initial
      pollDevices();
      
      // Configurer le polling périodique
      intervalId = setInterval(pollDevices, monitoringStatus.pollingInterval * 1000);
    }
    
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [monitoringStatus.isActive, monitoringStatus.pollingInterval, machines]);
  
  // Retourner l'état et les contrôles pour le monitoring
  return {
    monitoringStatus,
    deviceStatuses,
    startMonitoring,
    stopMonitoring,
    pollNow,
    setPollingInterval: (interval: number) => {
      setMonitoringStatus({
        ...monitoringStatus,
        pollingInterval: interval
      });
    }
  };
}
