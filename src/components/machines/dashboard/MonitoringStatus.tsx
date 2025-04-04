
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MonitoringStatus as MonitoringStatusType } from '@/hooks/useNetworkMonitoring';
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";

interface MonitoringStatusProps {
  monitoringStatus: MonitoringStatusType;
  onSetPollingInterval?: (seconds: number) => void;
}

export const MonitoringStatus: React.FC<MonitoringStatusProps> = ({ 
  monitoringStatus,
  onSetPollingInterval
}) => {
  const [isEditing, setIsEditing] = useState(false);
  
  const handleIntervalChange = (value: string) => {
    const seconds = parseInt(value, 10);
    if (onSetPollingInterval && !isNaN(seconds)) {
      onSetPollingInterval(seconds);
    }
    setIsEditing(false);
  };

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
          
          {isEditing ? (
            <Select 
              defaultValue={monitoringStatus.pollingInterval.toString()} 
              onValueChange={handleIntervalChange}
            >
              <SelectTrigger className="w-[120px] h-8 text-xs">
                <SelectValue placeholder="Intervalle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="10">10 secondes</SelectItem>
                <SelectItem value="15">15 secondes</SelectItem>
                <SelectItem value="30">30 secondes</SelectItem>
                <SelectItem value="60">1 minute</SelectItem>
                <SelectItem value="120">2 minutes</SelectItem>
                <SelectItem value="300">5 minutes</SelectItem>
              </SelectContent>
            </Select>
          ) : (
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-8 px-2 text-xs text-muted-foreground"
              onClick={() => setIsEditing(true)}
            >
              Intervalle: {monitoringStatus.pollingInterval} sec
            </Button>
          )}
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
