
import React from 'react';
import Layout from '@/components/Layout';
import ExpertDashboard from '@/components/expert/ExpertDashboard';
import ExpertNotificationCenter from '@/components/expert/ExpertNotificationCenter';
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from 'react-router-dom';
import { Home, Settings, Shield, TrendingUp } from 'lucide-react';
import ExpertMachineManager from '@/components/expert/ExpertMachineManager';

const ExpertMode = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gradient bg-gradient-to-r from-blue-600 to-purple-600">
                Mode Expert
              </h1>
              <p className="text-muted-foreground">
                Interface avancée pour la gestion et supervision réseau
              </p>
            </div>
            <Badge variant="outline" className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
              🚀 Expert Mode Actif
            </Badge>
          </div>
          
          <div className="flex items-center gap-3">
            <ExpertNotificationCenter />
            <Link to="/">
              <Button variant="outline" className="flex items-center gap-2">
                <Home className="h-4 w-4" />
                Dashboard Standard
              </Button>
            </Link>
            <Link to="/gestion">
              <Button variant="outline" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Gestion Système
              </Button>
            </Link>
          </div>
        </div>

        <Tabs defaultValue="dashboard" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-fit">
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Dashboard Expert
            </TabsTrigger>
            <TabsTrigger value="machines" className="flex items-center gap-2">
              <Settings className="h-4 w-4" />
              Machines Avancées
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2">
              <Shield className="h-4 w-4" />
              Sécurité Pro
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Analytics IA
            </TabsTrigger>
          </TabsList>

          <TabsContent value="dashboard" className="space-y-0">
            <ExpertDashboard />
          </TabsContent>

          <TabsContent value="machines" className="space-y-0">
            <ExpertMachineManager />
          </TabsContent>

          <TabsContent value="security" className="space-y-6">
            <div className="text-center py-12">
              <Shield className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">Module Sécurité Expert</h3>
              <p className="text-muted-foreground">
                Analyse avancée des menaces, détection d'intrusions et audit de sécurité
              </p>
              <Button className="mt-4">
                Lancer Scan Sécurité
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="text-center py-12">
              <TrendingUp className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
              <h3 className="text-xl font-semibold mb-2">Analytics IA</h3>
              <p className="text-muted-foreground">
                Analyse prédictive, machine learning et intelligence artificielle pour l'optimisation réseau
              </p>
              <Button className="mt-4">
                Générer Rapport IA
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default ExpertMode;
