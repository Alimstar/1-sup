
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Activity, 
  TrendingUp, 
  TrendingDown, 
  Zap, 
  Shield, 
  Globe,
  Server,
  Wifi,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  Settings,
  BarChart3
} from "lucide-react";
import { useExpertMachines } from '@/hooks/useExpertMachines';
import { useAdvancedNetworkMonitoring } from '@/hooks/useAdvancedNetworkMonitoring';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
);

interface MetricCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: React.ReactNode;
  color: 'success' | 'warning' | 'danger' | 'info';
  trend?: 'up' | 'down' | 'stable';
  description?: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ 
  title, 
  value, 
  change, 
  icon, 
  color, 
  trend,
  description 
}) => {
  const colorClasses = {
    success: 'border-green-200 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900',
    warning: 'border-yellow-200 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900',
    danger: 'border-red-200 bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900',
    info: 'border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900'
  };

  const iconColors = {
    success: 'text-green-600 dark:text-green-400',
    warning: 'text-yellow-600 dark:text-yellow-400',
    danger: 'text-red-600 dark:text-red-400',
    info: 'text-blue-600 dark:text-blue-400'
  };

  return (
    <Card className={`${colorClasses[color]} hover-scale transition-all duration-300 border-2`}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className={`${iconColors[color]} p-2 rounded-lg bg-white/50 dark:bg-black/20`}>
            {icon}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-2">
          <div className="text-3xl font-bold">
            {value}
          </div>
          {description && (
            <p className="text-xs text-muted-foreground">{description}</p>
          )}
          {change !== undefined && (
            <div className="flex items-center text-sm">
              {trend === 'up' && <TrendingUp className="h-4 w-4 text-green-500 mr-1" />}
              {trend === 'down' && <TrendingDown className="h-4 w-4 text-red-500 mr-1" />}
              {trend === 'stable' && <Activity className="h-4 w-4 text-gray-500 mr-1" />}
              <span className={
                trend === 'up' ? 'text-green-600' : 
                trend === 'down' ? 'text-red-600' : 
                'text-gray-600'
              }>
                {change > 0 ? '+' : ''}{change}%
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export const ExpertDashboard: React.FC = () => {
  const { machines, metrics, isLoading, refreshData, isFetching } = useExpertMachines();
  const { 
    isMonitoring, 
    deviceHealth, 
    globalStats, 
    startMonitoring, 
    stopMonitoring 
  } = useAdvancedNetworkMonitoring(machines);
  
  const [realtimeData, setRealtimeData] = useState({
    networkLatency: 25,
    throughput: 1.8,
    errorRate: 0.3,
    cpuAverage: 45
  });

  // Simulation de données en temps réel
  useEffect(() => {
    const interval = setInterval(() => {
      setRealtimeData(prev => ({
        networkLatency: Math.max(15, Math.min(50, prev.networkLatency + (Math.random() - 0.5) * 8)),
        throughput: Math.max(0.8, Math.min(3.0, prev.throughput + (Math.random() - 0.5) * 0.3)),
        errorRate: Math.max(0, Math.min(2, prev.errorRate + (Math.random() - 0.5) * 0.4)),
        cpuAverage: Math.max(20, Math.min(80, prev.cpuAverage + (Math.random() - 0.5) * 10))
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Configuration des graphiques
  const networkTrendData = {
    labels: Array.from({ length: 24 }, (_, i) => `${i}:00`),
    datasets: [
      {
        label: 'Latence (ms)',
        data: Array.from({ length: 24 }, () => Math.floor(Math.random() * 40) + 10),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        tension: 0.4,
        fill: true
      },
      {
        label: 'Débit (Gbps)',
        data: Array.from({ length: 24 }, () => Math.random() * 2 + 1),
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        tension: 0.4,
        yAxisID: 'y1'
      }
    ]
  };

  const machineTypeData = {
    labels: Object.keys(metrics.byType),
    datasets: [{
      data: Object.values(metrics.byType),
      backgroundColor: [
        'rgba(59, 130, 246, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)'
      ],
      borderColor: [
        'rgb(59, 130, 246)',
        'rgb(16, 185, 129)',
        'rgb(245, 158, 11)',
        'rgb(239, 68, 68)'
      ],
      borderWidth: 2
    }]
  };

  if (isLoading) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-20 bg-muted rounded"></div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* En-tête avec contrôles */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Tableau de Bord Expert
          </h1>
          <p className="text-muted-foreground mt-1">
            Surveillance avancée et métriques en temps réel
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={refreshData}
            disabled={isFetching}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`h-4 w-4 ${isFetching ? 'animate-spin' : ''}`} />
            Actualiser
          </Button>
          {isMonitoring ? (
            <Button variant="destructive" onClick={stopMonitoring}>
              <Activity className="h-4 w-4 mr-2" />
              Arrêter
            </Button>
          ) : (
            <Button onClick={() => startMonitoring(30)}>
              <Zap className="h-4 w-4 mr-2" />
              Démarrer
            </Button>
          )}
        </div>
      </div>

      {/* Métriques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Santé Globale"
          value={`${globalStats.averageHealthScore.toFixed(0)}%`}
          change={2.5}
          trend="up"
          icon={<Shield className="h-6 w-6" />}
          color="success"
          description="Score de san"
        />
        <MetricCard
          title="Machines En Ligne"
          value={`${metrics.online}/${metrics.total}`}
          change={1.2}
          trend="up"
          icon={<CheckCircle className="h-6 w-6" />}
          color="info"
          description={`${((metrics.online / metrics.total) * 100).toFixed(1)}% disponibles`}
        />
        <MetricCard
          title="Latence Moyenne"
          value={`${realtimeData.networkLatency.toFixed(0)}ms`}
          change={-5.3}
          trend="down"
          icon={<Zap className="h-6 w-6" />}
          color={realtimeData.networkLatency < 30 ? "success" : "warning"}
          description="Temps de réponse réseau"
        />
        <MetricCard
          title="Alertes Critiques"
          value={globalStats.criticalAlerts}
          change={0}
          trend="stable"
          icon={<AlertTriangle className="h-6 w-6" />}
          color={globalStats.criticalAlerts === 0 ? "success" : "danger"}
          description="Nécessitent une attention"
        />
      </div>

      {/* Métriques secondaires */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Débit Réseau"
          value={`${realtimeData.throughput.toFixed(1)} Gbps`}
          change={8.7}
          trend="up"
          icon={<Globe className="h-6 w-6" />}
          color="info"
          description="Bande passante utilisée"
        />
        <MetricCard
          title="CPU Moyen"
          value={`${realtimeData.cpuAverage.toFixed(0)}%`}
          change={-2.1}
          trend="down"
          icon={<Server className="h-6 w-6" />}
          color={realtimeData.cpuAverage < 60 ? "success" : "warning"}
          description="Utilisation processeur"
        />
        <MetricCard
          title="Taux d'Erreur"
          value={`${realtimeData.errorRate.toFixed(1)}%`}
          change={-15.6}
          trend="down"
          icon={<Activity className="h-6 w-6" />}
          color={realtimeData.errorRate < 0.5 ? "success" : "warning"}
          description="Erreurs détectées"
        />
        <MetricCard
          title="Machines Surveillées"
          value={metrics.supervised}
          change={4.2}
          trend="up"
          icon={<Wifi className="h-6 w-6" />}
          color="success"
          description={`${((metrics.supervised / metrics.total) * 100).toFixed(0)}% du parc`}
        />
      </div>

      {/* Graphiques et analyses */}
      <Tabs defaultValue="trends" className="space-y-4">
        <TabsList>
          <TabsTrigger value="trends">Tendances</TabsTrigger>
          <TabsTrigger value="distribution">Distribution</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>
        
        <TabsContent value="trends" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Évolution Réseau (24h)
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <Line 
                    data={networkTrendData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: { beginAtZero: true },
                        y1: {
                          type: 'linear',
                          display: true,
                          position: 'right',
                          beginAtZero: true
                        }
                      }
                    }}
                  />
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Répartition par Type</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <Doughnut 
                    data={machineTypeData}
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      plugins: {
                        legend: { position: 'bottom' }
                      }
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="distribution">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Répartition Géographique</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {Object.entries(metrics.byLocation).map(([location, count]) => (
                    <div key={location} className="flex items-center justify-between">
                      <span className="text-sm font-medium">{location}</span>
                      <div className="flex items-center gap-2">
                        <Progress 
                          value={(count / metrics.total) * 100} 
                          className="w-20"
                        />
                        <span className="text-sm text-muted-foreground min-w-[2rem]">
                          {count}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>États de Surveillance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium flex items-center gap-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      Machines surveillées
                    </span>
                    <Badge variant="default">{metrics.supervised}</Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium flex items-center gap-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-500" />
                      Non surveillées
                    </span>
                    <Badge variant="secondary">{metrics.total - metrics.supervised}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="performance">
          <Card>
            <CardHeader>
              <CardTitle>Métriques de Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Disponibilité</span>
                    <span>{((metrics.online / metrics.total) * 100).toFixed(1)}%</span>
                  </div>
                  <Progress value={(metrics.online / metrics.total) * 100} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Performance</span>
                    <span>{metrics.healthScore}%</span>
                  </div>
                  <Progress value={metrics.healthScore} />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Surveillance</span>
                    <span>{((metrics.supervised / metrics.total) * 100).toFixed(1)}%</span>
                  </div>
                  <Progress value={(metrics.supervised / metrics.total) * 100} />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};
