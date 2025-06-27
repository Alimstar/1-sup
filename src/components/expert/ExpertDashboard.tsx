
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Activity, 
  TrendingUp, 
  Shield, 
  Zap, 
  AlertTriangle, 
  CheckCircle,
  Server,
  Network,
  Cpu,
  HardDrive
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts';

interface ExpertMetrics {
  networkHealth: number;
  responseTime: number;
  throughput: number;
  errorRate: number;
  uptime: number;
  threats: number;
}

interface NetworkDevice {
  id: string;
  name: string;
  type: 'server' | 'router' | 'switch' | 'firewall';
  status: 'online' | 'warning' | 'offline';
  cpu: number;
  memory: number;
  temperature: number;
  lastSeen: Date;
}

const ExpertDashboard: React.FC = () => {
  const [metrics, setMetrics] = useState<ExpertMetrics>({
    networkHealth: 94,
    responseTime: 23,
    throughput: 1250,
    errorRate: 0.2,
    uptime: 99.8,
    threats: 3
  });

  const [devices, setDevices] = useState<NetworkDevice[]>([
    {
      id: '1',
      name: 'Core Router',
      type: 'router',
      status: 'online',
      cpu: 45,
      memory: 67,
      temperature: 42,
      lastSeen: new Date()
    },
    {
      id: '2',
      name: 'Main Server',
      type: 'server',
      status: 'warning',
      cpu: 89,
      memory: 78,
      temperature: 65,
      lastSeen: new Date()
    },
    {
      id: '3',
      name: 'Firewall',
      type: 'firewall',
      status: 'online',
      cpu: 34,
      memory: 45,
      temperature: 38,
      lastSeen: new Date()
    }
  ]);

  const performanceData = [
    { time: '00:00', cpu: 45, memory: 67, network: 34 },
    { time: '04:00', cpu: 52, memory: 71, network: 28 },
    { time: '08:00', cpu: 78, memory: 82, network: 45 },
    { time: '12:00', cpu: 89, memory: 78, network: 67 },
    { time: '16:00', cpu: 67, memory: 69, network: 56 },
    { time: '20:00', cpu: 45, memory: 62, network: 34 }
  ];

  const threatData = [
    { name: 'Intrusion Attempts', value: 12, color: '#ef4444' },
    { name: 'Malware Detected', value: 3, color: '#f97316' },
    { name: 'DDoS Attempts', value: 7, color: '#eab308' },
    { name: 'Suspicious Traffic', value: 18, color: '#06b6d4' }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'offline': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default: return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'server': return <Server className="h-5 w-5" />;
      case 'router': return <Network className="h-5 w-5" />;
      case 'switch': return <Network className="h-5 w-5" />;
      case 'firewall': return <Shield className="h-5 w-5" />;
      default: return <Activity className="h-5 w-5" />;
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        ...prev,
        networkHealth: Math.max(85, Math.min(100, prev.networkHealth + (Math.random() - 0.5) * 2)),
        responseTime: Math.max(15, Math.min(50, prev.responseTime + (Math.random() - 0.5) * 3)),
        throughput: Math.max(800, Math.min(2000, prev.throughput + (Math.random() - 0.5) * 50))
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 p-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Expert Dashboard</h1>
          <p className="text-muted-foreground">Surveillance avancée et analyse prédictive</p>
        </div>
        <Badge variant="outline" className="text-sm">
          Mode Expert Activé
        </Badge>
      </div>

      {/* Métriques principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Activity className="h-4 w-4 text-green-500" />
              Santé Réseau
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{metrics.networkHealth}%</div>
            <Progress value={metrics.networkHealth} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Zap className="h-4 w-4 text-blue-500" />
              Latence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{metrics.responseTime}ms</div>
            <p className="text-xs text-muted-foreground mt-1">Temps de réponse moyen</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-purple-500" />
              Débit
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">{metrics.throughput}</div>
            <p className="text-xs text-muted-foreground mt-1">Mbps</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-orange-500" />
              Taux d'erreur
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{metrics.errorRate}%</div>
            <p className="text-xs text-muted-foreground mt-1">Erreurs réseau</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <CheckCircle className="h-4 w-4 text-emerald-500" />
              Disponibilité
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">{metrics.uptime}%</div>
            <p className="text-xs text-muted-foreground mt-1">SLA mensuel</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Shield className="h-4 w-4 text-red-500" />
              Menaces
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{metrics.threats}</div>
            <p className="text-xs text-muted-foreground mt-1">Détectées aujourd'hui</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="monitoring" className="space-y-4">
        <TabsList>
          <TabsTrigger value="monitoring">Monitoring</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="security">Sécurité</TabsTrigger>
          <TabsTrigger value="predictive">Prédictif</TabsTrigger>
        </TabsList>

        <TabsContent value="monitoring" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Équipements Réseau</CardTitle>
                <CardDescription>État en temps réel des dispositifs</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {devices.map((device) => (
                    <div key={device.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        {getDeviceIcon(device.type)}
                        <div>
                          <div className="font-medium">{device.name}</div>
                          <div className="text-sm text-muted-foreground capitalize">{device.type}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right text-sm">
                          <div>CPU: {device.cpu}%</div>
                          <div>MEM: {device.memory}%</div>
                        </div>
                        {getStatusIcon(device.status)}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Performance Temps Réel</CardTitle>
                <CardDescription>Métriques système en direct</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="cpu" stroke="#ef4444" strokeWidth={2} />
                    <Line type="monotone" dataKey="memory" stroke="#3b82f6" strokeWidth={2} />
                    <Line type="monotone" dataKey="network" stroke="#10b981" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Analyse des Performances</CardTitle>
              <CardDescription>Historique et tendances sur 24h</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="cpu" fill="#ef4444" />
                  <Bar dataKey="memory" fill="#3b82f6" />
                  <Bar dataKey="network" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Menaces Détectées</CardTitle>
                <CardDescription>Répartition des incidents de sécurité</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={threatData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {threatData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Alertes Sécurité</CardTitle>
                <CardDescription>Incidents récents nécessitant attention</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Tentative d'intrusion détectée</strong><br />
                    IP: 192.168.1.100 - Bloquée automatiquement
                  </AlertDescription>
                </Alert>
                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Trafic suspect identifié</strong><br />
                    Port 445 - Activité anormale sur le serveur principal
                  </AlertDescription>
                </Alert>
                <Alert>
                  <Shield className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Mise à jour sécurité disponible</strong><br />
                    Firewall - Correctif critique recommandé
                  </AlertDescription>
                </Alert>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="predictive" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Analyse Prédictive</CardTitle>
              <CardDescription>Prévisions basées sur l'IA et l'apprentissage automatique</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Cpu className="h-5 w-5 text-orange-500" />
                    <span className="font-medium">Charge CPU</span>
                  </div>
                  <div className="text-2xl font-bold text-orange-600">+15%</div>
                  <p className="text-sm text-muted-foreground">Prévue dans 2h</p>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <HardDrive className="h-5 w-5 text-blue-500" />
                    <span className="font-medium">Stockage</span>
                  </div>
                  <div className="text-2xl font-bold text-blue-600">78%</div>
                  <p className="text-sm text-muted-foreground">Saturation prévue J+7</p>
                </div>
                
                <div className="p-4 border rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Network className="h-5 w-5 text-green-500" />
                    <span className="font-medium">Bande Passante</span>
                  </div>
                  <div className="text-2xl font-bold text-green-600">-5%</div>
                  <p className="text-sm text-muted-foreground">Amélioration attendue</p>
                </div>
              </div>

              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Recommandation AI:</strong> Le serveur principal montre des signes de surcharge. 
                  Nous recommandons une maintenance préventive dans les 48h pour éviter une panne potentielle.
                </AlertDescription>
              </Alert>

              <div className="flex gap-2">
                <Button variant="outline">Planifier Maintenance</Button>
                <Button variant="outline">Générer Rapport</Button>
                <Button>Appliquer Recommandations</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ExpertDashboard;
