
import React from 'react';
import { Monitor, Router, Server, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const NetworkLegend: React.FC = () => {
  return (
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
  );
};

export default NetworkLegend;
