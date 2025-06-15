
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { 
  TrendingUp, Zap, Database, Cpu, MemoryStick, 
  HardDrive, Wifi, Settings, Play, Pause 
} from "lucide-react";

const optimizations = [
  {
    id: 1,
    name: 'Cache Intelligent',
    description: 'Optimisation automatique du cache applicatif',
    impact: 'high',
    saving: '15% CPU',
    status: 'enabled',
    auto: true
  },
  {
    id: 2,
    name: 'Compression Réseau',
    description: 'Compression dynamique du trafic réseau',
    impact: 'medium',
    saving: '23% Bande passante',
    status: 'enabled',
    auto: true
  },
  {
    id: 3,
    name: 'Défragmentation Mémoire',
    description: 'Réorganisation automatique de la mémoire',
    impact: 'medium',
    saving: '8% RAM',
    status: 'disabled',
    auto: false
  },
  {
    id: 4,
    name: 'Équilibrage de Charge',
    description: 'Distribution intelligente des requêtes',
    impact: 'high',
    saving: '30% Latence',
    status: 'enabled',
    auto: true
  }
];

const systemMetrics = [
  { name: 'CPU Global', value: 68, target: 75, unit: '%', icon: Cpu },
  { name: 'Mémoire Utilisée', value: 84, target: 85, unit: '%', icon: MemoryStick },
  { name: 'Espace Disque', value: 45, target: 80, unit: '%', icon: HardDrive },
  { name: 'Trafic Réseau', value: 234, target: 500, unit: 'Mbps', icon: Wifi },
];

export const PerformanceOptimizer = () => {
  const [autoOptimize, setAutoOptimize] = useState(true);
  const [optimizing, setOptimizing] = useState(false);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressColor = (value: number, target: number) => {
    const percentage = (value / target) * 100;
    if (percentage > 90) return 'bg-red-500';
    if (percentage > 75) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const handleOptimize = () => {
    setOptimizing(true);
    setTimeout(() => {
      setOptimizing(false);
    }, 3000);
  };

  const toggleOptimization = (id: number) => {
    console.log(`Toggle optimization ${id}`);
  };

  return (
    <div className="space-y-6">
      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {systemMetrics.map((metric, index) => {
          const IconComponent = metric.icon;
          const percentage = metric.name.includes('%') ? metric.value : (metric.value / metric.target) * 100;
          
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <IconComponent className="h-6 w-6 text-blue-600" />
                  <Badge variant="outline">
                    {metric.value}{metric.unit}
                  </Badge>
                </div>
                <p className="text-sm font-medium mb-2">{metric.name}</p>
                <Progress 
                  value={percentage} 
                  className="h-2"
                  style={{ 
                    '--progress-indicator-color': getProgressColor(metric.value, metric.target) 
                  } as React.CSSProperties}
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Cible: {metric.target}{metric.unit}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Optimization Control */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Optimiseur de Performance
              </CardTitle>
              <CardDescription>
                Optimisation automatique et intelligente des ressources système
              </CardDescription>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center space-x-2">
                <Switch 
                  id="auto-optimize" 
                  checked={autoOptimize}
                  onCheckedChange={setAutoOptimize}
                />
                <label htmlFor="auto-optimize" className="text-sm">
                  Optimisation Auto
                </label>
              </div>
              <Button 
                onClick={handleOptimize}
                disabled={optimizing}
                className="flex items-center gap-2"
              >
                {optimizing ? (
                  <>
                    <Pause className="h-4 w-4" />
                    Optimisation...
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    Optimiser Maintenant
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {optimizations.map(optimization => (
              <div key={optimization.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-4">
                  <Switch 
                    checked={optimization.status === 'enabled'}
                    onCheckedChange={() => toggleOptimization(optimization.id)}
                  />
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium">{optimization.name}</span>
                      <Badge className={getImpactColor(optimization.impact)}>
                        Impact {optimization.impact === 'high' ? 'Élevé' : 
                               optimization.impact === 'medium' ? 'Moyen' : 'Faible'}
                      </Badge>
                      {optimization.auto && (
                        <Badge variant="outline">Auto</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{optimization.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-green-600">{optimization.saving}</div>
                  <div className="text-xs text-muted-foreground">Économie</div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Optimization Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5" />
              Gains de Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Réduction CPU</span>
                <span className="font-semibold text-green-600">-23%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Économie Mémoire</span>
                <span className="font-semibold text-green-600">-15%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Amélioration Latence</span>
                <span className="font-semibold text-green-600">-30%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Débit Réseau</span>
                <span className="font-semibold text-green-600">+18%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Prochaines Optimisations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="text-sm">
                <div className="font-medium">Nettoyage Cache (dans 2h)</div>
                <div className="text-muted-foreground">Suppression des entrées obsolètes</div>
              </div>
              <div className="text-sm">
                <div className="font-medium">Réindexation DB (ce soir 22h)</div>
                <div className="text-muted-foreground">Optimisation des index database</div>
              </div>
              <div className="text-sm">
                <div className="font-medium">Mise à jour Routes (demain)</div>
                <div className="text-muted-foreground">Recalcul des chemins optimaux</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
