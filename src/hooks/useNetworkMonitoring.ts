
import { useState, useEffect } from 'react';
import { Machine } from '@/utils/mockMachines';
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
    setMonitoringStatus(prev => ({
      ...prev,
      lastCheck: now,
      isActive: true,
      errors: [], // Réinitialiser les erreurs globales
    }));

    // Notify user when monitoring completes
    if (monitoringStatus.isActive) {
      toast({
        title: "Surveillance réseau",
        description: `${Object.values(newStatuses).filter(s => s.isReachable).length}/${Object.values(newStatuses).length} appareils joignables`,
        duration: 3000,
      });
    }
  };
  
  // Démarrer/Arrêter la supervision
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
  
  // Effectuer un polling immédiat
  const pollNow = () => {
    toast({
      title: "Surveillance réseau",
      description: "Vérification immédiate en cours...",
      duration: 2000,
    });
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
