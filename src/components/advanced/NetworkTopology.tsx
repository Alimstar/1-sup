
import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ZoomIn, ZoomOut, RotateCcw, Settings, Monitor, Router, Server, Shield } from 'lucide-react';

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
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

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
            />
          );
        }
      });
    });
    
    return connections;
  };

  const renderNodes = () => {
    return nodes.map(node => {
      const IconComponent = getNodeIcon(node.type);
      return (
        <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
          <circle
            cx="0"
            cy="0"
            r="25"
            fill={getStatusColor(node.status)}
            opacity="0.2"
            stroke={getStatusColor(node.status)}
            strokeWidth="2"
            className="cursor-pointer"
            onClick={() => setSelectedNode(node)}
          />
          <foreignObject x="-12" y="-12" width="24" height="24">
            <IconComponent className="w-6 h-6 text-white" />
          </foreignObject>
          <text
            x="0"
            y="40"
            textAnchor="middle"
            className="text-xs font-medium fill-current"
            onClick={() => setSelectedNode(node)}
          >
            {node.name}
          </text>
          {node.metrics && (
            <text
              x="0"
              y="55"
              textAnchor="middle"
              className="text-xs fill-gray-500"
            >
              CPU: {node.metrics.cpu}%
            </text>
          )}
        </g>
      );
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Topologie Réseau</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleZoomOut}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleZoomIn}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        <div className="lg:col-span-3">
          <Card>
            <CardContent className="p-0">
              <div className="relative bg-gray-50 dark:bg-gray-900" style={{ height: '500px' }}>
                <svg
                  ref={svgRef}
                  width="100%"
                  height="100%"
                  viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width / zoom} ${viewBox.height / zoom}`}
                  className="border"
                >
                  <defs>
                    <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e5e7eb" strokeWidth="1" opacity="0.3"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid)" />
                  {renderConnections()}
                  {renderNodes()}
                </svg>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Statut Réseau</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex justify-between">
                <span className="text-sm">En ligne</span>
                <Badge variant="secondary" className="bg-green-100 text-green-700">
                  {nodes.filter(n => n.status === 'online').length}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Avertissement</span>
                <Badge variant="secondary" className="bg-yellow-100 text-yellow-700">
                  {nodes.filter(n => n.status === 'warning').length}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Hors ligne</span>
                <Badge variant="secondary" className="bg-red-100 text-red-700">
                  {nodes.filter(n => n.status === 'offline').length}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {selectedNode && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Détails du Nœud</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <h4 className="font-medium">{selectedNode.name}</h4>
                  <p className="text-sm text-muted-foreground">{selectedNode.ip}</p>
                </div>
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: getStatusColor(selectedNode.status) }}
                  />
                  <span className="text-sm capitalize">{selectedNode.status}</span>
                </div>
                {selectedNode.metrics && (
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>CPU</span>
                      <span>{selectedNode.metrics.cpu}%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Mémoire</span>
                      <span>{selectedNode.metrics.memory}%</span>
                    </div>
                    {selectedNode.metrics.latency && (
                      <div className="flex justify-between text-sm">
                        <span>Latence</span>
                        <span>{selectedNode.metrics.latency}ms</span>
                      </div>
                    )}
                  </div>
                )}
                <Button size="sm" className="w-full">
                  Voir Détails
                </Button>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Légende</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <Server className="h-4 w-4" />
                <span>Serveur</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Router className="h-4 w-4" />
                <span>Routeur/Switch</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-4 w-4" />
                <span>Firewall</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Monitor className="h-4 w-4" />
                <span>Poste de travail</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default NetworkTopology;
