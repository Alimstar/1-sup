
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Shield, AlertTriangle, Lock, Eye, Activity, UserCheck } from 'lucide-react';

interface SecurityEvent {
  id: string;
  type: 'intrusion' | 'anomaly' | 'authentication' | 'firewall';
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  source: string;
  target: string;
  description: string;
  status: 'active' | 'investigating' | 'resolved';
  details: Record<string, any>;
}

interface SecurityMetric {
  name: string;
  value: number;
  status: 'good' | 'warning' | 'critical';
  description: string;
}

const mockSecurityEvents: SecurityEvent[] = [
  {
    id: 'sec_001',
    type: 'intrusion',
    severity: 'high',
    timestamp: new Date(Date.now() - 3600000),
    source: '203.0.113.5',
    target: '192.168.1.100',
    description: 'Tentative d\'intrusion détectée sur le serveur web',
    status: 'investigating',
    details: {
      method: 'SQL Injection',
      attempts: 15,
      blocked: true
    }
  },
  {
    id: 'sec_002',
    type: 'authentication',
    severity: 'medium',
    timestamp: new Date(Date.now() - 1800000),
    source: '192.168.1.50',
    target: 'Active Directory',
    description: 'Échecs de connexion multiples détectés',
    status: 'active',
    details: {
      user: 'admin',
      attempts: 8,
      timespan: '5 minutes'
    }
  },
  {
    id: 'sec_003',
    type: 'firewall',
    severity: 'low',
    timestamp: new Date(Date.now() - 900000),
    source: '172.16.0.10',
    target: 'Internet',
    description: 'Trafic suspect bloqué par le firewall',
    status: 'resolved',
    details: {
      protocol: 'TCP',
      port: 445,
      packets: 234
    }
  }
];

const securityMetrics: SecurityMetric[] = [
  {
    name: 'Score de Sécurité',
    value: 87,
    status: 'good',
    description: 'Évaluation globale de la sécurité'
  },
  {
    name: 'Vulnérabilités',
    value: 3,
    status: 'warning',
    description: 'Vulnérabilités connues non corrigées'
  },
  {
    name: 'Conformité',
    value: 94,
    status: 'good',
    description: 'Respect des politiques de sécurité'
  },
  {
    name: 'Incidents (24h)',
    value: 12,
    status: 'warning',
    description: 'Événements de sécurité détectés'
  }
];

