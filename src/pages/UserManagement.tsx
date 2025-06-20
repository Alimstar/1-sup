
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import UserList from '@/components/UserList';
import AddUserForm from '@/components/AddUserForm';
import { ExpertDashboard } from '@/components/expert/ExpertDashboard';
import { ExpertMachineManager } from '@/components/expert/ExpertMachineManager';
import { RealTimeMonitoringDashboard } from '@/components/monitoring/RealTimeMonitoringDashboard';
import { ErrorBoundary } from '@/components/advanced/ErrorBoundary';
import { AdvancedToastProvider } from '@/components/advanced/AdvancedToastProvider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Home, 
  BarChart3, 
  Activity, 
  Settings, 
  Users, 
  Server,
  Shield,
  Zap,
  TrendingUp
} from "lucide-react";

const UserManagement = () => {
  return (
    <AdvancedToastProvider>
      <ErrorBoundary>
        <Layout>
          <div className="space-y-6 animate-fade-in-down">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                  Centre de Gestion Expert
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  Interface de gestion avancée avec surveillance intelligente et métriques en temps réel
                </p>
              </div>
              <div className="flex gap-3">
                <Link to="/">
                  <Button variant="outline" className="flex items-center gap-2 hover-scale">
                    <Home className="h-4 w-4" />
                    Accueil
                  </Button>
                </Link>
                <Link to="/statistiques">
                  <Button className="flex items-center gap-2 hover-scale bg-gradient-to-r from-blue-600 to-purple-600">
                    <TrendingUp className="h-4 w-4" />
                    Statistiques
                  </Button>
                </Link>
              </div>
            </div>
            
            <Tabs defaultValue="dashboard" className="glass-card p-6 rounded-xl border-2 border-opacity-20">
              <TabsList className="mb-8 grid w-full grid-cols-5 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950 dark:to-purple-950">
                <TabsTrigger value="dashboard" className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800">
                  <BarChart3 className="h-4 w-4" />
                  Dashboard
                </TabsTrigger>
                <TabsTrigger value="monitoring" className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800">
                  <Activity className="h-4 w-4" />
                  Surveillance
                </TabsTrigger>
                <TabsTrigger value="machines" className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800">
                  <Server className="h-4 w-4" />
                  Machines
                </TabsTrigger>
                <TabsTrigger value="users" className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800">
                  <Users className="h-4 w-4" />
                  Utilisateurs
                </TabsTrigger>
                <TabsTrigger value="settings" className="flex items-center gap-2 data-[state=active]:bg-white dark:data-[state=active]:bg-gray-800">
                  <Settings className="h-4 w-4" />
                  Paramètres
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="dashboard" className="space-y-6">
                <ExpertDashboard />
              </TabsContent>
              
              <TabsContent value="monitoring" className="space-y-6">
                <RealTimeMonitoringDashboard />
              </TabsContent>
              
              <TabsContent value="machines" className="space-y-6">
                <ExpertMachineManager />
              </TabsContent>
              
              <TabsContent value="users" className="space-y-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <Card className="border-2 border-blue-200 dark:border-blue-800">
                    <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900">
                      <CardTitle className="flex items-center gap-2">
                        <Users className="h-5 w-5" />
                        Ajouter un Utilisateur
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <AddUserForm />
                    </CardContent>
                  </Card>
                  <Card className="border-2 border-purple-200 dark:border-purple-800">
                    <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5" />
                        Liste des Utilisateurs
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <UserList />
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              
              <TabsContent value="settings" className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-2 border-green-200 dark:border-green-800">
                    <CardHeader className="bg-gradient-to-r from-green-50 to-green-100 dark:from-green-950 dark:to-green-900">
                      <CardTitle className="flex items-center gap-2">
                        <Activity className="h-5 w-5" />
                        Surveillance
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Intervalle de surveillance</span>
                          <span className="text-sm text-muted-foreground">30 secondes</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Timeout</span>
                          <span className="text-sm text-muted-foreground">5 secondes</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Alertes</span>
                          <span className="text-sm text-green-600 font-medium">Activées</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Notifications</span>
                          <span className="text-sm text-green-600 font-medium">Temps réel</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="border-2 border-yellow-200 dark:border-yellow-800">
                    <CardHeader className="bg-gradient-to-r from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900">
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="h-5 w-5" />
                        Sécurité
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Authentification</span>
                          <span className="text-sm text-green-600 font-medium">Requise</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Session</span>
                          <span className="text-sm text-muted-foreground">24 heures</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Logs</span>
                          <span className="text-sm text-green-600 font-medium">Activés</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Chiffrement</span>
                          <span className="text-sm text-green-600 font-medium">SSL/TLS</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="md:col-span-2 border-2 border-purple-200 dark:border-purple-800">
                    <CardHeader className="bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900">
                      <CardTitle className="flex items-center gap-2">
                        <Zap className="h-5 w-5" />
                        Performance & Optimisation
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">99.8%</div>
                          <div className="text-sm text-muted-foreground">Uptime</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-green-600">23ms</div>
                          <div className="text-sm text-muted-foreground">Latence moyenne</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-purple-600">2.1GB</div>
                          <div className="text-sm text-muted-foreground">Débit réseau</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </Layout>
      </ErrorBoundary>
    </AdvancedToastProvider>
  );
};

export default UserManagement;
