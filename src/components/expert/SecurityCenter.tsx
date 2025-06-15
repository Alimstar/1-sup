
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Shield, AlertTriangle, Lock, Eye, UserX, 
  Activity, Wifi, Database, Server 
} from "lucide-react";

const securityThreats = [
  {
    id: 1,
    type: 'intrusion',
    severity: 'critical',
    title: 'Tentative d\'Intrusion Détectée',
    description: 'Multiple failed login attempts from IP 192.168.1.100',
    source: '192.168.1.100',
    target: 'Serveur Principal',
    timestamp: '15:23:45',
    status: 'active'
  },
  {
    id: 2,
    type: 'malware',
    severity: 'high',
    title: 'Trafic Suspect Détecté',
    description: 'Unusual outbound traffic pattern detected',
    source: 'Workstation-07',
    target: 'External',
    timestamp: '14:56:12',
    status: 'investigating'
  },
  {
    id: 3,
    type: 'vulnerability',
    severity: 'medium',
    title: 'Vulnérabilité CVE-2024-1234',
    description: 'Security patch required for Apache service',
    source: 'Web Server',
    target: 'Service HTTP',
    timestamp: '12:30:22',
    status: 'pending'
  }
];

const securityMetrics = [
  { name: 'Firewall Status', value: 'Active', status: 'good', icon: Shield },
  { name: 'IDS/IPS', value: 'Monitoring', status: 'good', icon: Eye },
  { name: 'SSL Certificates', value: '3 expirent', status: 'warning', icon: Lock },
  { name: 'Failed Logins', value: '23 today', status: 'warning', icon: UserX },
];

export const SecurityCenter = () => {
  const [selectedThreat, setSelectedThreat] = useState<number | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'error': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const handleThreatAction = (threatId: number, action: string) => {
    console.log(`Action ${action} applied to threat ${threatId}`);
    // Implement threat response logic here
  };

  return (
    <div className="space-y-6">
      {/* Security Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {securityMetrics.map((metric, index) => {
          const IconComponent = metric.icon;
          return (
            <Card key={index}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">{metric.name}</p>
                    <p className={`text-lg font-semibold ${getStatusColor(metric.status)}`}>
                      {metric.value}
                    </p>
                  </div>
                  <IconComponent className={`h-8 w-8 ${getStatusColor(metric.status)}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Active Threats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5" />
            Menaces Actives
          </CardTitle>
          <CardDescription>
            Incidents de sécurité nécessitant une attention immédiate
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {securityThreats.map(threat => (
              <Alert key={threat.id} className="border-l-4 border-l-red-500">
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{threat.title}</span>
                        <Badge className={getSeverityColor(threat.severity)}>
                          {threat.severity === 'critical' ? 'Critique' : 
                           threat.severity === 'high' ? 'Élevé' : 
                           threat.severity === 'medium' ? 'Moyen' : 'Faible'}
                        </Badge>
                        <Badge variant="outline">
                          {threat.status === 'active' ? 'Actif' : 
                           threat.status === 'investigating' ? 'Investigation' : 'En attente'}
                        </Badge>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {threat.timestamp}
                      </span>
                    </div>
                    
                    <p className="text-sm">{threat.description}</p>
                    
                    <div className="flex justify-between items-center text-sm">
                      <div>
                        <span className="text-muted-foreground">Source: </span>
                        <span className="font-medium">{threat.source}</span>
                        <span className="text-muted-foreground ml-4">Cible: </span>
                        <span className="font-medium">{threat.target}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleThreatAction(threat.id, 'block')}
                        >
                          Bloquer
                        </Button>
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => handleThreatAction(threat.id, 'investigate')}
                        >
                          Investiguer
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => handleThreatAction(threat.id, 'resolve')}
                        >
                          Résoudre
                        </Button>
                      </div>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Security Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Actions Rapides
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full justify-start" variant="outline">
              <Lock className="h-4 w-4 mr-2" />
              Verrouiller Tous les Accès
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <UserX className="h-4 w-4 mr-2" />
              Désactiver Utilisateurs Suspects
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Wifi className="h-4 w-4 mr-2" />
              Isoler Segment Réseau
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Database className="h-4 w-4 mr-2" />
              Sauvegarder Logs Sécurité
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Surveillance Temps Réel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Connexions actives</span>
                <Badge variant="outline">247</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Tentatives d'intrusion</span>
                <Badge variant="destructive">5</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Trafic chiffré</span>
                <Badge variant="default">89%</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Règles firewall actives</span>
                <Badge variant="outline">156</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
