
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { 
  AlertTriangle, Clock, TrendingUp, Brain, 
  Shield, Database, Zap, CheckCircle 
} from "lucide-react";

const predictiveAlerts = [
  {
    id: 1,
    type: 'resource',
    severity: 'high',
    title: 'Saturation Mémoire Prédite',
    description: 'La mémoire du serveur principal atteindra 95% dans 3h 20min',
    probability: 94,
    timeToEvent: '3h 20min',
    impact: 'Service dégradé sur applications critiques',
    recommendation: 'Redémarrer services non-critiques ou ajouter RAM',
    trend: 'increasing'
  },
  {
    id: 2,
    type: 'network',
    severity: 'medium',
    title: 'Congestion Réseau Anticipée',
    description: 'Pic de trafic prévu à 16h30 (réunion Teams générale)',
    probability: 87,
    timeToEvent: '1h 45min',
    impact: 'Latence élevée sur communications vidéo',
    recommendation: 'Prioriser trafic temps réel via QoS',
    trend: 'stable'
  },
  {
    id: 3,
    type: 'security',
    severity: 'medium',
    title: 'Vulnérabilité Potentielle',
    description: 'Pattern d\'attaque DDoS détecté sur infrastructure similaire',
    probability: 76,
    timeToEvent: '24h',
    impact: 'Indisponibilité services web externe',
    recommendation: 'Activer protection DDoS et alertes',
    trend: 'increasing'
  },
  {
    id: 4,
    type: 'hardware',
    severity: 'low',
    title: 'Usure Disque Prédite',
    description: 'SSD serveur DB montre signes de vieillissement',
    probability: 68,
    timeToEvent: '2 semaines',
    impact: 'Risque de perte de données',
    recommendation: 'Planifier remplacement disque',
    trend: 'slow_increase'
  }
];

const alertTypes = [
  { name: 'Ressources', count: 12, icon: Database, color: 'text-blue-600' },
  { name: 'Réseau', count: 8, icon: TrendingUp, color: 'text-green-600' },
  { name: 'Sécurité', count: 5, icon: Shield, color: 'text-red-600' },
  { name: 'Matériel', count: 3, icon: Zap, color: 'text-orange-600' },
];

export const PredictiveAlerts = () => {
  const [filter, setFilter] = useState('all');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="h-4 w-4 text-red-500" />;
      case 'stable': return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'slow_increase': return <TrendingUp className="h-4 w-4 text-orange-500" />;
      default: return <Clock className="h-4 w-4 text-gray-500" />;
    }
  };

  const handlePreventAction = (alertId: number) => {
    console.log(`Preventing alert ${alertId}`);
  };

  const filteredAlerts = filter === 'all' ? predictiveAlerts : 
    predictiveAlerts.filter(alert => alert.severity === filter);

  return (
    <div className="space-y-6">
      {/* Alert Types Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {alertTypes.map((type, index) => {
          const IconComponent = type.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{type.name}</p>
                    <p className="text-2xl font-bold">{type.count}</p>
                  </div>
                  <IconComponent className={`h-8 w-8 ${type.color}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Predictive Alerts */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5" />
                Alertes Prédictives
              </CardTitle>
              <CardDescription>
                Prévention proactive des incidents basée sur l'analyse IA
              </CardDescription>
            </div>
            <div className="flex gap-2">
              <Button 
                variant={filter === 'all' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setFilter('all')}
              >
                Toutes
              </Button>
              <Button 
                variant={filter === 'high' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setFilter('high')}
              >
                Critiques
              </Button>
              <Button 
                variant={filter === 'medium' ? 'default' : 'outline'} 
                size="sm"
                onClick={() => setFilter('medium')}
              >
                Importantes
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredAlerts.map(alert => (
              <Alert key={alert.id} className="border-l-4 border-l-blue-500">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        {getTrendIcon(alert.trend)}
                        <span className="font-medium">{alert.title}</span>
                        <Badge className={getSeverityColor(alert.severity)}>
                          {alert.severity === 'high' ? 'Critique' : 
                           alert.severity === 'medium' ? 'Important' : 'Info'}
                        </Badge>
                        <Badge variant="outline">
                          {alert.probability}% probable
                        </Badge>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium text-orange-600">
                          Dans {alert.timeToEvent}
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-sm">{alert.description}</p>
                    
                    <div className="bg-gray-50 p-3 rounded">
                      <div className="text-sm">
                        <div className="font-medium mb-1">Impact prévu :</div>
                        <div className="text-muted-foreground">{alert.impact}</div>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 p-3 rounded">
                      <div className="text-sm">
                        <div className="font-medium mb-1 text-blue-800">Recommandation :</div>
                        <div className="text-blue-700">{alert.recommendation}</div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">Confiance :</span>
                        <Progress value={alert.probability} className="w-20 h-2" />
                        <span className="text-xs font-medium">{alert.probability}%</span>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handlePreventAction(alert.id)}
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Prévenir
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => handlePreventAction(alert.id)}
                        >
                          <Shield className="h-4 w-4 mr-1" />
                          Action Immédiate
                        </Button>
                      </div>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Prevention Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Incidents Prévenus
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Cette semaine</span>
                <span className="font-semibold text-green-600">23</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Ce mois</span>
                <span className="font-semibold text-green-600">142</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Temps économisé</span>
                <span className="font-semibold text-blue-600">67h</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Coût évité</span>
                <span className="font-semibold text-purple-600">€25,400</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5" />
              Précision IA
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Prédictions correctes</span>
                <span className="font-semibold">96.2%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Faux positifs</span>
                <span className="font-semibold">2.1%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Alertes manquées</span>
                <span className="font-semibold">1.7%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Temps d'avance moyen</span>
                <span className="font-semibold">4.2h</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
