
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { 
  Table, TableBody, TableCell, TableHead, 
  TableHeader, TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Clock, Activity, Server, AlertTriangle, Database } from "lucide-react";
import { MonitoredDeviceStatus } from '@/hooks/useNetworkMonitoring';
import { Machine } from '@/utils/mockMachines';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, TooltipProps 
} from 'recharts';

interface DeviceMetricsDetailProps {
  device: MonitoredDeviceStatus;
  machine: Machine | undefined;
  onBack: () => void;
}

export const DeviceMetricsDetail: React.FC<DeviceMetricsDetailProps> = ({ 
  device, 
  machine,
  onBack
}) => {
  if (!machine) return null;

  const getCpuLoadColor = (load: number) => {
    if (load > 80) return "#ef4444";
    if (load > 50) return "#f59e0b";
    return "#22c55e";
  };

  const getMemoryUsageColor = (usage: number) => {
    if (usage > 80) return "#ef4444";
    if (usage > 50) return "#f59e0b";
    return "#22c55e";
  };

  // Générer des données historiques factices pour les graphiques
  const generateHistoricData = (current: number, hours: number = 12) => {
    const data = [];
    for (let i = hours; i >= 0; i--) {
      const variance = Math.random() * 20 - 10;
      const value = Math.max(0, Math.min(100, current + variance));
      data.push({
        time: `${i}h`,
        value: Math.round(value)
      });
    }
    return data;
  };

  const cpuHistoricData = generateHistoricData(device.metrics.cpuLoad || 50);
  const memoryHistoricData = generateHistoricData(device.metrics.memoryUsage || 40);

  // Personnalisation du tooltip Recharts
  const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-2 border border-gray-200 shadow-sm rounded-md">
          <p className="text-xs">{`Temps: ${label}`}</p>
          <p className="text-xs font-medium">{`Valeur: ${payload[0].value}%`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Button 
          variant="outline" 
          size="sm" 
          onClick={onBack}
          className="flex items-center gap-1"
        >
          <ChevronLeft className="h-4 w-4" />
          Retour
        </Button>
        
        <h2 className="text-xl font-medium">{machine.name}</h2>
        <Badge variant="outline">{machine.type}</Badge>
        {device.isReachable ? (
          <Badge className="bg-green-500 hover:bg-green-600 text-white">En ligne</Badge>
        ) : (
          <Badge variant="destructive">Hors ligne</Badge>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Server className="h-4 w-4 text-muted-foreground" />
              Informations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableBody>
                <TableRow>
                  <TableCell className="font-medium">Appareil</TableCell>
                  <TableCell>{machine.name}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Type</TableCell>
                  <TableCell>{machine.type}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Adresse IP</TableCell>
                  <TableCell>{machine.ip}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Emplacement</TableCell>
                  <TableCell>{machine.location}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Temps de réponse</TableCell>
                  <TableCell>
                    {device.lastResponseTime ? `${device.lastResponseTime} ms` : '-'}
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell className="font-medium">Dernier check</TableCell>
                  <TableCell className="flex items-center gap-1">
                    <Clock className="h-3 w-3 text-muted-foreground" />
                    {device.lastCheck ? device.lastCheck.toLocaleTimeString() : '-'}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="h-4 w-4 text-muted-foreground" />
              Performances Actuelles
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Utilisation CPU</span>
                  <span className="text-sm font-bold">{Math.round(device.metrics.cpuLoad || 0)}%</span>
                </div>
                <Progress 
                  value={device.metrics.cpuLoad} 
                  style={{ "--progress-indicator-color": getCpuLoadColor(device.metrics.cpuLoad || 0) } as React.CSSProperties}
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Utilisation Mémoire</span>
                  <span className="text-sm font-bold">{Math.round(device.metrics.memoryUsage || 0)}%</span>
                </div>
                <Progress 
                  value={device.metrics.memoryUsage} 
                  style={{ "--progress-indicator-color": getMemoryUsageColor(device.metrics.memoryUsage || 0) } as React.CSSProperties}
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium">Espace Disque</span>
                  <span className="text-sm font-bold">{Math.round(device.metrics.diskUsage || 0)}%</span>
                </div>
                <Progress value={device.metrics.diskUsage} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Activity className="h-4 w-4 text-muted-foreground" />
              Historique CPU
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={cpuHistoricData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="time" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#3b82f6" 
                    fill="#3b82f680" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Database className="h-4 w-4 text-muted-foreground" />
              Historique Mémoire
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={memoryHistoricData}
                  margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                  <XAxis dataKey="time" />
                  <YAxis domain={[0, 100]} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke="#8b5cf6" 
                    fill="#8b5cf680" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {device.errors.length > 0 && (
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 text-amber-500" />
              Alertes ({device.errors.length})
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Type</TableHead>
                  <TableHead>Message</TableHead>
                  <TableHead>Heure</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {device.errors.map((error, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <Badge 
                        variant={error.severity === 'high' ? "destructive" : "outline"}
                        className={error.severity === 'medium' 
                          ? "bg-amber-500 hover:bg-amber-600 text-white" 
                          : error.severity === 'low' 
                            ? "bg-blue-500 hover:bg-blue-600 text-white" 
                            : ""}
                      >
                        {error.severity}
                      </Badge>
                    </TableCell>
                    <TableCell>{error.message}</TableCell>
                    <TableCell>{error.timestamp.toLocaleTimeString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  );
};
