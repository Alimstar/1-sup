
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import NetworkStatus from '@/components/NetworkStatus';
import PerformanceChart from '@/components/PerformanceChart';
import DeviceList from '@/components/DeviceList';
import PredictionModule from '@/components/PredictionModule';
import NetworkMetrics from '@/components/NetworkMetrics';
import { MonitoringDashboard } from '@/components/monitoring/MonitoringDashboard';
import { QuickStatsCard } from '@/components/dashboard/QuickStatsCard';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BarChart3, Users, BookOpen, FileText, Activity, Shield, Zap, Brain } from "lucide-react";
import LanguageSelector from '@/components/common/LanguageSelector';
import { useLocalizationContext } from '@/contexts/LocalizationContext';

const Index = () => {
  const { t } = useLocalizationContext();
  
  return (
    <Layout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex justify-between items-center">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                {t('dashboard')}
              </h1>
              <Badge variant="outline" className="border-blue-500 text-blue-700">
                <Activity className="h-3 w-3 mr-1" />
                NetVision Pro
              </Badge>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Surveillance et prédiction en temps réel de votre infrastructure réseau
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <LanguageSelector />
            <Link to="/expert">
              <Button variant="outline" className="flex items-center gap-2 hover-scale bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
                <Brain className="h-4 w-4" />
                Mode Expert
                <Badge variant="secondary" className="ml-1 px-1 py-0 text-xs bg-purple-100 text-purple-700">
                  IA
                </Badge>
              </Button>
            </Link>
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
            <Link to="/rapports">
              <Button variant="outline" className="flex items-center gap-2 hover-scale">
                <FileText className="h-4 w-4" />
                {t('reports')}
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
        
        {/* Quick Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
            title="Temps de Réponse"
            value="23ms"
            icon={<Zap className="h-6 w-6" />}
            trend="-5ms"
            description="Latence moyenne"
            color="info"
          />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NetworkStatus />
          <NetworkMetrics />
        </div>
        
        <MonitoringDashboard />
        
        <PerformanceChart />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DeviceList />
          <PredictionModule />
        </div>
      </div>
    </Layout>
  );
};

export default Index;
