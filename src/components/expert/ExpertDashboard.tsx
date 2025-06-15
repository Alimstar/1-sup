
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Brain, Shield, Activity, AlertTriangle, TrendingUp, 
  Network, Database, Zap, Settings, Users, Eye 
} from "lucide-react";
import { AdvancedAnalytics } from './AdvancedAnalytics';
import { SecurityCenter } from './SecurityCenter';
import { PerformanceOptimizer } from './PerformanceOptimizer';
import { PredictiveAlerts } from './PredictiveAlerts';

export const ExpertDashboard = () => {
  const [activeTab, setActiveTab] = useState('analytics');

  const expertModules = [
    {
      id: 'analytics',
      title: 'Analytique Avancée',
      description: 'Intelligence artificielle et analyse prédictive',
      icon: Brain,
      status: 'active',
      alerts: 3
    },
    {
      id: 'security',
      title: 'Centre de Sécurité',
      description: 'Détection de menaces et protection avancée',
      icon: Shield,
      status: 'active',
      alerts: 1
    },
    {
      id: 'performance',
      title: 'Optimisation Performance',
      description: 'Optimisation automatique des ressources',
      icon: TrendingUp,
      status: 'active',
      alerts: 0
    },
    {
      id: 'predictive',
      title: 'Alertes Prédictives',
      description: 'Prévention proactive des incidents',
      icon: AlertTriangle,
      status: 'active',
      alerts: 2
    }
  ];

  return (
    <div className="space-y-6">
      {/* Expert Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {expertModules.map(module => {
          const IconComponent = module.icon;
          return (
            <Card key={module.id} className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <IconComponent className="h-8 w-8 text-blue-600" />
                  <Badge variant={module.status === 'active' ? 'default' : 'secondary'}>
                    {module.status === 'active' ? 'Actif' : 'Inactif'}
                  </Badge>
                </div>
                <h3 className="font-semibold text-sm">{module.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{module.description}</p>
                {module.alerts > 0 && (
                  <div className="flex items-center gap-1 mt-2">
                    <AlertTriangle className="h-3 w-3 text-orange-500" />
                    <span className="text-xs text-orange-600">{module.alerts} alertes</span>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Expert Modules Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <Brain className="h-4 w-4" />
            Analytique IA
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Sécurité
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Performance
          </TabsTrigger>
          <TabsTrigger value="predictive" className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4" />
            Prédictif
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="space-y-4">
          <AdvancedAnalytics />
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <SecurityCenter />
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <PerformanceOptimizer />
        </TabsContent>

        <TabsContent value="predictive" className="space-y-4">
          <PredictiveAlerts />
        </TabsContent>
      </Tabs>
    </div>
  );
};
