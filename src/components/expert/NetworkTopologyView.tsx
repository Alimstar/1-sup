
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Network, Wifi, Server, Shield, Laptop, Router, RefreshCw } from 'lucide-react';
import { NetworkNode } from '@/db/types';

const NetworkTopologyView = () => {
  const [nodes, setNodes] = useState<NetworkNode[]>([]);
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);

  useEffect(() => {
    // Simuler des données de topologie réseau
    const mockNodes: NetworkNode[] = [
      {
        id: 'router-1',
        label: 'Router Principal',
        type: 'router',
        status: 'online',
        position: { x: 400, y: 100 },
        connections: ['switch-1', 'switch-2', 'firewall-1'],
        metrics: { cpu: 45, memory: 67, bandwidth: 85 }
      },
      {
        id: 'switch-1',
        label: 'Switch Salle A',
        type: 'switch',
        status: 'online',
        position: { x: 200, y: 250 },
        connections: ['server-1', 'server-2'],
        metrics: { cpu: 23, memory: 34, bandwidth: 56 }
      },
      {
        id: 'switch-2',
        label: 'Switch Salle B',
        type: 'switch',
        status: 'warning',
        position: { x: 600, y: 250 },
        connections: ['endpoint-1', 'endpoint-2'],
        metrics: { cpu: 78, memory: 89, bandwidth: 92 }
      },
      {
        id: 'firewall-1',
        label: 'Firewall',
        type: 'firewall',
        status: 'online',
        position: { x: 400, y: 350 },
        connections: [],
        metrics: { cpu: 34, memory: 45, bandwidth: 67 }
      },
      {
        id: 'server-1',
        label: 'Serveur Web',
        type: 'server',
        status: 'online',
        position: { x: 100, y: 400 },
        connections: [],
        metrics: { cpu: 67, memory: 78, bandwidth: 34 }
      },
      {
        id: 'server-2',
        label: 'Serveur DB',
        type: 'server',
        status: 'critical',
        position: { x: 300, y: 400 },
        connections: [],
        metrics: { cpu: 95, memory: 87, bandwidth: 45 }
      }
    ];
    setNodes(mockNodes);
  }, []);

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'router': return <Router className="h-6 w-6" />;
      case 'switch': return <Network className="h-6 w-6" />;
      case 'server': return <Server className="h-6 w-6" />;
      case 'firewall': return <Shield className="h-6 w-6" />;
      case 'endpoint': return <Laptop className="h-6 w-6" />;
      default: return <Wifi className="h-6 w-6" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'warning': return 'bg-yellow-500';
      case 'critical': return 'bg-red-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'online': return <Badge className="bg-green-100 text-green-800">En ligne</Badge>;
      case 'warning': return <Badge className="bg-yellow-100 text-yellow-800">Attention</Badge>;
      case 'critical': return <Badge className="bg-red-100 text-red-800">Critique</Badge>;
      case 'offline': return <Badge className="bg-gray-100 text-gray-800">Hors ligne</Badge>;
      default: return <Badge variant="secondary">Inconnu</Badge>;
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Vue topologique */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Network className="h-5 w-5" />
                Topologie Réseau
              </CardTitle>
              <CardDescription>
                Vue en temps réel de l'architecture réseau
              </CardDescription>
            </div>
            <Button variant="outline" size="sm">
              <RefreshCw className="h-4 w-4 mr-2" />
              Actualiser
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="relative h-96 bg-gray-50 rounded-lg overflow-hidden">
            <svg className="w-full h-full">
              {/* Connexions */}
              {nodes.map(node => 
                node.connections.map(targetId => {
                  const target = nodes.find(n => n.id === targetId);
                  if (!target) return null;
                  return (
                    <line
                      key={`${node.id}-${targetId}`}
                      x1={node.position.x}
                      y1={node.position.y}
                      x2={target.position.x}
                      y2={target.position.y}
                      stroke="#e5e7eb"
                      strokeWidth="2"
                    />
                  );
                })
              )}
              
              {/* Nœuds */}
              {nodes.map(node => (
                <g key={node.id}>
                  <circle
                    cx={node.position.x}
                    cy={node.position.y}
                    r="25"
                    className={`${getStatusColor(node.status)} cursor-pointer`}
                    onClick={() => setSelectedNode(node)}
                  />
                  <foreignObject
                    x={node.position.x - 12}
                    y={node.position.y - 12}
                    width="24"
                    height="24"
                    className="pointer-events-none"
                  >
                    <div className="text-white flex items-center justify-center">
                      {getNodeIcon(node.type)}
                    </div>
                  </foreignObject>
                  <text
                    x={node.position.x}
                    y={node.position.y + 45}
                    textAnchor="middle"
                    className="fill-gray-700 text-xs font-medium"
                  >
                    {node.label}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </CardContent>
      </Card>

      {/* Détails du nœud sélectionné */}
      <Card>
        <CardHeader>
          <CardTitle>Détails du Nœud</CardTitle>
          <CardDescription>
            {selectedNode ? 'Informations détaillées' : 'Sélectionnez un nœud'}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {selectedNode ? (
            <>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {getNodeIcon(selectedNode.type)}
                  <span className="font-medium">{selectedNode.label}</span>
                </div>
                {getStatusBadge(selectedNode.status)}
              </div>
              
              <div className="space-y-3">
                <div>
                  <div className="text-sm text-gray-600">Type</div>
                  <div className="font-medium capitalize">{selectedNode.type}</div>
                </div>
                
                {selectedNode.metrics && (
                  <>
                    <div>
                      <div className="text-sm text-gray-600">CPU</div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-blue-500 h-2 rounded-full"
                            style={{ width: `${selectedNode.metrics.cpu}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{selectedNode.metrics.cpu}%</span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-sm text-gray-600">Mémoire</div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-green-500 h-2 rounded-full"
                            style={{ width: `${selectedNode.metrics.memory}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{selectedNode.metrics.memory}%</span>
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-sm text-gray-600">Bande passante</div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-purple-500 h-2 rounded-full"
                            style={{ width: `${selectedNode.metrics.bandwidth}%` }}
                          />
                        </div>
                        <span className="text-sm font-medium">{selectedNode.metrics.bandwidth}%</span>
                      </div>
                    </div>
                  </>
                )}
                
                <div>
                  <div className="text-sm text-gray-600">Connexions</div>
                  <div className="font-medium">{selectedNode.connections.length} appareil(s)</div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center text-gray-500 py-8">
              Cliquez sur un nœud pour voir les détails
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default NetworkTopologyView;
