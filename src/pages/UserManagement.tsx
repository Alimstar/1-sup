
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import UserList from '@/components/UserList';
import AddUserForm from '@/components/AddUserForm';
import { AdvancedMachineTable } from '@/components/machines/AdvancedMachineTable';
import { RealTimeMonitoringDashboard } from '@/components/monitoring/RealTimeMonitoringDashboard';
import { ErrorBoundary } from '@/components/advanced/ErrorBoundary';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, BarChart3, Activity, Settings, Users, Server } from "lucide-react";
import { useAdvancedMachines } from '@/hooks/useAdvancedMachines';
import { Machine } from '@/db/types';

const UserManagement = () => {
  const { machines, statistics, addMachine, updateMachine, deleteMachine, isLoading } = useAdvancedMachines();
  const [selectedMachine, setSelectedMachine] = useState<Machine | null>(null);

  const handleEditMachine = (machine: Machine) => {
    setSelectedMachine(machine);
    // Ici on pourrait ouvrir un modal d'édition
    console.log('Édition de la machine:', machine);
  };

  const handleDeleteMachine = (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette machine ?')) {
      deleteMachine(id);
    }
  };

  const handleViewMachine = (machine: Machine) => {
    setSelectedMachine(machine);
    // Ici on pourrait ouvrir un modal de détails
    console.log('Visualisation de la machine:', machine);
  };

  return (
    <ErrorBoundary>
      <Layout>
        <div className="space-y-6 animate-fade-in-down">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
                Gestion Avancée du Système
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-1">
                Interface de gestion complète avec surveillance en temps réel
              </p>
            </div>
            <div className="flex gap-3">
              <Link to="/">
                <Button variant="outline" className="flex items-center gap-2 hover-scale">
                  <Home className="h-4 w-4" />
                  Tableau de Bord
                </Button>
              </Link>
              <Link to="/statistiques">
                <Button className="flex items-center gap-2 hover-scale">
                  <BarChart3 className="h-4 w-4" />
                  Statistiques
                </Button>
              </Link>
            </div>
          </div>
          
          <Tabs defaultValue="monitoring" className="glass-card p-5">
            <TabsList className="mb-6 grid w-full grid-cols-4">
              <TabsTrigger value="monitoring" className="flex items-center gap-2">
                <Activity className="h-4 w-4" />
                Surveillance
              </TabsTrigger>
              <TabsTrigger value="machines" className="flex items-center gap-2">
                <Server className="h-4 w-4" />
                Machines
              </TabsTrigger>
              <TabsTrigger value="users" className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Utilisateurs
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center gap-2">
                <Settings className="h-4 w-4" />
                Paramètres
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="monitoring" className="space-y-6">
              <RealTimeMonitoringDashboard />
            </TabsContent>
            
            <TabsContent value="machines" className="space-y-6">
              <AdvancedMachineTable
                machines={machines}
                statistics={statistics}
                onEdit={handleEditMachine}
                onDelete={handleDeleteMachine}
                onView={handleViewMachine}
                isLoading={isLoading}
              />
            </TabsContent>
            
            <TabsContent value="users" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Ajouter un Utilisateur</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AddUserForm />
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Liste des Utilisateurs</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <UserList />
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Paramètres Système</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Surveillance</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">
                              Intervalle de surveillance: 30 secondes
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Timeout: 5 secondes
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Alertes: Activées
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardHeader>
                          <CardTitle className="text-lg">Sécurité</CardTitle>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            <p className="text-sm text-muted-foreground">
                              Authentification: Requise
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Session: 24 heures
                            </p>
                            <p className="text-sm text-muted-foreground">
                              Logs: Activés
                            </p>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </Layout>
    </ErrorBoundary>
  );
};

export default UserManagement;
