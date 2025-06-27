
import { useState, useEffect, useCallback } from 'react';
import { toast } from '@/hooks/use-toast';

export interface ExpertMetrics {
  timestamp: Date;
  networkHealth: number;
  responseTime: number;
  throughput: number;
  errorRate: number;
  uptime: number;
  threats: number;
  activeConnections: number;
  bandwidthUtilization: number;
  packetLoss: number;
}

export interface NetworkDevice {
  id: string;
  name: string;
  type: 'server' | 'router' | 'switch' | 'firewall' | 'endpoint';
  status: 'online' | 'warning' | 'offline' | 'maintenance';
  ip: string;
  location: string;
  metrics: {
    cpu: number;
    memory: number;
    disk: number;
    temperature: number;
    uptime: number;
    responseTime: number;
    packetsPerSecond: number;
    errorCount: number;
  };
  alerts: Array<{
    id: string;
    type: 'critical' | 'warning' | 'info';
    message: string;
    timestamp: Date;
  }>;
  lastSeen: Date;
  supervised: boolean;
}

export interface PredictiveAlert {
  id: string;
  deviceId: string;
  type: 'performance' | 'capacity' | 'failure' | 'security';
  severity: 'low' | 'medium' | 'high' | 'critical';
  message: string;
  prediction: string;
  confidence: number;
  timeToEvent: number; // en heures
  recommendedAction: string;
  timestamp: Date;
}

