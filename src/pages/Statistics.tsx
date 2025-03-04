
import React, { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import { mockUsers } from '@/utils/mockUsers';
import { mockMachines } from '@/utils/mockMachines';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Users, Server, Activity } from "lucide-react";

const Statistics = () => {
  const [activeUsers, setActiveUsers] = useState(0);
  const [activeMachines, setActiveMachines] = useState(0);
  
  useEffect(() => {
    // Simuler le calcul des utilisateurs et machines actifs
    setActiveUsers(Math.floor(mockUsers.length * 0.8));
    setActiveMachines(Math.floor(mockMachines.length * 0.7));
  }, []);

  // Données pour les statistiques d'utilisateurs par rôle
  const userRoleData = [
    { name: "Administrateurs", value: mockUsers.filter(user => user.role === 'admin').length, color: "#3b82f6" },
    { name: "Superviseurs", value: mockUsers.filter(user => user.role === 'supervisor').length, color: "#f59e0b" },
    { name: "Utilisateurs", value: mockUsers.filter(user => user.role === 'user').length, color: "#10b981" }
  ];

  // Données pour les statistiques de machines par type
  const machineTypeData = mockMachines.reduce((acc, machine) => {
    const existingType = acc.find(item => item.name === machine.type);
    if (existingType) {
      existingType.value += 1;
    } else {
      acc.push({ name: machine.type, value: 1 });
    }
    return acc;
  }, [] as { name: string; value: number }[]);

  // Données pour les statistiques d'activité simulées
  const activityData = [
    { name: "Lun", utilisateurs: 4, machines: 10 },
    { name: "Mar", utilisateurs: 3, machines: 8 },
    { name: "Mer", utilisateurs: 5, machines: 12 },
    { name: "Jeu", utilisateurs: 6, machines: 15 },
    { name: "Ven", utilisateurs: 4, machines: 11 },
    { name: "Sam", utilisateurs: 2, machines: 6 },
    { name: "Dim", utilisateurs: 1, machines: 5 }
  ];

  // Couleurs pour les graphiques
  const COLORS = ['#3b82f6', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899'];

  // Simuler des données de performance
  const performanceData = Array.from({ length: 12 }, (_, i) => ({
    mois: `${i + 1}`,
    perfUtilisateurs: 80 + Math.random() * 20,
    perfMachines: 85 + Math.random() * 15,
  }));

  return (
    <Layout>
      <div className="space-y-6 animate-fade-in-down">
        <h1 className="text-2xl font-semibold">Tableau de Bord des Statistiques</h1>
        
        {/* Cartes de statistiques */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between space-x-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600">
                  <Users className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Utilisateurs Totaux</p>
                  <p className="text-2xl font-bold">{mockUsers.length}</p>
                </div>
              </div>
              <div className="mt-4 text-sm text-right">
                <Badge variant="outline" className="bg-blue-50">
                  {activeUsers} actifs
                </Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between space-x-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-amber-100 text-amber-600">
                  <Server className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Machines Supervisées</p>
                  <p className="text-2xl font-bold">{mockMachines.length}</p>
                </div>
              </div>
              <div className="mt-4 text-sm text-right">
                <Badge variant="outline" className="bg-amber-50">
                  {activeMachines} en ligne
                </Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between space-x-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600">
                  <Activity className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Taux d'Activité</p>
                  <p className="text-2xl font-bold">92%</p>
                </div>
              </div>
              <div className="mt-4 text-sm text-right">
                <Badge variant="outline" className="bg-green-50">
                  +5% cette semaine
                </Badge>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between space-x-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-purple-100 text-purple-600">
                  <DollarSign className="h-6 w-6" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Économies Réalisées</p>
                  <p className="text-2xl font-bold">35%</p>
                </div>
              </div>
              <div className="mt-4 text-sm text-right">
                <Badge variant="outline" className="bg-purple-50">
                  +2% ce mois
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>
        
        {/* Onglets pour les différentes statistiques */}
        <Tabs defaultValue="utilisateurs" className="glass-card p-5">
          <TabsList className="mb-6">
            <TabsTrigger value="utilisateurs">Utilisateurs</TabsTrigger>
            <TabsTrigger value="machines">Machines</TabsTrigger>
            <TabsTrigger value="performance">Performance</TabsTrigger>
          </TabsList>
          
          <TabsContent value="utilisateurs" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Répartition par Rôle</CardTitle>
                  <CardDescription>Distribution des utilisateurs selon leur rôle dans le système</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={userRoleData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {userRoleData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${value} utilisateurs`, 'Nombre']} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Activité des Utilisateurs</CardTitle>
                  <CardDescription>Nombre d'utilisateurs actifs par jour</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={activityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="utilisateurs" fill="#3b82f6" name="Utilisateurs actifs" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="machines" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Répartition par Type</CardTitle>
                  <CardDescription>Distribution des machines selon leur type</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={machineTypeData}
                          cx="50%"
                          cy="50%"
                          labelLine={false}
                          label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                          outerRadius={100}
                          fill="#8884d8"
                          dataKey="value"
                        >
                          {machineTypeData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip formatter={(value) => [`${value} machines`, 'Nombre']} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle>Activité des Machines</CardTitle>
                  <CardDescription>Nombre de machines actives par jour</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={activityData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="machines" fill="#f59e0b" name="Machines actives" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="performance" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Performance Mensuelle</CardTitle>
                <CardDescription>Évolution de la performance des utilisateurs et machines par mois</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[400px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="mois" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip formatter={(value) => [`${value.toFixed(2)}%`, 'Performance']} />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="perfUtilisateurs" 
                        stroke="#3b82f6" 
                        name="Performance Utilisateurs"
                        strokeWidth={2}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="perfMachines" 
                        stroke="#f59e0b" 
                        name="Performance Machines"
                        strokeWidth={2}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default Statistics;
