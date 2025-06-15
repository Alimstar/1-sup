
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import DashboardGrid from '@/components/advanced/DashboardGrid';
import NetworkTopology from '@/components/advanced/NetworkTopology';
import AnomalyDetection from '@/components/ai/AnomalyDetection';
import SecurityModule from '@/components/security/SecurityModule';
import NetworkStatus from '@/components/NetworkStatus';
import PerformanceChart from '@/components/PerformanceChart';
import DeviceList from '@/components/DeviceList';
import PredictionModule from '@/components/PredictionModule';
import NetworkMetrics from '@/components/NetworkMetrics';
import { MonitoringDashboard } from '@/components/monitoring/MonitoringDashboard';
import { QuickStatsCard } from '@/components/dashboard/QuickStatsCard';
import { ExpertDashboard } from '@/components/expert/ExpertDashboard';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart3, Users, BookOpen, FileText, Activity, Shield, Zap, 
  Brain, Network, Settings, Bell, Eye, Star 
} from "lucide-react";
import LanguageSelector from '@/components/common/LanguageSelector';
import { useLocalizationContext } from '@/contexts/LocalizationContext';
import { HighAvailabilityDashboard } from '@/components/monitoring/HighAvailabilityDashboard';

const EnhancedIndex = () => {
  const { t } = useLocalizationContext();
  const [activeTab, setActiveTab] = useState('overview');

  // Configuration des widgets pour le tableau de bord personnalisable
  const dashboardWidgets = [
    {
      id: 'network-status',
      title: 'État du Réseau',
      component: NetworkStatus,
      defaultSize: { w: 6, h: 4 },
      minSize: { w: 4, h: 3 }
    },
    {
      id: 'network-metrics',
      title: 'Métriques Réseau',
      component: NetworkMetrics,
      defaultSize: { w: 6, h: 4 },
      minSize: { w: 4, h: 3 }
    },
    {
      id: 'performance-chart',
      title: 'Performance',
      component: PerformanceChart,
      defaultSize: { w: 12, h: 6 },
      minSize: { w: 8, h: 4 }
    },
    {
      id: 'device-list',
      title: 'Appareils',
      component: DeviceList,
      defaultSize: { w: 6, h: 5 },
      minSize: { w: 4, h: 4 }
    },
    {
      id: 'prediction-module',
      title: 'Prédictions IA',
      component: PredictionModule,
      defaultSize: { w: 6, h: 5 },
      minSize: { w: 4, h: 4 }
    }
  ];

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        {/* En-tête amélioré */}
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                NetVision Pro
              </h1>
              <Badge variant="secondary" className="bg-blue-100 text-blue-700">
                Mode Expert
              </Badge>
              <Badge variant="outline" className="border-green-500 text-green-700">
                <Activity className="h-3 w-3 mr-1" />
                Système Actif
              </Badge>
              <Badge variant="outline" className="border-purple-500 text-purple-700">
                <Star className="h-3 w-3 mr-1" />
                IA Avancée
              </Badge>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Surveillance intelligente et prédiction avancée avec IA
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <LanguageSelector />
            <Button variant="outline" size="sm" className="flex items-center gap-2">
              <Bell className="h-4 w-4" />
              Notifications
              <Badge variant="destructive" className="ml-1 px-1 py-0 text-xs">3</Badge>
            </Button>
            <Link to="/documentation">
              <Button variant="outline" className="flex items-center gap-2 hover-scale">
                <BookOpen className="h-4 w-4" />
                {t('documentation')}
              </Button>
            </Link>
            <Link to="/statistiques">
              <Button variant="outline" className="flex items-center gap-2 hover-scale">
                <BarChart3 className="h-4 w-4" />
                {t('statistics')}
              </Button>
            </Link>
            <Link to="/gestion">
              <Button className="flex items-center gap-2 hover-scale">
                <Users className="h-4 w-4" />
                {t('management')}
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Statistiques rapides améliorées */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <QuickStatsCard
            title="Santé Réseau"
            value="94%"
            icon={<Activity className="h-6 w-6" />}
            trend="+2.3%"
            description="Performance globale"
            color="success"
          />
          <QuickStatsCard
            title="Incidents Prévenus"
            value="12"
            icon={<Shield className="h-6 w-6" />}
            trend="+4"
            description="Cette semaine"
            color="warning"
          />
          <QuickStatsCard
            title="IA Confidence"
            value="96%"
            icon={<Brain className="h-6 w-6" />}
            trend="+1.2%"
            description="Prédictions IA"
            color="info"
          />
          <QuickStatsCard
            title="Anomalies"
            value="3"
            icon={<Eye className="h-6 w-6" />}
            trend="-2"
            description="Détectées aujourd'hui"
            color="warning"
          />
          <QuickStatsCard
            title="Temps de Réponse"
            value="23ms"
            icon={<Zap className="h-6 w-6" />}
            trend="-5ms"
            description="Latence moyenne"
            color="success"
          />
        </div>

        {/* Navigation par onglets */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-7">
            <TabsTrigger value="overview" className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Vue d'ensemble
            </TabsTrigger>
            <TabsTrigger value="expert" className="flex items-center gap-2">
              <Star className="h-4 w-4" />
              Expert IA
            </TabsTrigger>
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
            <TabsTrigger value="monitoring" className="flex items-center gap-2">
              <Activity className="h-4 w-4" />
              Monitoring
            </TabsTrigger>
            <TabsTrigger value="ha" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Haute Dispo.
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <DashboardGrid widgets={dashboardWidgets} editable={true} />
          </TabsContent>

          <TabsContent value="expert" className="space-y-6">
            <ExpertDashboard />
          </TabsContent>

          <TabsContent value="topology" className="space-y-6">
            <NetworkTopology />
          </TabsContent>

          <TabsContent value="ai-analysis" className="space-y-6">
            <AnomalyDetection />
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <SecurityModule />
          </TabsContent>

          <TabsContent value="monitoring" className="space-y-6">
            <MonitoringDashboard />
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <DeviceList />
              <PredictionModule />
            </div>
          </TabsContent>

          <TabsContent value="ha" className="space-y-6">
            <HighAvailabilityDashboard />
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default EnhancedIndex;
