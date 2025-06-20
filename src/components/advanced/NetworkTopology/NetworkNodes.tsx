
import React from 'react';
import { Activity } from 'lucide-react';
import { NetworkNode } from './types';
import { getNodeIcon, getStatusColor } from './utils';

interface NetworkNodesProps {
  nodes: NetworkNode[];
  selectedNode: NetworkNode | null;
  setSelectedNode: (node: NetworkNode) => void;
  pulseNodes: Set<string>;
}

const NetworkNodes: React.FC<NetworkNodesProps> = ({
  nodes,
  selectedNode,
  setSelectedNode,
  pulseNodes
}) => {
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

  return <>{renderNodes()}</>;
};

export default NetworkNodes;
