
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MonitoredDeviceStatus } from '@/hooks/useNetworkMonitoring';
import { Machine } from '@/utils/mockMachines';
import { 
  ChevronLeft, 
  Clock, 
  HardDrive, 
  AlertTriangle, 
  Cpu, 
  Database, 
  Thermometer, 
  Network 
} from "lucide-react";

interface DeviceMetricsDetailProps {
  device: MonitoredDeviceStatus;
  machine?: Machine;
  onBack: () => void;
}

export const DeviceMetricsDetail: React.FC<DeviceMetricsDetailProps> = ({ 
  device, 
  machine, 
  onBack 
}) => {
  if (!machine) {
    return (
      <div className="text-center py-8 text-muted-foreground">
        Machine non trouvée
        <Button onClick={onBack} variant="link">Retour</Button>
      </div>
    );
  }

  const formatUptime = (seconds?: number) => {
    if (seconds === undefined) return '-';
    
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    return `${days}j ${hours}h ${minutes}m`;
  };

  const getColorForValue = (value: number) => {
    if (value > 80) return "bg-red-500";
    if (value > 60) return "bg-amber-500";
    return "bg-green-500";
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <Button variant="outline" size="sm" onClick={onBack} className="flex items-center gap-1">
          <ChevronLeft className="h-4 w-4" />
          Retour
        </Button>
        
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-medium">{machine.name}</h3>
          <Badge variant="outline">{machine.type}</Badge>
          {device.isReachable ? (
            <Badge className="bg-green-500 hover:bg-green-600">En ligne</Badge>
          ) : (
            <Badge variant="destructive">Hors ligne</Badge>
          )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardContent className="pt-6">
            <h4 className="text-sm font-medium mb-4">Informations système</h4>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">IP</p>
                  <p className="font-medium">{machine.ip}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Localisation</p>
                  <p className="font-medium">{machine.location}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">Description</p>
                <p className="font-medium">{machine.description || '-'}</p>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Uptime:</p>
                <p className="font-medium">{formatUptime(device.metrics.uptime)}</p>
              </div>
              
              <div className="flex items-center gap-2">
                <Thermometer className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Température:</p>
                <p className="font-medium">{device.metrics.temperature !== undefined ? `${device.metrics.temperature}°C` : '-'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <h4 className="text-sm font-medium mb-4">SNMP</h4>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Communauté</p>
                  <p className="font-medium">{machine.snmpCommunity || '-'}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Version</p>
                  <p className="font-medium">{machine.snmpVersion || '-'}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm text-muted-foreground mb-1">MAC Address</p>
                <p className="font-medium">{machine.macAddress || '-'}</p>
              </div>
              
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Dernier check:</p>
                <p className="font-medium">{device.lastChecked?.toLocaleString() || '-'}</p>
              </div>
              
              <div className="flex items-center gap-2">
                <Network className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Temps de réponse:</p>
                <p className="font-medium">{device.lastResponseTime ? `${device.lastResponseTime} ms` : '-'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <div className="space-y-4">
        <h4 className="text-sm font-medium">Utilisation des ressources</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <Cpu className="h-4 w-4 mr-2 text-blue-500" />
                  <h5 className="font-medium">CPU</h5>
                </div>
                <Badge 
                  variant={device.metrics.cpuLoad && device.metrics.cpuLoad > 80 ? "destructive" : 
                    device.metrics.cpuLoad && device.metrics.cpuLoad > 50 ? "outline" : "outline"}
                  className={device.metrics.cpuLoad && device.metrics.cpuLoad > 50 && device.metrics.cpuLoad <= 80 ? "bg-amber-500 hover:bg-amber-600" : ""}
                >
                  {device.metrics.cpuLoad !== undefined ? `${Math.round(device.metrics.cpuLoad)}%` : '-'}
                </Badge>
              </div>
              
              {device.metrics.cpuLoad !== undefined ? (
                <Progress 
                  value={device.metrics.cpuLoad} 
                  className="h-2"
                  // Using inline style instead of indicatorClassName
                  style={{
                    ["--progress-indicator-color" as any]: getColorForValue(device.metrics.cpuLoad)
                  }}
                />
              ) : (
                <div className="h-2 bg-gray-100 rounded"></div>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <Database className="h-4 w-4 mr-2 text-purple-500" />
                  <h5 className="font-medium">Mémoire</h5>
                </div>
                <Badge 
                  variant={device.metrics.memoryUsage && device.metrics.memoryUsage > 80 ? "destructive" : 
                    device.metrics.memoryUsage && device.metrics.memoryUsage > 50 ? "outline" : "outline"}
                  className={device.metrics.memoryUsage && device.metrics.memoryUsage > 50 && device.metrics.memoryUsage <= 80 ? "bg-amber-500 hover:bg-amber-600" : ""}
                >
                  {device.metrics.memoryUsage !== undefined ? `${Math.round(device.metrics.memoryUsage)}%` : '-'}
                </Badge>
              </div>
              
              {device.metrics.memoryUsage !== undefined ? (
                <Progress 
                  value={device.metrics.memoryUsage} 
                  className="h-2"
                  // Using inline style instead of indicatorClassName
                  style={{
                    ["--progress-indicator-color" as any]: getColorForValue(device.metrics.memoryUsage)
                  }}
                />
              ) : (
                <div className="h-2 bg-gray-100 rounded"></div>
              )}
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center">
                  <HardDrive className="h-4 w-4 mr-2 text-amber-500" />
                  <h5 className="font-medium">Disque</h5>
                </div>
                <Badge 
                  variant={device.metrics.diskUsage && device.metrics.diskUsage > 80 ? "destructive" : 
                    device.metrics.diskUsage && device.metrics.diskUsage > 50 ? "outline" : "outline"}
                  className={device.metrics.diskUsage && device.metrics.diskUsage > 50 && device.metrics.diskUsage <= 80 ? "bg-amber-500 hover:bg-amber-600" : ""}
                >
                  {device.metrics.diskUsage !== undefined ? `${Math.round(device.metrics.diskUsage)}%` : '-'}
                </Badge>
              </div>
              
              {device.metrics.diskUsage !== undefined ? (
                <Progress 
                  value={device.metrics.diskUsage} 
                  className="h-2"
                  // Using inline style instead of indicatorClassName
                  style={{
                    ["--progress-indicator-color" as any]: getColorForValue(device.metrics.diskUsage)
                  }}
                />
              ) : (
                <div className="h-2 bg-gray-100 rounded"></div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
      
      {device.errors.length > 0 && (
        <div className="space-y-2">
          <div className="flex items-center">
            <AlertTriangle className="h-4 w-4 text-amber-500 mr-2" />
            <h4 className="text-sm font-medium">Alertes ({device.errors.length})</h4>
          </div>
          
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="pt-4 pb-4">
              <ul className="space-y-1">
                {device.errors.map((error, index) => (
                  <li key={index} className="text-sm flex items-center">
                    <span className="inline-block w-2 h-2 rounded-full bg-amber-500 mr-2"></span>
                    {error}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
