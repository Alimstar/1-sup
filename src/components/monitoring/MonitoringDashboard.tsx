
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Play, Pause, RefreshCw, Clock } from "lucide-react";
import { useNetworkMonitoring } from '@/hooks/useNetworkMonitoring';
import { mockMachines } from '@/utils/mockMachines';
import { DeviceStatusList } from './DeviceStatusList';
import { DeviceMetricsDetail } from './DeviceMetricsDetail';

export const MonitoringDashboard: React.FC = () => {
  const {
    monitoringStatus,
    deviceStatuses,
    startMonitoring,
    stopMonitoring,
    pollNow,
    setPollingInterval
  } = useNetworkMonitoring(mockMachines);
  
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  const [tabValue, setTabValue] = useState("overview");
  
  const supervisedMachines = mockMachines.filter(m => m.supervised);
  const deviceStatusList = Object.values(deviceStatuses);
  const reachableCount = deviceStatusList.filter(s => s.isReachable).length;
  const unreachableCount = deviceStatusList.filter(s => !s.isReachable).length;
  
  const handleDeviceSelect = (deviceId: string) => {
    console.log('Device selected:', deviceId);
    console.log('Available device statuses:', Object.keys(deviceStatuses));
    setSelectedDeviceId(deviceId);
    setTabValue("details");
  };
  
  const selectedDevice = selectedDeviceId ? deviceStatuses[selectedDeviceId] : null;
  const selectedMachine = selectedDeviceId ? mockMachines.find(m => m.id === selectedDeviceId) : null;
  
  console.log('Selected device ID:', selectedDeviceId);
  console.log('Selected device:', selectedDevice);
  console.log('Selected machine:', selectedMachine);
  
  return (
    <Card className="shadow-md">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-center">
          <div>
            <CardTitle>Surveillance Réseau</CardTitle>
            <CardDescription>
              {monitoringStatus.isActive 
                ? `Surveillance active - Dernier check: ${monitoringStatus.lastCheck?.toLocaleTimeString() || 'Jamais'}`
                : 'Surveillance inactive'}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            {monitoringStatus.isActive ? (
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => stopMonitoring()}
                className="flex items-center gap-1"
              >
                <Pause className="h-4 w-4" />
                Arrêter
              </Button>
            ) : (
              <Button 
                variant="default" 
                size="sm" 
                onClick={() => startMonitoring()}
                className="flex items-center gap-1"
              >
                <Play className="h-4 w-4" />
                Démarrer
              </Button>
            )}
            
            <Button 
              variant="outline" 
              size="sm" 
              onClick={pollNow}
              className="flex items-center gap-1"
            >
              <RefreshCw className="h-4 w-4" />
              Vérifier
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="flex justify-between items-center mb-4">
          <div className="flex gap-2">
            <Badge 
              variant="outline" 
              className={monitoringStatus.isActive ? "bg-green-500 hover:bg-green-600 text-white" : ""}
            >
              {monitoringStatus.isActive ? "Actif" : "Inactif"}
            </Badge>
            
            <Badge variant="outline">
              {supervisedMachines.length} appareils
            </Badge>
            
            {deviceStatusList.length > 0 && (
              <>
                <Badge 
                  variant="outline"
                  className="bg-green-500 hover:bg-green-600 text-white"
                >
                  {reachableCount} joignables
                </Badge>
                
                {unreachableCount > 0 && (
                  <Badge variant="destructive">
                    {unreachableCount} injoignables
                  </Badge>
                )}
              </>
            )}
          </div>
          
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground mr-2">Intervalle:</span>
            <div className="w-32">
              <Slider
                value={[monitoringStatus.pollingInterval]}
                min={5}
                max={300}
                step={5}
                onValueChange={(value) => setPollingInterval(value[0])}
                disabled={!monitoringStatus.isActive}
              />
            </div>
            <span className="text-sm">{monitoringStatus.pollingInterval}s</span>
          </div>
        </div>
        
        <Tabs value={tabValue} onValueChange={setTabValue} className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="overview">Vue d'ensemble</TabsTrigger>
            <TabsTrigger value="details">
              Détails appareil {selectedDevice ? `(${selectedMachine?.name || 'Inconnu'})` : ''}
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="mt-0">
            <DeviceStatusList 
              devices={deviceStatusList} 
              machines={mockMachines}
              onSelectDevice={handleDeviceSelect}
            />
          </TabsContent>
          
          <TabsContent value="details" className="mt-0">
            {selectedDevice && selectedMachine ? (
              <DeviceMetricsDetail 
                device={selectedDevice} 
                machine={selectedMachine}
                onBack={() => setTabValue("overview")}
              />
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                {selectedDeviceId ? 
                  `Impossible de charger les détails pour l'appareil ${selectedDeviceId}` :
                  'Sélectionnez un appareil dans la vue d\'ensemble pour voir ses détails'
                }
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
