
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Shield, AlertTriangle, Lock, Eye, Activity } from 'lucide-react';
import { SecurityThreat } from '@/db/types';

const SecurityCenter = () => {
  const [threats, setThreats] = useState<SecurityThreat[]>([]);
  const [securityMetrics, setSecurityMetrics] = useState({
    threatLevel: 'medium',
    blockedAttacks: 47,
    activeThreats: 3,
    securityScore: 87
  });

  useEffect(() => {
    // Simuler des données de sécurité
    const mockThreats: SecurityThreat[] = [
      {
        id: '1',
        type: 'intrusion',
        severity: 'high',
        source: '192.168.1.50',
        target: 'server-1',
        description: 'Tentative d\'accès non autorisé détectée',
        timestamp: new Date(),
        status: 'active'
      },
      {
        id: '2',
        type: 'ddos',
        severity: 'critical',
        source: 'Multiple IPs',
        target: 'router-1',
        description: 'Attaque DDoS en cours',
        timestamp: new Date(),
        status: 'mitigated'
      },
      {
        id: '3',
        type: 'malware',
        severity: 'medium',
        source: '192.168.1.75',
        target: 'endpoint-2',
        description: 'Signature malware détectée',
        timestamp: new Date(),
        status: 'investigating'
      }
    ];
    setThreats(mockThreats);
  }, []);

  const getThreatIcon = (type: string) => {
    switch (type) {
      case 'malware': return <AlertTriangle className="h-4 w-4" />;
      case 'intrusion': return <Eye className="h-4 w-4" />;
      case 'ddos': return <Activity className="h-4 w-4" />;
      case 'unauthorized_access': return <Lock className="h-4 w-4" />;
      default: return <Shield className="h-4 w-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'low': return 'bg-blue-100 text-blue-800 border-blue-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-red-100 text-red-800';
      case 'mitigated': return 'bg-green-100 text-green-800';
      case 'investigating': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Métriques de sécurité */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Niveau de Menace</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold capitalize">{securityMetrics.threatLevel}</div>
            <Badge className={
              securityMetrics.threatLevel === 'high' ? 'bg-red-100 text-red-800' :
              securityMetrics.threatLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
              'bg-green-100 text-green-800'
            }>
              {securityMetrics.threatLevel}
            </Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Attaques Bloquées</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{securityMetrics.blockedAttacks}</div>
            <p className="text-xs text-muted-foreground">Dernières 24h</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Menaces Actives</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{securityMetrics.activeThreats}</div>
            <p className="text-xs text-muted-foreground">Requiert attention</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Score Sécurité</CardTitle>
            <Lock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{securityMetrics.securityScore}/100</div>
            <p className="text-xs text-muted-foreground">Excellent</p>
          </CardContent>
        </Card>
      </div>

      {/* Centre de sécurité */}
      <Tabs defaultValue="threats" className="space-y-4">
        <TabsList>
          <TabsTrigger value="threats">Menaces Actives</TabsTrigger>
          <TabsTrigger value="firewall">Pare-feu</TabsTrigger>
          <TabsTrigger value="intrusion">Détection d'Intrusion</TabsTrigger>
          <TabsTrigger value="compliance">Conformité</TabsTrigger>
        </TabsList>

        <TabsContent value="threats" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Menaces de Sécurité</CardTitle>
              <CardDescription>
                Incidents de sécurité détectés et leur statut
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {threats.map((threat) => (
                <div key={threat.id} className={`border rounded-lg p-4 space-y-3 ${getSeverityColor(threat.severity)}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getThreatIcon(threat.type)}
                      <span className="font-medium capitalize">{threat.type}</span>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={getSeverityColor(threat.severity)}>
                        {threat.severity}
                      </Badge>
                      <Badge className={getStatusColor(threat.status)}>
                        {threat.status}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Source:</span>
                      <div className="font-medium">{threat.source}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Cible:</span>
                      <div className="font-medium">{threat.target}</div>
                    </div>
                  </div>
                  
                  <div className="text-sm">
                    <span className="text-gray-600">Description:</span>
                    <div>{threat.description}</div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-gray-500">
                      {threat.timestamp.toLocaleString()}
                    </span>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Analyser
                      </Button>
                      <Button size="sm">
                        Mitiger
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="firewall" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Configuration Pare-feu</CardTitle>
              <CardDescription>
                Gestion des règles et politiques de sécurité
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                Module pare-feu en cours de développement
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="intrusion" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Système de Détection d'Intrusion</CardTitle>
              <CardDescription>
                Surveillance des tentatives d'accès non autorisées
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                Module IDS en cours de développement
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Conformité et Audit</CardTitle>
              <CardDescription>
                Vérification de la conformité aux standards de sécurité
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8 text-gray-500">
                Module conformité en cours de développement
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SecurityCenter;
