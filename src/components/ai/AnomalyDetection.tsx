
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { AlertTriangle, Brain, TrendingUp, Zap, CheckCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Anomaly {
  id: string;
  deviceId: string;
  deviceName: string;
  metric: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidence: number;
  detectedAt: Date;
  description: string;
  expectedValue: number;
  actualValue: number;
  trend: 'increasing' | 'decreasing' | 'stable';
  status: 'active' | 'acknowledged' | 'resolved';
}

const mockAnomalies: Anomaly[] = [
  {
    id: 'anom_1',
    deviceId: 'srv_001',
    deviceName: 'Serveur Principal',
    metric: 'CPU Usage',
    severity: 'high',
    confidence: 0.94,
    detectedAt: new Date(Date.now() - 1800000),
    description: 'Utilisation CPU anormalement élevée détectée',
    expectedValue: 25,
    actualValue: 89,
    trend: 'increasing',
    status: 'active'
  },
  {
    id: 'anom_2',
    deviceId: 'sw_003',
    deviceName: 'Switch Réseau 3',
    metric: 'Network Latency',
    severity: 'medium',
    confidence: 0.87,
    detectedAt: new Date(Date.now() - 3600000),
    description: 'Latence réseau inhabituelle détectée',
    expectedValue: 15,
    actualValue: 45,
    trend: 'stable',
    status: 'acknowledged'
  },
  {
    id: 'anom_3',
    deviceId: 'srv_002',
    deviceName: 'Serveur Base de Données',
    metric: 'Memory Usage',
    severity: 'critical',
    confidence: 0.98,
    detectedAt: new Date(Date.now() - 900000),
    description: 'Fuite mémoire potentielle détectée',
    expectedValue: 60,
    actualValue: 97,
    trend: 'increasing',
    status: 'active'
  }
];

const AnomalyDetection: React.FC = () => {
  const [anomalies, setAnomalies] = useState<Anomaly[]>(mockAnomalies);
  const [filter, setFilter] = useState<'all' | 'active' | 'critical'>('all');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'critical': return <Zap className="h-4 w-4" />;
      case 'high': return <AlertTriangle className="h-4 w-4" />;
      case 'medium': return <TrendingUp className="h-4 w-4" />;
      default: return <Brain className="h-4 w-4" />;
    }
  };

  const acknowledgeAnomaly = (anomalyId: string) => {
    setAnomalies(prev => prev.map(anomaly => 
      anomaly.id === anomalyId 
        ? { ...anomaly, status: 'acknowledged' }
        : anomaly
    ));
  };

  const resolveAnomaly = (anomalyId: string) => {
    setAnomalies(prev => prev.map(anomaly => 
      anomaly.id === anomalyId 
        ? { ...anomaly, status: 'resolved' }
        : anomaly
    ));
  };

  const filteredAnomalies = anomalies.filter(anomaly => {
    if (filter === 'active') return anomaly.status === 'active';
    if (filter === 'critical') return anomaly.severity === 'critical';
    return true;
  });

  const aiInsights = [
    {
      title: "Prédiction de Charge",
      description: "Le serveur principal montrera une surcharge dans 2h basée sur les tendances actuelles",
      confidence: 0.89,
      action: "Recommandation: Redistribuer la charge ou ajouter des ressources"
    },
    {
      title: "Pattern Anormal",
      description: "Détection d'un pattern de trafic inhabituel sur le réseau",
      confidence: 0.76,
      action: "Investigation: Vérifier les connexions externes"
    }
  ];

  // Données pour le graphique des anomalies dans le temps
  const anomalyTimeData = [
    { time: '00:00', count: 2 },
    { time: '04:00', count: 1 },
    { time: '08:00', count: 4 },
    { time: '12:00', count: 6 },
    { time: '16:00', count: 3 },
    { time: '20:00', count: 5 },
  ];

  return (
    <div className="space-y-6">
      {/* En-tête avec statistiques */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Anomalies Actives</p>
                <p className="text-2xl font-bold text-red-600">
                  {anomalies.filter(a => a.status === 'active').length}
                </p>
              </div>
              <AlertTriangle className="h-8 w-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Confiance Moyenne</p>
                <p className="text-2xl font-bold text-blue-600">
                  {Math.round(anomalies.reduce((acc, a) => acc + a.confidence, 0) / anomalies.length * 100)}%
                </p>
              </div>
              <Brain className="h-8 w-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Critiques</p>
                <p className="text-2xl font-bold text-orange-600">
                  {anomalies.filter(a => a.severity === 'critical').length}
                </p>
              </div>
              <Zap className="h-8 w-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Résolues (24h)</p>
                <p className="text-2xl font-bold text-green-600">
                  {anomalies.filter(a => a.status === 'resolved').length}
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Liste des anomalies */}
        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Anomalies Détectées
              </CardTitle>
              <div className="flex gap-2">
                <Button 
                  variant={filter === 'all' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => setFilter('all')}
                >
                  Toutes
                </Button>
                <Button 
                  variant={filter === 'active' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => setFilter('active')}
                >
                  Actives
                </Button>
                <Button 
                  variant={filter === 'critical' ? 'default' : 'outline'} 
                  size="sm"
                  onClick={() => setFilter('critical')}
                >
                  Critiques
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {filteredAnomalies.map(anomaly => (
              <div key={anomaly.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    {getSeverityIcon(anomaly.severity)}
                    <span className="font-medium">{anomaly.deviceName}</span>
                    <Badge variant={getSeverityColor(anomaly.severity) as any}>
                      {anomaly.severity}
                    </Badge>
                    <Badge variant="outline">
                      {Math.round(anomaly.confidence * 100)}% confiance
                    </Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {anomaly.detectedAt.toLocaleTimeString()}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground">{anomaly.description}</p>
                
                <div className="flex justify-between items-center text-sm">
                  <div>
                    <span className="text-muted-foreground">Attendu: </span>
                    <span>{anomaly.expectedValue}</span>
                    <span className="text-muted-foreground ml-4">Actuel: </span>
                    <span className="font-medium text-red-600">{anomaly.actualValue}</span>
                  </div>
                  <div className="flex gap-2">
                    {anomaly.status === 'active' && (
                      <>
                        <Button size="sm" variant="outline" onClick={() => acknowledgeAnomaly(anomaly.id)}>
                          Acquitter
                        </Button>
                        <Button size="sm" onClick={() => resolveAnomaly(anomaly.id)}>
                          Résoudre
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Graphique des tendances */}
        <Card>
          <CardHeader>
            <CardTitle>Tendance des Anomalies</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={anomalyTimeData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="count" 
                    stroke="#ef4444" 
                    strokeWidth={2}
                    dot={{ fill: '#ef4444' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Insights IA */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-5 w-5" />
            Insights Intelligence Artificielle
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {aiInsights.map((insight, index) => (
              <Alert key={index}>
                <Brain className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <strong>{insight.title}</strong>
                      <Badge variant="outline">
                        {Math.round(insight.confidence * 100)}% confiance
                      </Badge>
                    </div>
                    <p className="text-sm">{insight.description}</p>
                    <p className="text-sm font-medium text-blue-600">{insight.action}</p>
                  </div>
                </AlertDescription>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnomalyDetection;