const SecurityModule: React.FC = () => {
  const [events, setEvents] = useState<SecurityEvent[]>(mockSecurityEvents);
  const [selectedEvent, setSelectedEvent] = useState<SecurityEvent | null>(null);

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'destructive';
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'intrusion': return <Shield className="h-4 w-4" />;
      case 'authentication': return <UserCheck className="h-4 w-4" />;
      case 'firewall': return <Lock className="h-4 w-4" />;
      case 'anomaly': return <Activity className="h-4 w-4" />;
      default: return <AlertTriangle className="h-4 w-4" />;
    }
  };

  const getMetricColor = (status: string) => {
    switch (status) {
      case 'good': return 'text-green-600';
      case 'warning': return 'text-yellow-600';
      case 'critical': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const updateEventStatus = (eventId: string, newStatus: SecurityEvent['status']) => {
    setEvents(prev => prev.map(event => 
      event.id === eventId ? { ...event, status: newStatus } : event
    ));
  };

  return (
    <div className="space-y-6">
      {/* Métriques de sécurité */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {securityMetrics.map((metric, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{metric.name}</p>
                  <p className={`text-2xl font-bold ${getMetricColor(metric.status)}`}>
                    {metric.name.includes('%') || metric.name.includes('Score') || metric.name.includes('Conformité') 
                      ? `${metric.value}%` 
                      : metric.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{metric.description}</p>
                </div>
                <Shield className={`h-8 w-8 ${getMetricColor(metric.status)}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="events" className="space-y-4">
        <TabsList>
          <TabsTrigger value="events">Événements de Sécurité</TabsTrigger>
          <TabsTrigger value="analysis">Analyse des Menaces</TabsTrigger>
          <TabsTrigger value="compliance">Conformité</TabsTrigger>
        </TabsList>

        <TabsContent value="events" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Liste des événements */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Événements de Sécurité
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {events.map(event => (
                    <div 
                      key={event.id} 
                      className="border rounded-lg p-4 space-y-3 cursor-pointer hover:bg-muted/50"
                      onClick={() => setSelectedEvent(event)}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex items-center gap-2">
                          {getTypeIcon(event.type)}
                          <span className="font-medium">{event.description}</span>
                          <Badge variant={getSeverityColor(event.severity) as any}>
                            {event.severity}
                          </Badge>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {event.timestamp.toLocaleString()}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center text-sm">
                        <div>
                          <span className="text-muted-foreground">Source: </span>
                          <span className="font-mono">{event.source}</span>
                          <span className="text-muted-foreground ml-4">Cible: </span>
                          <span className="font-mono">{event.target}</span>
                        </div>
                        <Badge variant="outline" className={
                          event.status === 'resolved' ? 'border-green-500 text-green-700' :
                          event.status === 'investigating' ? 'border-yellow-500 text-yellow-700' :
                          'border-red-500 text-red-700'
                        }>
                          {event.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Détails de l'événement sélectionné */}
            <div>
              {selectedEvent ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Détails de l'Événement</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium flex items-center gap-2">
                        {getTypeIcon(selectedEvent.type)}
                        {selectedEvent.type.charAt(0).toUpperCase() + selectedEvent.type.slice(1)}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {selectedEvent.description}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Sévérité:</span>
                        <Badge variant={getSeverityColor(selectedEvent.severity) as any}>
                          {selectedEvent.severity}
                        </Badge>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Source:</span>
                        <span className="font-mono">{selectedEvent.source}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Cible:</span>
                        <span className="font-mono">{selectedEvent.target}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Horodatage:</span>
                        <span>{selectedEvent.timestamp.toLocaleString()}</span>
                      </div>
                    </div>

                    <div>
                      <h5 className="font-medium text-sm mb-2">Détails techniques:</h5>
                      <div className="bg-muted rounded p-2 text-xs space-y-1">
                        {Object.entries(selectedEvent.details).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="capitalize">{key}:</span>
                            <span>{String(value)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <h5 className="font-medium text-sm">Actions:</h5>
                      {selectedEvent.status === 'active' && (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="w-full"
                          onClick={() => updateEventStatus(selectedEvent.id, 'investigating')}
                        >
                          <Eye className="h-3 w-3 mr-1" />
                          Investiguer
                        </Button>
                      )}
                      {selectedEvent.status === 'investigating' && (
                        <Button 
                          size="sm" 
                          className="w-full"
                          onClick={() => updateEventStatus(selectedEvent.id, 'resolved')}
                        >
                          Marquer comme résolu
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Shield className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">
                      Sélectionnez un événement pour voir les détails
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="analysis" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Analyse des Menaces</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Menace Active Détectée</strong><br />
                      Activité suspecte en provenance de 203.0.113.5. 
                      Recommandation: Bloquer temporairement cette IP.
                    </AlertDescription>
                  </Alert>
                  
                  <Alert>
                    <Shield className="h-4 w-4" />
                    <AlertDescription>
                      <strong>Mise à Jour Sécurité</strong><br />
                      3 correctifs de sécurité disponibles pour vos serveurs. 
                      Installation recommandée dans les 24h.
                    </AlertDescription>
                  </Alert>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recommandations</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-red-500 mt-2" />
                    <div>
                      <p className="text-sm font-medium">Critique</p>
                      <p className="text-xs text-muted-foreground">
                        Activer l'authentification à deux facteurs pour tous les comptes administrateur
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-yellow-500 mt-2" />
                    <div>
                      <p className="text-sm font-medium">Important</p>
                      <p className="text-xs text-muted-foreground">
                        Mettre à jour le firmware du firewall principal
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <div className="w-2 h-2 rounded-full bg-blue-500 mt-2" />
                    <div>
                      <p className="text-sm font-medium">Recommandé</p>
                      <p className="text-xs text-muted-foreground">
                        Effectuer un audit de sécurité complet du réseau
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="compliance" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Conformité et Politiques</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-green-600">94%</div>
                  <div className="text-sm text-muted-foreground">RGPD</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-green-600">91%</div>
                  <div className="text-sm text-muted-foreground">ISO 27001</div>
                </div>
                <div className="text-center p-4 border rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">78%</div>
                  <div className="text-sm text-muted-foreground">NIST</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SecurityModule;
