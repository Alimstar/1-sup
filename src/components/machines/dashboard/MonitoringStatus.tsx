
import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MonitoringStatus as MonitoringStatusType } from '@/hooks/useNetworkMonitoring';

interface MonitoringStatusProps {
  monitoringStatus: MonitoringStatusType;
}

export const MonitoringStatus: React.FC<MonitoringStatusProps> = ({ monitoringStatus }) => {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium">État de la supervision</CardTitle>
        <CardDescription>Statut actuel du système</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-between">
          <Badge variant={monitoringStatus.isActive ? "success" : "secondary"} className="py-1">
            {monitoringStatus.isActive ? "Active" : "Inactive"}
          </Badge>
          <span className="text-xs text-muted-foreground">
            Intervalle: {monitoringStatus.pollingInterval} sec
          </span>
        </div>
        {monitoringStatus.lastCheck && (
          <p className="text-xs text-muted-foreground mt-2">
            Dernière vérification: {monitoringStatus.lastCheck.toLocaleTimeString()}
          </p>
        )}
      </CardContent>
    </Card>
  );
};
