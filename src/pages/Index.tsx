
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3, Users, BookOpen, FileText, Activity, Shield, Zap, TrendingUp, Settings } from "lucide-react";
import LanguageSelector from '@/components/common/LanguageSelector';
import { useLocalizationContext } from '@/contexts/LocalizationContext';

const Index = () => {
  const { t } = useLocalizationContext();
  
  return (
    <Layout>
      <div className="space-y-8 animate-fade-in">
        {/* En-tête avec navigation */}
        <div className="flex justify-between items-start">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {t('dashboard')}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Surveillance et prédiction en temps réel de votre infrastructure réseau
            </p>
          </div>
          <div className="flex gap-3 items-center">
            <LanguageSelector />
            <Link to="/expert">
              <Button variant="outline" className="flex items-center gap-2 hover-scale bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
                <TrendingUp className="h-4 w-4" />
                Mode Expert
              </Button>
            </Link>
            <Link to="/documentation">
              <Button variant="outline" className="flex items-center gap-2 hover-scale">
                <BookOpen className="h-4 w-4" />
                {t('documentation')}
              </Button>
            </Link>
            <Link to="/gestion">
              <Button className="flex items-center gap-2 hover-scale bg-gradient-to-r from-blue-600 to-purple-600">
                <Settings className="h-4 w-4" />
                {t('management')}
              </Button>
            </Link>
          </div>
        </div>
        
        {/* Statistiques rapides - Design amélioré */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <QuickStatsCard
            title="Santé Réseau"
            value="94%"
            icon={<Activity className="h-7 w-7" />}
            trend="+2.3%"
            description="Performance globale du système"
            color="success"
          />
          <QuickStatsCard
            title="Incidents Prévenus"
            value="12"
            icon={<Shield className="h-7 w-7" />}
            trend="+4"
            description="Alertes prédictives cette semaine"
            color="warning"
          />
          <QuickStatsCard
            title="Temps de Réponse"
            value="23ms"
            icon={<Zap className="h-7 w-7" />}
            trend="-5ms"
            description="Latence moyenne du réseau"
            color="info"
          />
        </div>
        
        {/* Section principale - Vue d'ensemble */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Statut réseau étendu */}
          <div className="xl:col-span-2">
            <NetworkStatus />
          </div>
          
          {/* Métriques condensées */}
          <div>
            <NetworkMetrics />
          </div>
        </div>
        
        {/* Surveillance en temps réel */}
        <Card className="shadow-lg border-0 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
          <CardHeader className="pb-4">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl font-semibold flex items-center gap-2">
                  <Activity className="h-5 w-5 text-blue-600" />
                  Surveillance Temps Réel
                </CardTitle>
                <CardDescription className="mt-1">
                  Monitoring intelligent de votre infrastructure
                </CardDescription>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-green-600">Actif</span>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <MonitoringDashboard />
          </CardContent>
        </Card>
        
        {/* Graphique de performance */}
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-purple-600" />
              Analyse des Performances
            </CardTitle>
            <CardDescription>
              Tendances et métriques historiques
            </CardDescription>
          </CardHeader>
          <CardContent>
            <PerformanceChart />
          </CardContent>
        </Card>
        
        {/* Section inférieure - Gestion et prédiction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Liste des appareils */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-blue-600" />
                Appareils Connectés
              </CardTitle>
              <CardDescription>
                État et statut des équipements réseau
              </CardDescription>
            </CardHeader>
            <CardContent>
              <DeviceList />
            </CardContent>
          </Card>
          
          {/* Module de prédiction IA */}
          <Card className="shadow-lg border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                Intelligence Prédictive
              </CardTitle>
              <CardDescription>
                Analyse IA et prévisions réseau
              </CardDescription>
            </CardHeader>
            <CardContent>
              <PredictionModule />
            </CardContent>
          </Card>
        </div>

        {/* Raccourcis rapides */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Link to="/statistiques">
            <Card className="hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-blue-200">
              <CardContent className="p-4 text-center">
                <BarChart3 className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                <p className="font-medium">{t('statistics')}</p>
                <p className="text-sm text-muted-foreground">Analyses détaillées</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link to="/rapports">
            <Card className="hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-green-200">
              <CardContent className="p-4 text-center">
                <FileText className="h-8 w-8 mx-auto mb-2 text-green-600" />
                <p className="font-medium">{t('reports')}</p>
                <p className="text-sm text-muted-foreground">Rapports générés</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link to="/documentation">
            <Card className="hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-orange-200">
              <CardContent className="p-4 text-center">
                <BookOpen className="h-8 w-8 mx-auto mb-2 text-orange-600" />
                <p className="font-medium">{t('documentation')}</p>
                <p className="text-sm text-muted-foreground">Guide utilisateur</p>
              </CardContent>
            </Card>
          </Link>
          
          <Link to="/gestion">
            <Card className="hover:shadow-lg transition-all duration-200 hover:scale-105 cursor-pointer border-2 border-transparent hover:border-purple-200">
              <CardContent className="p-4 text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-purple-600" />
                <p className="font-medium">{t('management')}</p>
                <p className="text-sm text-muted-foreground">Administration</p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default Index;
