
import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ZoomIn, ZoomOut, RotateCcw, Settings, Monitor, Router, Server, Shield, Activity } from 'lucide-react';

interface NetworkNode {
  id: string;
  name: string;
  type: 'server' | 'router' | 'switch' | 'firewall' | 'endpoint';
  x: number;
  y: number;
  status: 'online' | 'warning' | 'offline';
  ip: string;
  connections: string[];
  metrics?: {
    cpu?: number;
    memory?: number;
    latency?: number;
  };
}

interface NetworkConnection {
  from: string;
  to: string;
  bandwidth: number;
  utilization: number;
  status: 'active' | 'slow' | 'error';
}

const mockNodes: NetworkNode[] = [
  {
    id: 'firewall_1',
    name: 'Firewall Principal',
    type: 'firewall',
    x: 400,
    y: 100,
    status: 'online',
    ip: '192.168.1.1',
    connections: ['router_1', 'router_2'],
    metrics: { cpu: 15, memory: 45 }
  },
  {
    id: 'router_1',
    name: 'Routeur Core',
    type: 'router',
    x: 200,
    y: 250,
    status: 'online',
    ip: '192.168.1.10',
    connections: ['switch_1', 'switch_2'],
    metrics: { cpu: 35, memory: 60, latency: 12 }
  },
  {
    id: 'router_2',
    name: 'Routeur DMZ',
    type: 'router',
    x: 600,
    y: 250,
    status: 'warning',
    ip: '192.168.2.10',
    connections: ['server_1', 'server_2'],
    metrics: { cpu: 78, memory: 85, latency: 45 }
  },
  {
    id: 'switch_1',
    name: 'Switch Bureau',
    type: 'switch',
    x: 100,
    y: 400,
    status: 'online',
    ip: '192.168.1.20',
    connections: ['endpoint_1', 'endpoint_2'],
    metrics: { cpu: 25, memory: 40 }
  },
  {
    id: 'switch_2',
    name: 'Switch Serveurs',
    type: 'switch',
    x: 300,
    y: 400,
    status: 'online',
    ip: '192.168.1.21',
    connections: ['server_3'],
    metrics: { cpu: 20, memory: 35 }
  },
  {
    id: 'server_1',
    name: 'Serveur Web',
    type: 'server',
    x: 500,
    y: 400,
    status: 'online',
    ip: '192.168.2.100',
    connections: [],
    metrics: { cpu: 45, memory: 70, latency: 8 }
  },
  {
    id: 'server_2',
    name: 'Serveur DB',
    type: 'server',
    x: 700,
    y: 400,
    status: 'warning',
    ip: '192.168.2.101',
    connections: [],
    metrics: { cpu: 89, memory: 95, latency: 15 }
  },
  {
    id: 'server_3',
    name: 'Serveur Fichiers',
    type: 'server',
    x: 300,
    y: 550,
    status: 'online',
    ip: '192.168.1.100',
    connections: [],
    metrics: { cpu: 30, memory: 50, latency: 5 }
  },
  {
    id: 'endpoint_1',
    name: 'Poste Admin',
    type: 'endpoint',
    x: 50,
    y: 550,
    status: 'online',
    ip: '192.168.1.50',
    connections: [],
    metrics: { cpu: 15, memory: 30 }
  },
  {
    id: 'endpoint_2',
    name: 'Poste Utilisateur',
    type: 'endpoint',
    x: 150,
    y: 550,
    status: 'offline',
    ip: '192.168.1.51',
    connections: [],
    metrics: { cpu: 0, memory: 0 }
  }
];

