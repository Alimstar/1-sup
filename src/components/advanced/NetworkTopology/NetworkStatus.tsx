
import React from 'react';
import { Activity } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { NetworkNode } from './types';

interface NetworkStatusProps {
  nodes: NetworkNode[];
}

const NetworkStatus: React.FC<NetworkStatusProps> = ({ nodes }) => {
  return (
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
  );
};

export default NetworkStatus;
