
import React, { useState, useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ZoomIn, ZoomOut, RotateCcw, Settings } from 'lucide-react';
import { NetworkNode, ViewBox } from './types';
import { mockNodes } from './mockData';
import NetworkConnections from './NetworkConnections';
import NetworkNodes from './NetworkNodes';
import NetworkStatus from './NetworkStatus';
import NodeDetails from './NodeDetails';
import NetworkLegend from './NetworkLegend';

const NetworkTopology: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [nodes, setNodes] = useState<NetworkNode[]>(mockNodes);
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);
  const [zoom, setZoom] = useState(1);
  const [viewBox, setViewBox] = useState<ViewBox>({ x: 0, y: 0, width: 800, height: 600 });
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
                  <NetworkConnections 
                    nodes={nodes}
                    animationFrame={animationFrame}
                    dataFlow={dataFlow}
                  />
                  <NetworkNodes
                    nodes={nodes}
                    selectedNode={selectedNode}
                    setSelectedNode={setSelectedNode}
                    pulseNodes={pulseNodes}
                  />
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
          <NetworkStatus nodes={nodes} />
          {selectedNode && (
            <NodeDetails selectedNode={selectedNode} pulseNodes={pulseNodes} />
          )}
          <NetworkLegend />
        </div>
      </div>
    </div>
  );
};

export default NetworkTopology;