export const useExpertMonitoring = () => {
  const [metrics, setMetrics] = useState<ExpertMetrics[]>([]);
  const [devices, setDevices] = useState<NetworkDevice[]>([]);
  const [predictiveAlerts, setPredictiveAlerts] = useState<PredictiveAlert[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  // Simulation de données de monitoring
  const generateMockMetrics = useCallback((): ExpertMetrics => {
    const baseMetrics = {
      networkHealth: 94,
      responseTime: 23,
      throughput: 1250,
      errorRate: 0.2,
      uptime: 99.8,
      threats: 3,
      activeConnections: 1500,
      bandwidthUtilization: 67,
      packetLoss: 0.1
    };

    return {
      timestamp: new Date(),
      networkHealth: Math.max(85, Math.min(100, baseMetrics.networkHealth + (Math.random() - 0.5) * 4)),
      responseTime: Math.max(10, Math.min(50, baseMetrics.responseTime + (Math.random() - 0.5) * 6)),
      throughput: Math.max(800, Math.min(2000, baseMetrics.throughput + (Math.random() - 0.5) * 100)),
      errorRate: Math.max(0, Math.min(2, baseMetrics.errorRate + (Math.random() - 0.5) * 0.4)),
      uptime: Math.max(95, Math.min(100, baseMetrics.uptime + (Math.random() - 0.5) * 0.5)),
      threats: Math.max(0, Math.min(10, baseMetrics.threats + Math.floor((Math.random() - 0.7) * 3))),
      activeConnections: Math.max(1000, Math.min(3000, baseMetrics.activeConnections + Math.floor((Math.random() - 0.5) * 200))),
      bandwidthUtilization: Math.max(40, Math.min(90, baseMetrics.bandwidthUtilization + (Math.random() - 0.5) * 10)),
      packetLoss: Math.max(0, Math.min(1, baseMetrics.packetLoss + (Math.random() - 0.5) * 0.2))
    };
  }, []);

  const generateMockDevices = useCallback((): NetworkDevice[] => {
    return [
      {
        id: '1',
        name: 'Core Router Principal',
        type: 'router',
        status: 'online',
        ip: '192.168.1.1',
        location: 'Salle Serveur A',
        metrics: {
          cpu: 45 + Math.random() * 20,
          memory: 67 + Math.random() * 15,
          disk: 23 + Math.random() * 10,
          temperature: 42 + Math.random() * 8,
          uptime: 99.8,
          responseTime: 12 + Math.random() * 5,
          packetsPerSecond: 15000 + Math.random() * 5000,
          errorCount: Math.floor(Math.random() * 3)
        },
        alerts: [],
        lastSeen: new Date(),
        supervised: true
      },
      {
        id: '2',
        name: 'Serveur Application',
        type: 'server',
        status: Math.random() > 0.7 ? 'warning' : 'online',
        ip: '192.168.1.100',
        location: 'Datacenter B',
        metrics: {
          cpu: 70 + Math.random() * 25,
          memory: 78 + Math.random() * 15,
          disk: 67 + Math.random() * 20,
          temperature: 55 + Math.random() * 15,
          uptime: 97.2,
          responseTime: 35 + Math.random() * 20,
          packetsPerSecond: 8000 + Math.random() * 3000,
          errorCount: Math.floor(Math.random() * 5)
        },
        alerts: [],
        lastSeen: new Date(Date.now() - Math.random() * 300000),
        supervised: true
      },
      {
        id: '3',
        name: 'Firewall Périmètre',
        type: 'firewall',
        status: 'online',
        ip: '192.168.1.254',
        location: 'DMZ',
        metrics: {
          cpu: 34 + Math.random() * 15,
          memory: 45 + Math.random() * 20,
          disk: 12 + Math.random() * 8,
          temperature: 38 + Math.random() * 10,
          uptime: 99.9,
          responseTime: 8 + Math.random() * 4,
          packetsPerSecond: 25000 + Math.random() * 10000,
          errorCount: Math.floor(Math.random() * 2)
        },
        alerts: [],
        lastSeen: new Date(Date.now() - Math.random() * 60000),
        supervised: true
      }
    ];
  }, []);

  const generatePredictiveAlerts = useCallback((): PredictiveAlert[] => {
    const alerts = [];
    
    if (Math.random() > 0.6) {
      alerts.push({
        id: Date.now().toString(),
        deviceId: '2',
        type: 'performance',
        severity: 'high',
        message: 'Dégradation des performances détectée',
        prediction: 'Surcharge CPU prévue dans les 2 prochaines heures',
        confidence: 87,
        timeToEvent: 2,
        recommendedAction: 'Réduire la charge ou ajouter des ressources',
        timestamp: new Date()
      });
    }

    if (Math.random() > 0.8) {
      alerts.push({
        id: (Date.now() + 1).toString(),
        deviceId: '1',
        type: 'capacity',
        severity: 'medium',
        message: 'Capacité réseau approchant la limite',
        prediction: 'Saturation de la bande passante prévue sous 6 heures',
        confidence: 74,
        timeToEvent: 6,
        recommendedAction: 'Planifier une extension de capacité',
        timestamp: new Date()
      });
    }

    return alerts;
  }, []);

  // Démarrer le monitoring
  const startMonitoring = useCallback(() => {
    setIsMonitoring(true);
    
    const interval = setInterval(() => {
      const newMetrics = generateMockMetrics();
      const newDevices = generateMockDevices();
      const newPredictiveAlerts = generatePredictiveAlerts();
      
      setMetrics(prev => [...prev.slice(-50), newMetrics]); // Garder 50 derniers points
      setDevices(newDevices);
      setPredictiveAlerts(prev => [...prev, ...newPredictiveAlerts]);
      setLastUpdate(new Date());

      // Notifications pour les alertes critiques
      newPredictiveAlerts.forEach(alert => {
        if (alert.severity === 'critical' || alert.severity === 'high') {
          toast({
            title: `Alerte Prédictive: ${alert.message}`,
            description: alert.prediction,
            variant: alert.severity === 'critical' ? 'destructive' : 'default',
          });
        }
      });

      // Vérifier les seuils critiques
      if (newMetrics.networkHealth < 90) {
        toast({
          title: "Santé Réseau Dégradée",
          description: `Santé du réseau: ${newMetrics.networkHealth.toFixed(1)}%`,
          variant: "destructive",
        });
      }

      if (newMetrics.responseTime > 40) {
        toast({
          title: "Latence Élevée Détectée",
          description: `Temps de réponse: ${newMetrics.responseTime.toFixed(1)}ms`,
        });
      }

    }, 5000); // Mise à jour toutes les 5 secondes

    return () => clearInterval(interval);
  }, [generateMockMetrics, generateMockDevices, generatePredictiveAlerts]);

  // Arrêter le monitoring
  const stopMonitoring = useCallback(() => {
    setIsMonitoring(false);
  }, []);

  // Acquitter une alerte prédictive
  const acknowledgeAlert = useCallback((alertId: string) => {
    setPredictiveAlerts(prev => prev.filter(alert => alert.id !== alertId));
    toast({
      title: "Alerte Acquittée",
      description: "L'alerte prédictive a été prise en compte",
    });
  }, []);

  // Obtenir les métriques actuelles
  const getCurrentMetrics = useCallback((): ExpertMetrics | null => {
    return metrics.length > 0 ? metrics[metrics.length - 1] : null;
  }, [metrics]);

  // Obtenir les statistiques sur une période
  const getStatsForPeriod = useCallback((hours: number) => {
    const cutoff = new Date(Date.now() - hours * 60 * 60 * 1000);
    const periodMetrics = metrics.filter(m => m.timestamp >= cutoff);
    
    if (periodMetrics.length === 0) return null;

    return {
      avgNetworkHealth: periodMetrics.reduce((sum, m) => sum + m.networkHealth, 0) / periodMetrics.length,
      avgResponseTime: periodMetrics.reduce((sum, m) => sum + m.responseTime, 0) / periodMetrics.length,
      maxThroughput: Math.max(...periodMetrics.map(m => m.throughput)),
      totalThreats: periodMetrics.reduce((sum, m) => sum + m.threats, 0),
      minUptime: Math.min(...periodMetrics.map(m => m.uptime))
    };
  }, [metrics]);

  // Initialisation
  useEffect(() => {
    const cleanup = startMonitoring();
    return cleanup;
  }, [startMonitoring]);

  return {
    // État
    metrics,
    devices,
    predictiveAlerts,
    isMonitoring,
    lastUpdate,
    
    // Actions
    startMonitoring,
    stopMonitoring,
    acknowledgeAlert,
    
    // Utilitaires
    getCurrentMetrics,
    getStatsForPeriod,
    
    // Statistiques rapides
    currentMetrics: getCurrentMetrics(),
    deviceCount: devices.length,
    onlineDevices: devices.filter(d => d.status === 'online').length,
    alertCount: predictiveAlerts.length,
    criticalAlerts: predictiveAlerts.filter(a => a.severity === 'critical').length
  };
};