const NetworkTopology: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [nodes, setNodes] = useState<NetworkNode[]>(mockNodes);
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);
  const [zoom, setZoom] = useState(1);
  const [viewBox, setViewBox] = useState({ x: 0, y: 0, width: 800, height: 600 });
  const [animationFrame, setAnimationFrame] = useState(0);
  const [dataFlow, setDataFlow] = useState<{ [key: string]: number }>({});
  const [pulseNodes, setPulseNodes] = useState<Set<string>>(new Set());

  // Animation des flux de données
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimationFrame(prev => (prev + 1) % 100);
      
      // Simuler des flux de données
      const newDataFlow: { [key: string]: number } = {};
      nodes.forEach(node => {
        node.connections.forEach(targetId => {
          const flowKey = `${node.id}-${targetId}`;
          newDataFlow[flowKey] = Math.random() * 100;
        });
      });
      setDataFlow(newDataFlow);

      // Animation de pulsation pour les nœuds actifs
      const activePulse = new Set<string>();
      nodes.forEach(node => {
        if (node.status === 'online' && Math.random() > 0.7) {
          activePulse.add(node.id);
        }
      });
      setPulseNodes(activePulse);
    }, 1000);

    return () => clearInterval(interval);
  }, [nodes]);

  // Simulation de mises à jour de statut
  useEffect(() => {
    const statusUpdates = setInterval(() => {
      if (Math.random() > 0.8) {
        setNodes(prevNodes => 
          prevNodes.map(node => {
            if (Math.random() > 0.9) {
              const newCpu = Math.max(0, Math.min(100, node.metrics?.cpu || 0 + (Math.random() - 0.5) * 20));
              const newMemory = Math.max(0, Math.min(100, node.metrics?.memory || 0 + (Math.random() - 0.5) * 15));
              return {
                ...node,
                metrics: {
                  ...node.metrics,
                  cpu: newCpu,
                  memory: newMemory,
                  latency: node.metrics?.latency || 0 + (Math.random() - 0.5) * 10
                }
              };
            }
            return node;
          })
        );
      }
    }, 3000);

    return () => clearInterval(statusUpdates);
  }, []);

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'server': return Server;
      case 'router': return Router;
      case 'switch': return Router;
      case 'firewall': return Shield;
      case 'endpoint': return Monitor;
      default: return Monitor;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return '#22c55e';
      case 'warning': return '#f59e0b';
      case 'offline': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const getConnectionColor = (from: NetworkNode, to: NetworkNode) => {
    if (from.status === 'offline' || to.status === 'offline') return '#ef4444';
    if (from.status === 'warning' || to.status === 'warning') return '#f59e0b';
    return '#22c55e';
  };

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev * 1.2, 3));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev / 1.2, 0.5));
  };

  const handleReset = () => {
    setZoom(1);
    setViewBox({ x: 0, y: 0, width: 800, height: 600 });
  };

  const renderConnections = () => {
    const connections: JSX.Element[] = [];
    
    nodes.forEach(node => {
      node.connections.forEach(targetId => {
        const targetNode = nodes.find(n => n.id === targetId);
        if (targetNode) {
          const color = getConnectionColor(node, targetNode);
          const flowKey = `${node.id}-${targetId}`;
          const flowIntensity = dataFlow[flowKey] || 0;
          
          // Ligne de connexion principale
          connections.push(
            <line
              key={`${node.id}-${targetId}`}
              x1={node.x}
              y1={node.y}
              x2={targetNode.x}
              y2={targetNode.y}
              stroke={color}
              strokeWidth="2"
              opacity="0.7"
              className="transition-all duration-300"
            />
          );

          // Animation de flux de données
          if (flowIntensity > 50) {
            const length = Math.sqrt(Math.pow(targetNode.x - node.x, 2) + Math.pow(targetNode.y - node.y, 2));
            const angle = Math.atan2(targetNode.y - node.y, targetNode.x - node.x);
            const progress = (animationFrame % 20) / 20;
            const dotX = node.x + Math.cos(angle) * length * progress;
            const dotY = node.y + Math.sin(angle) * length * progress;

            connections.push(
              <circle
                key={`flow-${flowKey}-${animationFrame}`}
                cx={dotX}
                cy={dotY}
                r="3"
                fill={color}
                opacity={1 - progress}
                className="animate-pulse"
              />
            );
          }
        }
      });
    });
    
    return connections;
  };

  const renderNodes = () => {
    return nodes.map(node => {
      const IconComponent = getNodeIcon(node.type);
      const isPulsing = pulseNodes.has(node.id);
      const isHighCpu = (node.metrics?.cpu || 0) > 80;
      
      return (
        <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
          {/* Effet de pulsation pour l'activité */}
          {isPulsing && (
            <circle
              cx="0"
              cy="0"
              r="35"
              fill={getStatusColor(node.status)}
              opacity="0.1"
              className="animate-ping"
            />
          )}
          
          {/* Cercle d'alerte pour CPU élevé */}
          {isHighCpu && (
            <circle
              cx="0"
              cy="0"
              r="30"
              fill="none"
              stroke="#ef4444"
              strokeWidth="2"
              opacity="0.6"
              className="animate-pulse"
            />
          )}
          
          {/* Cercle principal du nœud */}
          <circle
            cx="0"
            cy="0"
            r="25"
            fill={getStatusColor(node.status)}
            opacity="0.2"
            stroke={getStatusColor(node.status)}
            strokeWidth="2"
            className={`cursor-pointer transition-all duration-300 hover:opacity-100 hover:scale-110 ${
              selectedNode?.id === node.id ? 'ring-4 ring-blue-400' : ''
            }`}
            onClick={() => setSelectedNode(node)}
          />
          
          {/* Icône du nœud */}
          <foreignObject x="-12" y="-12" width="24" height="24">
            <IconComponent className={`w-6 h-6 text-white transition-transform duration-200 ${
              isPulsing ? 'scale-110' : ''
            }`} />
          </foreignObject>
          
          {/* Indicateur d'activité */}
          {isPulsing && (
            <foreignObject x="15" y="-15" width="12" height="12">
              <Activity className="w-3 h-3 text-green-400 animate-pulse" />
            </foreignObject>
          )}
          
          {/* Nom du nœud */}
          <text
            x="0"
            y="40"
            textAnchor="middle"
            className="text-xs font-medium fill-current cursor-pointer transition-colors duration-200 hover:fill-blue-600"
            onClick={() => setSelectedNode(node)}
          >
            {node.name}
          </text>
          
          {/* Métriques animées */}
          {node.metrics && (
            <text
              x="0"
              y="55"
              textAnchor="middle"
              className={`text-xs transition-colors duration-300 ${
                isHighCpu ? 'fill-red-500 animate-pulse' : 'fill-gray-500'
              }`}
            >
              CPU: {Math.round(node.metrics.cpu || 0)}%
            </text>
          )}
        </g>
      );
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <h3 className="text-lg font-medium">Topologie Réseau</h3>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            <span className="text-sm text-muted-foreground">Temps réel</span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleZoomOut} className="hover-scale">
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleZoomIn} className="hover-scale">
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleReset} className="hover-scale">
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" className="hover-scale">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <Card className="transition-all duration-300 hover:shadow-lg">
            <CardContent className="p-0">
              <div className="relative bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800" style={{ height: '500px' }}>
                <svg
                  ref={svgRef}
                  width="100%"
                  height="100%"
                  viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width / zoom} ${viewBox.height / zoom}`}
                  className="border rounded-lg"
                >
                  <defs>
                    <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e5e7eb" strokeWidth="1" opacity="0.3"/>
                    </pattern>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                      <feMerge> 
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  {renderConnections()}
                  {renderNodes()}
                </svg>
                
                {/* Overlay d'activité */}
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-lg p-2">
                  <div className="flex items-center gap-2 text-white text-sm">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <span>Surveillance active</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="text-sm flex items-center gap-2">
                <Activity className="h-4 w-4" />
                Statut Réseau
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm">En ligne</span>
                <Badge variant="secondary" className="bg-green-100 text-green-700 animate-pulse">
                  {nodes.filter(n => n.status === 'online').length}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Avertissement</span>
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                  {nodes.filter(n => n.status === 'warning').length}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Hors ligne</span>
                <Badge variant="secondary" className="bg-red-100 text-red-700">
                  {nodes.filter(n => n.status === 'offline').length}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {selectedNode && (
            <Card className="animate-scale-in">
              <CardHeader>
                <CardTitle className="text-sm">Détails du Nœud</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <h4 className="font-medium flex items-center gap-2">
                    {selectedNode.name}
                    {pulseNodes.has(selectedNode.id) && (
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                    )}
                  </h4>
                  <p className="text-sm text-muted-foreground">{selectedNode.ip}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full animate-pulse" 
                    style={{ backgroundColor: getStatusColor(selectedNode.status) }}
                  />
                  <span className="text-sm capitalize">{selectedNode.status}</span>
                </div>
                {selectedNode.metrics && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>CPU</span>
                      <span className={`${(selectedNode.metrics.cpu || 0) > 80 ? 'text-red-500 font-bold' : ''}`}>
                        {Math.round(selectedNode.metrics.cpu || 0)}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full transition-all duration-500 ${
                          (selectedNode.metrics.cpu || 0) > 80 ? 'bg-red-500' : 'bg-green-500'
                        }`}
                        style={{ width: `${selectedNode.metrics.cpu || 0}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Mémoire</span>
                      <span>{Math.round(selectedNode.metrics.memory || 0)}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${selectedNode.metrics.memory || 0}%` }}
                      />
                    </div>
                    {selectedNode.metrics.latency && (
                      <div className="flex justify-between text-sm">
                        <span>Latence</span>
                        <span className={`${selectedNode.metrics.latency > 100 ? 'text-red-500' : ''}`}>
                          {Math.round(selectedNode.metrics.latency)}ms
                        </span>
                      </div>
                    )}
                  </div>
                )}
                <Button size="sm" className="w-full hover-scale">
                  Voir Détails
                </Button>
              </CardContent>
            </Card>
          )}

          <Card className="animate-fade-in">
            <CardHeader>
              <CardTitle className="text-sm">Légende</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm hover:bg-gray-50 p-1 rounded transition-colors">
                <Server className="h-4 w-4" />
                <span>Serveur</span>
              </div>
              <div className="flex items-center gap-2 text-sm hover:bg-gray-50 p-1 rounded transition-colors">
                <Router className="h-4 w-4" />
                <span>Routeur/Switch</span>
              </div>
              <div className="flex items-center gap-2 text-sm hover:bg-gray-50 p-1 rounded transition-colors">
                <Shield className="h-4 w-4" />
                <span>Firewall</span>
              </div>
              <div className="flex items-center gap-2 text-sm hover:bg-gray-50 p-1 rounded transition-colors">
                <Monitor className="h-4 w-4" />
                <span>Poste de travail</span>
              </div>
              <div className="flex items-center gap-2 text-sm mt-3 pt-2 border-t">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs text-muted-foreground">Activité temps réel</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default NetworkTopology;
