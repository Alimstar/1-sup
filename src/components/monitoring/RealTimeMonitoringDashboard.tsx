
import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Activity, 
  AlertTriangle, 
  CheckCircle, 
  XCircle, 
  Zap, 
  TrendingUp,
  TrendingDown,
  Wifi,
  WifiOff
} from "lucide-react";
import { useAdvancedMachines } from '@/hooks/useAdvancedMachines';
import { useNetworkMonitoring } from '@/hooks/useNetworkMonitoring';

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  color: 'success' | 'warning' | 'danger' | 'info';
  trend?: 'up' | 'down' | 'stable';
}

const MetricCard: React.FC<MetricCardProps> = ({ 
  title, 
  value, 
  change, 
  icon, 
  color, 
  trend 
}) => {
  const colorClasses = {
    success: 'border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950',
    warning: 'border-yellow-200 bg-yellow-50 dark:border-yellow-800 dark:bg-yellow-950',
    danger: 'border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950',
    info: 'border-blue-200 bg-blue-50 dark:border-blue-800 dark:bg-blue-950'
  };

  const iconColors = {
    success: 'text-green-600 dark:text-green-400',
    warning: 'text-yellow-600 dark:text-yellow-400',
    danger: 'text-red-600 dark:text-red-400',
    info: 'text-blue-600 dark:text-blue-400'
  };

  return (
    <Card className={`${colorClasses[color]} hover-scale transition-all duration-200`}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className={iconColors[color]}>
            {icon}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">
            {value}
          </div>
          {change !== undefined && (
            <div className="flex items-center text-sm">
              {trend === 'up' && <TrendingUp className="h-3 w-3 text-green-500 mr-1" />}
              {trend === 'down' && <TrendingDown className="h-3 w-3 text-red-500 mr-1" />}
              <span className={trend === 'up' ? 'text-green-600' : trend === 'down' ? 'text-red-600' : 'text-gray-600'}>
                {change > 0 ? '+' : ''}{change}%
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export const RealTimeMonitoringDashboard: React.FC = () => {
  const { machines, statistics, isLoading } = useAdvancedMachines();
  const { monitoringStatus, deviceStatuses, startMonitoring, stopMonitoring, pollNow } = useNetworkMonitoring(machines);
  
  const [alerts, setAlerts] = useState<Array<{
    id: string;
    type: 'warning' | 'error' | 'info';
    message: string;
    timestamp: Date;
  }>>([]);

  // Simulation des métriques en temps réel
  const [realtimeMetrics, setRealtimeMetrics] = useState({
    networkHealth: 94,
    avgResponseTime: 23,
    throughput: 1.2,
    errorRate: 0.5
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setRealtimeMetrics(prev => ({
        networkHealth: Math.max(85, Math.min(100, prev.networkHealth + (Math.random() - 0.5) * 4)),
        avgResponseTime: Math.max(10, Math.min(100, prev.avgResponseTime + (Math.random() - 0.5) * 10)),
        throughput: Math.max(0.5, Math.min(5, prev.throughput + (Math.random() - 0.5) * 0.4)),
        errorRate: Math.max(0, Math.min(5, prev.errorRate + (Math.random() - 0.5) * 0.8))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Calcul des métriques avancées
  const advancedMetrics = useMemo(() => {
    const totalDevices = Object.keys(deviceStatuses).length;
    const onlineDevices = Object.values(deviceStatuses).filter(device => device.isReachable).length;
    const offlineDevices = totalDevices - onlineDevices;
    
    const criticalErrors = Object.values(deviceStatuses)
      .reduce((acc, device) => acc + device.errors.filter(err => err.severity === 'high').length, 0);
    
    const avgCpu = Object.values(deviceStatuses)
      .filter(device => device.metrics.cpuLoad !== undefined)
      .reduce((acc, device, _, arr) => acc + (device.metrics.cpuLoad || 0) / arr.length, 0);

    return {
      availability: totalDevices > 0 ? Math.round((onlineDevices / totalDevices) * 100) : 0,
      onlineDevices,
      offlineDevices,
      criticalErrors,
      avgCpu: Math.round(avgCpu),
      totalDevices
    };
  }, [deviceStatuses]);

  const handleStartMonitoring = () => {
    startMonitoring(30); // 30 secondes
    setAlerts(prev => [...prev, {
      id: Date.now().toString(),
      type: 'info',
      message: 'Surveillance en temps réel démarrée',
      timestamp: new Date()
    }]);
  };

  const handleStopMonitoring = () => {
    stopMonitoring();
    setAlerts(prev => [...prev, {
      id: Date.now().toString(),
      type: 'warning',
      message: 'Surveillance en temps réel arrêtée',
      timestamp: new Date()
    }]);
  };

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-16 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Contrôles de surveillance */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Surveillance en Temps Réel
            </CardTitle>
            <div className="flex items-center gap-2">
              <Badge variant={monitoringStatus.isActive ? "default" : "secondary"}>
                {monitoringStatus.isActive ? "Active" : "Inactive"}
              </Badge>
              {monitoringStatus.isActive ? (
                <Button variant="outline" onClick={handleStopMonitoring}>
                  Arrêter
                </Button>
              ) : (
                <Button onClick={handleStartMonitoring}>
                  Démarrer
                </Button>
              )}
              <Button variant="ghost" onClick={pollNow} disabled={!monitoringStatus.isActive}>
                <Zap className="h-4 w-4 mr-2" />
                Actualiser
              </Button>
            </div>
          </div>
          {monitoringStatus.lastCheck && (
            <p className="text-sm text-muted-foreground">
              Dernière vérification: {monitoringStatus.lastCheck.toLocaleTimeString('fr-FR')}
            </p>
          )}
        </CardHeader>
      </Card>

      {/* Métriques en temps réel */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard
          title="Santé Réseau"
          value={`${realtimeMetrics.networkHealth}%`}
          change={2.3}
          trend="up"
          icon={<Activity className="h-5 w-5" />}
          color="success"
        />
        <MetricCard
          title="Disponibilité"
          value={`${advancedMetrics.availability}%`}
          change={-0.1}
          trend="down"
          icon={<CheckCircle className="h-5 w-5" />}
          color={advancedMetrics.availability > 95 ? "success" : advancedMetrics.availability > 85 ? "warning" : "danger"}
        />
        <MetricCard
          title="Temps de Réponse"
          value={`${realtimeMetrics.avgResponseTime}ms`}
          change={-12}
          trend="down"
          icon={<Zap className="h-5 w-5" />}
          color={realtimeMetrics.avgResponseTime < 50 ? "success" : realtimeMetrics.avgResponseTime < 100 ? "warning" : "danger"}
        />
        <MetricCard
          title="Erreurs Critiques"
          value={advancedMetrics.criticalErrors}
          change={0}
          trend="stable"
          icon={<AlertTriangle className="h-5 w-5" />}
          color={advancedMetrics.criticalErrors === 0 ? "success" : advancedMetrics.criticalErrors < 5 ? "warning" : "danger"}
        />
      </div>

      {/* Statut des appareils */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="h-5 w-5" />
              Statut des Appareils
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Appareils en ligne</span>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="font-bold text-green-600">{advancedMetrics.onlineDevices}</span>
                </div>
              </div>
              <Progress 
                value={(advancedMetrics.onlineDevices / advancedMetrics.totalDevices) * 100} 
                className="h-2"
              />
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Appareils hors ligne</span>
                <div className="flex items-center gap-2">
                  <XCircle className="h-4 w-4 text-red-500" />
                  <span className="font-bold text-red-600">{advancedMetrics.offlineDevices}</span>
                </div>
              </div>
              <Progress 
                value={(advancedMetrics.offlineDevices / advancedMetrics.totalDevices) * 100} 
                className="h-2"
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Métriques Avancées
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Débit moyen</span>
                <span className="font-bold">{realtimeMetrics.throughput.toFixed(1)} Gbps</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Taux d'erreur</span>
                <span className="font-bold text-red-600">{realtimeMetrics.errorRate.toFixed(1)}%</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">CPU moyen</span>
                <span className="font-bold">{advancedMetrics.avgCpu}%</span>
              </div>
              <Progress value={advancedMetrics.avgCpu} className="h-2" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Alertes récentes */}
      {alerts.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Alertes Récentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {alerts.slice(-5).reverse().map(alert => (
                <Alert key={alert.id} variant={alert.type === 'error' ? 'destructive' : 'default'}>
                  <AlertDescription className="flex items-center justify-between">
                    <span>{alert.message}</span>
                    <span className="text-xs text-muted-foreground">
                      {alert.timestamp.toLocaleTimeString('fr-FR')}
                    </span>
                  </AlertDescription>
                </Alert>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
