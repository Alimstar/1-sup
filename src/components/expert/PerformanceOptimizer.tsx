
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Zap, TrendingUp, Settings, CheckCircle, AlertCircle } from 'lucide-react';

const PerformanceOptimizer = () => {
  const [optimizations, setOptimizations] = useState<any[]>([]);
  const [performanceMetrics, setPerformanceMetrics] = useState({
    overallScore: 87,
    networkEfficiency: 92,
    resourceUtilization: 78,
    responseTime: 23
  });

  useEffect(() => {
    // Simuler des recommandations d'optimisation
    const mockOptimizations = [
      {
        id: '1',
        title: 'Optimisation de la bande passante',
        description: 'Réduire la latence réseau en optimisant les routes',
        impact: 'high',
        effort: 'medium',
        savings: '15% amélioration latence',
        status: 'recommended',
        category: 'network'
      },
      {
        id: '2',
        title: 'Load balancing automatique',
        description: 'Distribuer la charge entre les serveurs de manière équilibrée',
        impact: 'high',
        effort: 'low',
        savings: '25% réduction CPU',
        status: 'in_progress',
        category: 'compute'
      },
      {
        id: '3',
        title: 'Cache optimisé',
        description: 'Implémenter un système de cache intelligent',
        impact: 'medium',
        effort: 'high',
        savings: '30% temps de réponse',
        status: 'completed',
        category: 'storage'
      },
      {
        id: '4',
        title: 'Compression de données',
        description: 'Activer la compression pour réduire le trafic réseau',
        impact: 'medium',
        effort: 'low',
        savings: '20% bande passante',
        status: 'recommended',
        category: 'network'
      }
    ];
    setOptimizations(mockOptimizations);
  }, []);

  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'high': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'in_progress': return <Settings className="h-4 w-4 text-blue-600 animate-spin" />;
      case 'recommended': return <AlertCircle className="h-4 w-4 text-orange-600" />;
      default: return <AlertCircle className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed': return 'Terminé';
      case 'in_progress': return 'En cours';
      case 'recommended': return 'Recommandé';
      default: return 'Inconnu';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'network': return 'bg-purple-100 text-purple-800';
      case 'compute': return 'bg-blue-100 text-blue-800';
      case 'storage': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Métriques de performance */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Score Global</CardTitle>
            <Zap className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.overallScore}/100</div>
            <Progress value={performanceMetrics.overallScore} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Efficacité Réseau</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.networkEfficiency}%</div>
            <Progress value={performanceMetrics.networkEfficiency} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Utilisation Ressources</CardTitle>
            <Settings className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.resourceUtilization}%</div>
            <Progress value={performanceMetrics.resourceUtilization} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Temps de Réponse</CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{performanceMetrics.responseTime}ms</div>
            <p className="text-xs text-muted-foreground">Moyenne</p>
          </CardContent>
        </Card>
      </div>

      {/* Recommandations d'optimisation */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5" />
            Optimisations Recommandées
          </CardTitle>
          <CardDescription>
            Améliorations proposées par l'IA pour optimiser les performances
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {optimizations.map((optimization) => (
            <div key={optimization.id} className="border rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getStatusIcon(optimization.status)}
                  <span className="font-medium">{optimization.title}</span>
                </div>
                <div className="flex gap-2">
                  <Badge className={getCategoryColor(optimization.category)}>
                    {optimization.category}
                  </Badge>
                  <Badge className={getImpactColor(optimization.impact)}>
                    Impact {optimization.impact}
                  </Badge>
                </div>
              </div>
              
              <div className="text-sm text-gray-600">
                {optimization.description}
              </div>
              
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Statut:</span>
                  <div className="font-medium">{getStatusText(optimization.status)}</div>
                </div>
                <div>
                  <span className="text-gray-600">Effort:</span>
                  <div className="font-medium capitalize">{optimization.effort}</div>
                </div>
                <div>
                  <span className="text-gray-600">Gain estimé:</span>
                  <div className="font-medium text-green-600">{optimization.savings}</div>
                </div>
              </div>
              
              <div className="flex justify-end gap-2">
                {optimization.status === 'recommended' && (
                  <>
                    <Button size="sm" variant="outline">
                      Analyser
                    </Button>
                    <Button size="sm">
                      Appliquer
                    </Button>
                  </>
                )}
                {optimization.status === 'in_progress' && (
                  <Button size="sm" variant="outline">
                    Voir Détails
                  </Button>
                )}
                {optimization.status === 'completed' && (
                  <Button size="sm" variant="outline">
                    Rapport
                  </Button>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
};

export default PerformanceOptimizer;
