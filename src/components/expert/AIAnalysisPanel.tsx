
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Brain, TrendingUp, AlertTriangle, Target, Zap } from 'lucide-react';
import { AnomalyData } from '@/db/types';

const AIAnalysisPanel = () => {
  const [anomalies, setAnomalies] = useState<AnomalyData[]>([]);
  const [predictions, setPredictions] = useState<any[]>([]);
  const [aiMetrics, setAiMetrics] = useState({
    confidence: 96.8,
    accuracy: 94.2,
    learningRate: 0.85,
    modelsActive: 5
  });

  useEffect(() => {
    // Simuler des données d'anomalies
    const mockAnomalies: AnomalyData[] = [
      {
        id: '1',
        deviceId: 'server-1',
        metric: 'CPU Usage',
        value: 95,
        expectedValue: 45,
        deviation: 50,
        severity: 'high',
        timestamp: new Date(),
        aiConfidence: 0.92
      },
      {
        id: '2',
        deviceId: 'switch-2',
        metric: 'Memory Usage',
        value: 87,
        expectedValue: 60,
        deviation: 27,
        severity: 'medium',
        timestamp: new Date(),
        aiConfidence: 0.87
      },
      {
        id: '3',
        deviceId: 'router-1',
        metric: 'Network Latency',
        value: 150,
        expectedValue: 25,
        deviation: 125,
        severity: 'high',
        timestamp: new Date(),
        aiConfidence: 0.95
      }
    ];
    setAnomalies(mockAnomalies);

    // Simuler des prédictions
    const mockPredictions = [
      {
        id: '1',
        type: 'Surcharge CPU',
        probability: 78,
        timeframe: '2 heures',
        impact: 'high',
        recommendation: 'Redistribuer la charge'
      },
      {
        id: '2',
        type: 'Saturation réseau',
        probability: 65,
        timeframe: '6 heures',
        impact: 'medium',
        recommendation: 'Optimiser le trafic'
      },
      {
        id: '3',
        type: 'Panne disque',
        probability: 23,
        timeframe: '48 heures',
        impact: 'critical',
        recommendation: 'Remplacer le disque'
      }
    ];
    setPredictions(mockPredictions);
  }, []);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      case 'critical': return 'bg-purple-100 text-purple-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Métriques IA */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Confiance IA</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aiMetrics.confidence}%</div>
            <Progress value={aiMetrics.confidence} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Précision</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aiMetrics.accuracy}%</div>
            <Progress value={aiMetrics.accuracy} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Apprentissage</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(aiMetrics.learningRate * 100).toFixed(0)}%</div>
            <Progress value={aiMetrics.learningRate * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Modèles Actifs</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{aiMetrics.modelsActive}</div>
            <p className="text-xs text-muted-foreground">En fonctionnement</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Anomalies détectées */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5" />
              Anomalies Détectées
            </CardTitle>
            <CardDescription>
              Comportements anormaux identifiés par l'IA
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {anomalies.map((anomaly) => (
              <div key={anomaly.id} className="border rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{anomaly.metric}</div>
                  <Badge className={getSeverityColor(anomaly.severity)}>
                    {anomaly.severity}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600">
                  Appareil: {anomaly.deviceId}
                </div>
                <div className="flex justify-between text-sm">
                  <span>Valeur: {anomaly.value}</span>
                  <span>Attendu: {anomaly.expectedValue}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">
                    Confiance: {(anomaly.aiConfidence * 100).toFixed(0)}%
                  </span>
                  <Progress value={anomaly.aiConfidence * 100} className="w-20" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Prédictions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Prédictions IA
            </CardTitle>
            <CardDescription>
              Incidents potentiels prédits par l'IA
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {predictions.map((prediction) => (
              <div key={prediction.id} className="border rounded-lg p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="font-medium">{prediction.type}</div>
                  <Badge className={getSeverityColor(prediction.impact)}>
                    {prediction.impact}
                  </Badge>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Probabilité: {prediction.probability}%</span>
                  <span>Dans: {prediction.timeframe}</span>
                </div>
                <Progress value={prediction.probability} className="mt-2" />
                <div className="text-sm text-gray-600 mt-2">
                  <strong>Recommandation:</strong> {prediction.recommendation}
                </div>
                <Button size="sm" variant="outline" className="mt-2">
                  Prendre des mesures
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AIAnalysisPanel;
