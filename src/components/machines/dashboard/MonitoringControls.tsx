
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, StopCircle, RefreshCw } from "lucide-react";

interface MonitoringControlsProps {
  isActive: boolean;
  onStartMonitoring: () => void;
  onStopMonitoring: () => void;
  onPollNow: () => void;
}

export const MonitoringControls: React.FC<MonitoringControlsProps> = ({ 
  isActive, 
  onStartMonitoring, 
  onStopMonitoring, 
  onPollNow 
}) => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">Contrôles</CardTitle>
        <CardDescription>Actions de supervision</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col gap-2">
          {isActive ? (
            <Button variant="outline" onClick={onStopMonitoring} className="w-full justify-start">
              <StopCircle className="h-4 w-4 mr-2" />
              Arrêter la supervision
            </Button>
          ) : (
            <Button variant="outline" onClick={onStartMonitoring} className="w-full justify-start">
              <PlayCircle className="h-4 w-4 mr-2" />
              Démarrer la supervision
            </Button>
          )}
          <Button variant="outline" onClick={onPollNow} className="w-full justify-start">
            <RefreshCw className="h-4 w-4 mr-2" />
            Vérifier maintenant
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
