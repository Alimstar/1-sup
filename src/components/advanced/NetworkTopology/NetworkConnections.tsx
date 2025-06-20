
import React from 'react';
import { NetworkNode } from './types';
import { getConnectionColor } from './utils';

interface NetworkConnectionsProps {
  nodes: NetworkNode[];
  animationFrame: number;
  dataFlow: { [key: string]: number };
}

const NetworkConnections: React.FC<NetworkConnectionsProps> = ({
  nodes,
  animationFrame,
  dataFlow
}) => {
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

  return <>{renderConnections()}</>;
};

export default NetworkConnections;
