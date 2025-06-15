
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Brain, TrendingUp, BarChart3, Activity, Zap, 
  AlertCircle, CheckCircle, Clock 
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const mockAnalyticsData = [
  { time: '00:00', cpu: 45, memory: 62, network: 38, predictions: 85 },
  { time: '04:00', cpu: 52, memory: 58, network: 42, predictions: 78 },
  { time: '08:00', cpu: 68, memory: 71, network: 55, predictions: 92 },
  { time: '12:00', cpu: 75, memory: 79, network: 68, predictions: 88 },
  { time: '16:00', cpu: 82, memory: 84, network: 72, predictions: 94 },
  { time: '20:00', cpu: 71, memory: 69, network: 48, predictions: 87 },
];

const aiInsights = [
  {
    id: 1,
    type: 'prediction',
    severity: 'high',
    title: 'Surcharge Prédite',
    description: 'Le serveur principal atteindra 95% CPU dans 2h30 selon les tendances actuelles',
    confidence: 94,
    action: 'Redistribuer la charge ou augmenter les ressources',
    timestamp: '14:25'
  },
  {
    id: 2,
    type: 'optimization',
    severity: 'medium',
    title: 'Optimisation Réseau',
    description: 'Pattern de trafic inefficace détecté sur VLAN-Production',
    confidence: 87,
    action: 'Reconfigurer les routes pour améliorer les performances',
    timestamp: '13:45'
  },
  {
    id: 3,
    type: 'anomaly',
    severity: 'low',
    title: 'Comportement Inhabituel',
    description: 'Augmentation atypique des connexions sur port 8080',
    confidence: 76,
    action: 'Surveiller et analyser les logs d\'accès',
    timestamp: '12:15'
  }
];

export const AdvancedAnalytics = () => {
  const [analysisType, setAnalysisType] = useState('realtime');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'high': return <AlertCircle className="h-4 w-4" />;
      case 'medium': return <Clock className="h-4 w-4" />;
      case 'low': return <CheckCircle className="h-4 w-4" />;
      default: return <Activity className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Analytics Control Panel */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Intelligence Artificielle Avancée
              </CardTitle>
              <CardDescription>
                Analyse prédictive et optimisation automatique en temps réel
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button 
                variant={analysisType === 'realtime' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setAnalysisType('realtime')}
              >
                Temps Réel
              </Button>
              <Button 
                variant={analysisType === 'predictive' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setAnalysisType('predictive')}
              >
                Prédictif
              </Button>
              <Button 
                variant={analysisType === 'historical' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setAnalysisType('historical')}
              >
                Historique
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">96%</div>
              <div className="text-sm text-muted-foreground">Précision IA</div>
              <Progress value={96} className="mt-2" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">142</div>
              <div className="text-sm text-muted-foreground">Incidents Prévenus</div>
              <Progress value={85} className="mt-2" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">23ms</div>
              <div className="text-sm text-muted-foreground">Temps d'Analyse</div>
              <Progress value={92} className="mt-2" />
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">847</div>
              <div className="text-sm text-muted-foreground">Optimisations</div>
              <Progress value={78} className="mt-2" />
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={mockAnalyticsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="predictions" 
                  stroke="#3b82f6" 
                  fill="#3b82f680" 
                  name="Confiance IA (%)"
                />
                <Area 
                  type="monotone" 
                  dataKey="cpu" 
                  stroke="#ef4444" 
                  fill="#ef444480" 
                  name="CPU (%)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Insights Intelligence Artificielle
          </CardTitle>
          <CardDescription>
            Recommandations et prédictions générées par l'IA
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {aiInsights.map(insight => (
              <div key={insight.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    {getSeverityIcon(insight.severity)}
                    <span className="font-medium">{insight.title}</span>
                    <Badge className={getSeverityColor(insight.severity)}>
                      {insight.severity === 'high' ? 'Critique' : 
                       insight.severity === 'medium' ? 'Important' : 'Info'}
                    </Badge>
                    <Badge variant="outline">
                      {insight.confidence}% confiance
                    </Badge>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {insight.timestamp}
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground">{insight.description}</p>
                
                <div className="flex justify-between items-center">
                  <p className="text-sm font-medium text-blue-600">{insight.action}</p>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      Ignorer
                    </Button>
                    <Button size="sm">
                      Appliquer
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
