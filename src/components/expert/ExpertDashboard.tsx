
import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Brain, Network, Shield, Activity, Zap, AlertTriangle, 
  TrendingUp, Eye, Settings, BarChart3 
} from 'lucide-react';
import NetworkTopologyView from './NetworkTopologyView';
import AIAnalysisPanel from './AIAnalysisPanel';
import SecurityCenter from './SecurityCenter';
import PerformanceOptimizer from './PerformanceOptimizer';

const ExpertDashboard = () => {
  const [activeTab, setActiveTab] = useState('topology');

  const expertMetrics = [
    {
      title: "IA Confidence",
      value: "96.8%",
      change: "+2.1%",
      icon: <Brain className="h-5 w-5" />,
      color: "bg-blue-500"
    },
    {
      title: "Anomalies Détectées",
      value: "3",
      change: "-2",
      icon: <AlertTriangle className="h-5 w-5" />,
      color: "bg-orange-500"
    },
    {
      title: "Menaces Bloquées",
      value: "47",
      change: "+12",
      icon: <Shield className="h-5 w-5" />,
      color: "bg-red-500"
    },
    {
      title: "Optimisations",
      value: "15",
      change: "+5",
      icon: <TrendingUp className="h-5 w-5" />,
      color: "bg-green-500"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Métriques expertes */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {expertMetrics.map((metric, index) => (
          <Card key={index} className="relative overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <div className={`p-2 rounded-full ${metric.color} text-white`}>
                {metric.icon}
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">
                <span className={metric.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}>
                  {metric.change}
                </span>{' '}
                par rapport à hier
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modules experts */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="topology" className="flex items-center gap-2">
            <Network className="h-4 w-4" />
            Topologie
          </TabsTrigger>
          <TabsTrigger value="ai-analysis" className="flex items-center gap-2">
            <Brain className="h-4 w-4" />
            Analyse IA
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Sécurité
          </TabsTrigger>
          <TabsTrigger value="performance" className="flex items-center gap-2">
            <Zap className="h-4 w-4" />
            Performance
          </TabsTrigger>
        </TabsList>

        <TabsContent value="topology" className="space-y-4">
          <NetworkTopologyView />
        </TabsContent>

        <TabsContent value="ai-analysis" className="space-y-4">
          <AIAnalysisPanel />
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <SecurityCenter />
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <PerformanceOptimizer />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ExpertDashboard;
