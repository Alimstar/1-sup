
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { 
  Server, 
  Network, 
  Shield, 
  Monitor, 
  Plus, 
  Search, 
  Filter, 
  Download,
  Upload,
  Settings,
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Cpu,
  HardDrive,
  Thermometer
} from 'lucide-react';
import { MachineFilters } from '@/components/machines/MachineFilters';

interface ExpertMachine {
  id: string;
  name: string;
  ip: string;
  type: 'server' | 'router' | 'switch' | 'firewall' | 'endpoint';
  status: 'online' | 'warning' | 'offline' | 'maintenance';
  location: string;
  lastSeen: Date;
  metrics: {
    cpu: number;
    memory: number;
    disk: number;
    temperature: number;
    uptime: number;
    responseTime: number;
  };
  alerts: number;
  supervised: boolean;
  version: string;
  manufacturer: string;
}

const ExpertMachineManager: React.FC = () => {
  const [machines, setMachines] = useState<ExpertMachine[]>([
    {
      id: '1',
      name: 'Core Router Principal',
      ip: '192.168.1.1',
      type: 'router',
      status: 'online',
      location: 'Salle Serveur A',
      lastSeen: new Date(),
      metrics: {
        cpu: 45,
        memory: 67,
        disk: 23,
        temperature: 42,
        uptime: 99.8,
        responseTime: 12
      },
      alerts: 0,
      supervised: true,
      version: '15.2.1',
      manufacturer: 'Cisco'
    },
    {
      id: '2',
      name: 'Serveur Application',
      ip: '192.168.1.100',
      type: 'server',
      status: 'warning',
      location: 'Datacenter B',
      lastSeen: new Date(Date.now() - 2 * 60 * 1000),
      metrics: {
        cpu: 89,
        memory: 78,
        disk: 67,
        temperature: 65,
        uptime: 97.2,
        responseTime: 45
      },
      alerts: 3,
      supervised: true,
      version: 'Ubuntu 22.04',
      manufacturer: 'Dell'
    },
    {
      id: '3',
      name: 'Firewall Périmètre',
      ip: '192.168.1.254',
      type: 'firewall',
      status: 'online',
      location: 'DMZ',
      lastSeen: new Date(Date.now() - 30 * 1000),
      metrics: {
        cpu: 34,
        memory: 45,
        disk: 12,
        temperature: 38,
        uptime: 99.9,
        responseTime: 8
      },
      alerts: 1,
      supervised: true,
      version: '9.1.7',
      manufacturer: 'Fortinet'
    },
    {
      id: '4',
      name: 'Switch Distribution',
      ip: '192.168.1.10',
      type: 'switch',
      status: 'online',
      location: 'Salle Réseau',
      lastSeen: new Date(Date.now() - 5 * 60 * 1000),
      metrics: {
        cpu: 23,
        memory: 34,
        disk: 8,
        temperature: 35,
        uptime: 99.5,
        responseTime: 5
      },
      alerts: 0,
      supervised: true,
      version: '12.2.58',
      manufacturer: 'Cisco'
    },
    {
      id: '5',
      name: 'Poste Admin',
      ip: '192.168.1.200',
      type: 'endpoint',
      status: 'offline',
      location: 'Bureau IT',
      lastSeen: new Date(Date.now() - 30 * 60 * 1000),
      metrics: {
        cpu: 0,
        memory: 0,
        disk: 78,
        temperature: 0,
        uptime: 0,
        responseTime: 0
      },
      alerts: 2,
      supervised: false,
      version: 'Windows 11',
      manufacturer: 'HP'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState<string | null>(null);
  const [selectedMachines, setSelectedMachines] = useState<string[]>([]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'online': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning': return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'offline': return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'maintenance': return <Clock className="h-4 w-4 text-blue-500" />;
      default: return <Activity className="h-4 w-4 text-gray-500" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'server': return <Server className="h-5 w-5" />;
      case 'router': return <Network className="h-5 w-5" />;
      case 'switch': return <Network className="h-5 w-5" />;
      case 'firewall': return <Shield className="h-5 w-5" />;
      case 'endpoint': return <Monitor className="h-5 w-5" />;
      default: return <Activity className="h-5 w-5" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-100 text-green-800';
      case 'warning': return 'bg-yellow-100 text-yellow-800';
      case 'offline': return 'bg-red-100 text-red-800';
      case 'maintenance': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getMetricColor = (value: number, metric: string) => {
    if (metric === 'uptime') {
      if (value >= 99) return 'text-green-600';
      if (value >= 95) return 'text-yellow-600';
      return 'text-red-600';
    }
    
    if (value >= 80) return 'text-red-600';
    if (value >= 60) return 'text-yellow-600';
    return 'text-green-600';
  };

  const filteredMachines = machines.filter(machine => {
    const matchesSearch = searchTerm === '' || 
      machine.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      machine.ip.includes(searchTerm) ||
      machine.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === null || filterType === 'all' || machine.type === filterType;
    const matchesStatus = filterStatus === null || filterStatus === 'all' || machine.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const exportData = () => {
    const csvContent = "data:text/csv;charset=utf-8," + 
      "Nom,IP,Type,Statut,Emplacement,CPU,Mémoire,Disque,Température,Disponibilité\n" +
      filteredMachines.map(m => 
        `${m.name},${m.ip},${m.type},${m.status},${m.location},${m.metrics.cpu}%,${m.metrics.memory}%,${m.metrics.disk}%,${m.metrics.temperature}°C,${m.metrics.uptime}%`
      ).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "machines_export.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const bulkAction = (action: string) => {
    console.log(`Action ${action} sur les machines:`, selectedMachines);
    // Implémentation des actions en lot
  };

  const summary = {
    total: machines.length,
    online: machines.filter(m => m.status === 'online').length,
    warning: machines.filter(m => m.status === 'warning').length,
    offline: machines.filter(m => m.status === 'offline').length,
    supervised: machines.filter(m => m.supervised).length,
    alerts: machines.reduce((sum, m) => sum + m.alerts, 0)
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Gestionnaire Expert de Machines</h2>
          <p className="text-muted-foreground">Supervision avancée et gestion intelligente du parc</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={exportData}>
            <Download className="h-4 w-4 mr-1" />
            Exporter
          </Button>
          <Button>
            <Plus className="h-4 w-4 mr-1" />
            Ajouter Machine
          </Button>
        </div>
      </div>

      {/* Résumé */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{summary.total}</div>
            <div className="text-sm text-muted-foreground">Total</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{summary.online}</div>
            <div className="text-sm text-muted-foreground">En ligne</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">{summary.warning}</div>
            <div className="text-sm text-muted-foreground">Alertes</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{summary.offline}</div>
            <div className="text-sm text-muted-foreground">Hors ligne</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600">{summary.supervised}</div>
            <div className="text-sm text-muted-foreground">Supervisées</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{summary.alerts}</div>
            <div className="text-sm text-muted-foreground">Alertes actives</div>
          </CardContent>
        </Card>
      </div>

      {/* Filtres */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex-1 min-w-64">
              <div className="relative">
                <Search className="absolute left-2 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher par nom, IP ou emplacement..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-8"
                />
              </div>
            </div>
            <select 
              className="px-3 py-2 border rounded-md"
              value={filterType || 'all'}
              onChange={(e) => setFilterType(e.target.value === 'all' ? null : e.target.value)}
            >
              <option value="all">Tous les types</option>
              <option value="server">Serveurs</option>
              <option value="router">Routeurs</option>
              <option value="switch">Switches</option>
              <option value="firewall">Firewalls</option>
              <option value="endpoint">Postes</option>
            </select>
            <select 
              className="px-3 py-2 border rounded-md"
              value={filterStatus || 'all'}
              onChange={(e) => setFilterStatus(e.target.value === 'all' ? null : e.target.value)}
            >
              <option value="all">Tous les statuts</option>
              <option value="online">En ligne</option>
              <option value="warning">Alerte</option>
              <option value="offline">Hors ligne</option>
              <option value="maintenance">Maintenance</option>
            </select>
            <div className="text-sm text-muted-foreground">
              {filteredMachines.length} / {machines.length} machines
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Actions en lot */}
      {selectedMachines.length > 0 && (
        <Alert>
          <AlertDescription>
            <div className="flex items-center justify-between">
              <span>{selectedMachines.length} machine{selectedMachines.length > 1 ? 's' : ''} sélectionnée{selectedMachines.length > 1 ? 's' : ''}</span>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={() => bulkAction('restart')}>
                  Redémarrer
                </Button>
                <Button size="sm" variant="outline" onClick={() => bulkAction('maintenance')}>
                  Maintenance
                </Button>
                <Button size="sm" variant="outline" onClick={() => bulkAction('update')}>
                  Mettre à jour
                </Button>
                <Button size="sm" variant="outline" onClick={() => setSelectedMachines([])}>
                  Annuler
                </Button>
              </div>
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Liste des machines */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredMachines.map((machine) => (
          <Card key={machine.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedMachines.includes(machine.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedMachines([...selectedMachines, machine.id]);
                      } else {
                        setSelectedMachines(selectedMachines.filter(id => id !== machine.id));
                      }
                    }}
                  />
                  {getTypeIcon(machine.type)}
                  <div>
                    <CardTitle className="text-base">{machine.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{machine.ip}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {machine.alerts > 0 && (
                    <Badge variant="destructive" className="text-xs">
                      {machine.alerts}
                    </Badge>
                  )}
                  {getStatusIcon(machine.status)}
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Badge className={getStatusColor(machine.status)}>
                  {machine.status}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  {machine.location}
                </span>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <Cpu className="h-4 w-4" />
                  <span>CPU</span>
                  <span className={getMetricColor(machine.metrics.cpu, 'cpu')}>
                    {machine.metrics.cpu}%
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <HardDrive className="h-4 w-4" />
                  <span>RAM</span>
                  <span className={getMetricColor(machine.metrics.memory, 'memory')}>
                    {machine.metrics.memory}%
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Thermometer className="h-4 w-4" />
                  <span>Temp</span>
                  <span className={getMetricColor(machine.metrics.temperature, 'temp')}>
                    {machine.metrics.temperature}°C
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4" />
                  <span>Uptime</span>
                  <span className={getMetricColor(machine.metrics.uptime, 'uptime')}>
                    {machine.metrics.uptime}%
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span>CPU</span>
                  <span>{machine.metrics.cpu}%</span>
                </div>
                <Progress value={machine.metrics.cpu} className="h-2" />
              </div>

              <div className="flex justify-between items-center pt-2">
                <div className="text-xs text-muted-foreground">
                  <div>{machine.manufacturer}</div>
                  <div>v{machine.version}</div>
                </div>
                <div className="flex gap-1">
                  <Button size="sm" variant="outline">
                    <Settings className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="outline">
                    <Activity className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredMachines.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Server className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">Aucune machine ne correspond aux critères de recherche</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default ExpertMachineManager;
