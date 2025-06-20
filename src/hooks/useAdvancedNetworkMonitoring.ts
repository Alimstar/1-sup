
import { useState, useEffect, useCallback, useRef } from 'react';
import { Machine } from '@/db/types';
import { useToast } from '@/hooks/use-toast';

interface AdvancedMonitoringMetrics {
  responseTime: number;
  packetLoss: number;
  bandwidth: number;
  jitter: number;
  latency: number;
  uptime: number;
  cpuUsage: number;
  memoryUsage: number;
  diskUsage: number;
  networkIn: number;
  networkOut: number;
  timestamp: Date;
}

interface MonitoringAlert {
  id: string;
  deviceId: string;
  type: 'critical' | 'warning' | 'info';
  message: string;
  timestamp: Date;
  acknowledged: boolean;
}

interface DeviceHealth {
  deviceId: string;
  status: 'healthy' | 'warning' | 'critical' | 'offline';
  score: number;
  lastSeen: Date;
  metrics: AdvancedMonitoringMetrics;
  alerts: MonitoringAlert[];
}

export const useAdvancedNetworkMonitoring = (machines: Machine[]) => {
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [deviceHealth, setDeviceHealth] = useState<Record<string, DeviceHealth>>({});
  const [globalAlerts, setGlobalAlerts] = useState<MonitoringAlert[]>([]);
  const [monitoringHistory, setMonitoringHistory] = useState<Record<string, AdvancedMonitoringMetrics[]>>({});
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const { toast } = useToast();

  // Simulation de métriques avancées
  const generateMetrics = useCallback((machine: Machine): AdvancedMonitoringMetrics => {
    const baseLatency = Math.random() * 50 + 10;
    const isHealthy = Math.random() > 0.1; // 90% de chances d'être en bonne santé
    
    return {
      responseTime: isHealthy ? baseLatency : baseLatency * 3,
      packetLoss: isHealthy ? Math.random() * 0.5 : Math.random() * 5,
      bandwidth: Math.random() * 100 + 50,
      jitter: Math.random() * 5,
      latency: baseLatency,
      uptime: Math.random() * 100,
      cpuUsage: Math.random() * 100,
      memoryUsage: Math.random() * 100,
      diskUsage: Math.random() * 100,
      networkIn: Math.random() * 1000,
      networkOut: Math.random() * 800,
      timestamp: new Date()
    };
  }, []);

  // Calcul du score de santé
  const calculateHealthScore = useCallback((metrics: AdvancedMonitoringMetrics): number => {
    let score = 100;
    
    // Pénalités basées sur les métriques
    if (metrics.responseTime > 100) score -= 20;
    if (metrics.packetLoss > 1) score -= 15;
    if (metrics.cpuUsage > 80) score -= 10;
    if (metrics.memoryUsage > 90) score -= 15;
    if (metrics.diskUsage > 95) score -= 20;
    
    return Math.max(0, score);
  }, []);

  // Génération d'alertes basées sur les métriques
  const generateAlerts = useCallback((deviceId: string, metrics: AdvancedMonitoringMetrics): MonitoringAlert[] => {
    const alerts: MonitoringAlert[] = [];
    
    if (metrics.responseTime > 200) {
      alerts.push({
        id: `${deviceId}-response-${Date.now()}`,
        deviceId,
        type: 'critical',
        message: `Temps de réponse élevé: ${metrics.responseTime.toFixed(0)}ms`,
        timestamp: new Date(),
        acknowledged: false
      });
    }
    
    if (metrics.packetLoss > 2) {
      alerts.push({
        id: `${deviceId}-packet-${Date.now()}`,
        deviceId,
        type: 'warning',
        message: `Perte de paquets: ${metrics.packetLoss.toFixed(1)}%`,
        timestamp: new Date(),
        acknowledged: false
      });
    }
    
    if (metrics.cpuUsage > 90) {
      alerts.push({
        id: `${deviceId}-cpu-${Date.now()}`,
        deviceId,
        type: 'critical',
        message: `Utilisation CPU critique: ${metrics.cpuUsage.toFixed(0)}%`,
        timestamp: new Date(),
        acknowledged: false
      });
    }
    
    if (metrics.memoryUsage > 95) {
      alerts.push({
        id: `${deviceId}-memory-${Date.now()}`,
        deviceId,
        type: 'critical',
        message: `Mémoire critique: ${metrics.memoryUsage.toFixed(0)}%`,
        timestamp: new Date(),
        acknowledged: false
      });
    }
    
    return alerts;
  }, []);

  // Démarrage de la surveillance
  const startMonitoring = useCallback((intervalSeconds: number = 30) => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    
    setIsMonitoring(true);
    
    const monitorDevices = () => {
      const newDeviceHealth: Record<string, DeviceHealth> = {};
      const newAlerts: MonitoringAlert[] = [];
      
      machines.forEach(machine => {
        const metrics = generateMetrics(machine);
        const healthScore = calculateHealthScore(metrics);
        const alerts = generateAlerts(machine.id, metrics);
        
        let status: DeviceHealth['status'] = 'healthy';
        if (healthScore < 30) status = 'critical';
        else if (healthScore < 60) status = 'warning';
        else if (Math.random() > 0.95) status = 'offline';
        
        newDeviceHealth[machine.id] = {
          deviceId: machine.id,
          status,
          score: healthScore,
          lastSeen: new Date(),
          metrics,
          alerts
        };
        
        newAlerts.push(...alerts);
        
        // Mise à jour de l'historique
        setMonitoringHistory(prev => ({
          ...prev,
          [machine.id]: [...(prev[machine.id] || []), metrics].slice(-100) // Garder les 100 dernières mesures
        }));
      });
      
      setDeviceHealth(newDeviceHealth);
      
      // Ajout des nouvelles alertes
      if (newAlerts.length > 0) {
        setGlobalAlerts(prev => [...prev, ...newAlerts].slice(-50)); // Garder les 50 dernières alertes
        
        // Notification toast pour les alertes critiques
        newAlerts.filter(alert => alert.type === 'critical').forEach(alert => {
          const machine = machines.find(m => m.id === alert.deviceId);
          toast({
            title: "Alerte Critique",
            description: `${machine?.name}: ${alert.message}`,
            variant: "destructive"
          });
        });
      }
    };
    
    // Première exécution immédiate
    monitorDevices();
    
    // Puis répétition selon l'intervalle
    intervalRef.current = setInterval(monitorDevices, intervalSeconds * 1000);
    
    toast({
      title: "Surveillance Démarrée",
      description: `Surveillance avancée active (intervalle: ${intervalSeconds}s)`
    });
  }, [machines, generateMetrics, calculateHealthScore, generateAlerts, toast]);

  // Arrêt de la surveillance
  const stopMonitoring = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    
    setIsMonitoring(false);
    
    toast({
      title: "Surveillance Arrêtée",
      description: "La surveillance en temps réel a été désactivée"
    });
  }, [toast]);

  // Acquittement d'une alerte
  const acknowledgeAlert = useCallback((alertId: string) => {
    setGlobalAlerts(prev => 
      prev.map(alert => 
        alert.id === alertId 
          ? { ...alert, acknowledged: true }
          : alert
      )
    );
    
    setDeviceHealth(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(deviceId => {
        updated[deviceId] = {
          ...updated[deviceId],
          alerts: updated[deviceId].alerts.map(alert =>
            alert.id === alertId 
              ? { ...alert, acknowledged: true }
              : alert
          )
        };
      });
      return updated;
    });
  }, []);

  // Suppression des alertes acquittées
  const clearAcknowledgedAlerts = useCallback(() => {
    setGlobalAlerts(prev => prev.filter(alert => !alert.acknowledged));
    
    setDeviceHealth(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(deviceId => {
        updated[deviceId] = {
          ...updated[deviceId],
          alerts: updated[deviceId].alerts.filter(alert => !alert.acknowledged)
        };
      });
      return updated;
    });
  }, []);

  // Nettoyage à la désactivation
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, []);

  // Statistiques globales
  const globalStats = {
    totalDevices: machines.length,
    healthyDevices: Object.values(deviceHealth).filter(d => d.status === 'healthy').length,
    warningDevices: Object.values(deviceHealth).filter(d => d.status === 'warning').length,
    criticalDevices: Object.values(deviceHealth).filter(d => d.status === 'critical').length,
    offlineDevices: Object.values(deviceHealth).filter(d => d.status === 'offline').length,
    totalAlerts: globalAlerts.length,
    criticalAlerts: globalAlerts.filter(a => a.type === 'critical' && !a.acknowledged).length,
    averageHealthScore: Object.values(deviceHealth).reduce((acc, d) => acc + d.score, 0) / Object.values(deviceHealth).length || 0
  };

  return {
    isMonitoring,
    deviceHealth,
    globalAlerts,
    monitoringHistory,
    globalStats,
    startMonitoring,
    stopMonitoring,
    acknowledgeAlert,
    clearAcknowledgedAlerts
  };
};
