
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { NetworkNode } from './types';
import { getStatusColor } from './utils';

interface NodeDetailsProps {
  selectedNode: NetworkNode;
  pulseNodes: Set<string>;
}

const NodeDetails: React.FC<NodeDetailsProps> = ({ selectedNode, pulseNodes }) => {
  return (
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
  );
};

export default NodeDetails;
