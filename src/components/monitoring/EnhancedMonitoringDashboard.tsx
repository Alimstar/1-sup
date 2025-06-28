
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";
import { Play, Pause, RefreshCw, Clock, Activity, Wifi, WifiOff, Server, Zap } from "lucide-react";
import { useNetworkMonitoring } from '@/hooks/useNetworkMonitoring';
import { mockMachines } from '@/utils/mockMachines';
import { cn } from '@/lib/utils';

export const EnhancedMonitoringDashboard: React.FC = () => {
  const {
    monitoringStatus,
    deviceStatuses,
    startMonitoring,
    stopMonitoring,
    pollNow,
    setPollingInterval
  } = useNetworkMonitoring(mockMachines);
  
  const [selectedDeviceId, setSelectedDeviceId] = useState<string | null>(null);
  
  const supervisedMachines = mockMachines.filter(m => m.supervised);
  const deviceStatusList = Object.values(deviceStatuses);
  const reachableCount = deviceStatusList.filter(s => s.isReachable).length;
  const unreachableCount = deviceStatusList.filter(s => !s.isReachable).length;
  
  const getHealthPercentage = () => {
    if (deviceStatusList.length === 0) return 0;
    return Math.round((reachableCount / deviceStatusList.length) * 100);
  };
  
  const healthPercentage = getHealthPercentage();
  
  return (
    <div className="space-y-6 animate-fade-in">
      {/* En-tête avec statut global */}
      <Card className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-blue-950 dark:via-gray-900 dark:to-purple-950 border-0 shadow-xl">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5"></div>
        <CardHeader className="relative pb-3">
          <div className="flex justify-between items-start">
            <div className="space-y-2">
              <CardTitle className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent flex items-center gap-2">
                <Activity className="h-6 w-6 text-blue-600 animate-pulse" />
                Surveillance Réseau Avancée
              </CardTitle>
              <CardDescription className="text-base">
                {monitoringStatus.isActive 
                  ? `🟢 Surveillance active - Dernière vérification: ${monitoringStatus.lastCheck?.toLocaleTimeString() || 'Jamais'}`
                  : '🔴 Surveillance inactive - Cliquez pour démarrer'}
              </CardDescription>
            </div>
            
            <div className="flex gap-3">
              {monitoringStatus.isActive ? (
                <Button 
                  variant="outline" 
                  onClick={() => stopMonitoring()}
                  className="flex items-center gap-2 hover-scale border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Pause className="h-4 w-4" />
                  Arrêter
                </Button>
              ) : (
                <Button 
                  onClick={() => startMonitoring()}
                  className="flex items-center gap-2 hover-scale bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                >
                  <Play className="h-4 w-4" />
                  Démarrer
                </Button>
              )}
              
              <Button 
                variant="outline" 
                onClick={pollNow}
                className="flex items-center gap-2 hover-scale border-blue-200 text-blue-600 hover:bg-blue-50"
              >
                <RefreshCw className="h-4 w-4" />
                Actualiser
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="relative">
          {/* Métriques principales */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Santé Globale</p>
                  <p className="text-2xl font-bold text-blue-600">{healthPercentage}%</p>
                </div>
                <div className="relative">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center">
                    <Activity className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="absolute inset-0 rounded-full border-2 border-blue-300 animate-pulse"></div>
                </div>
              </div>
              <Progress value={healthPercentage} className="mt-2" />
            </div>
            
            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Appareils</p>
                  <p className="text-2xl font-bold text-purple-600">{supervisedMachines.length}</p>
                </div>
                <Server className="h-8 w-8 text-purple-600" />
              </div>
              <p className="text-xs text-gray-500 mt-1">sous surveillance</p>
            </div>
            
            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">En ligne</p>
                  <p className="text-2xl font-bold text-green-600">{reachableCount}</p>
                </div>
                <Wifi className="h-8 w-8 text-green-600" />
              </div>
              <p className="text-xs text-gray-500 mt-1">fonctionnels</p>
            </div>
            
            <div className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 border border-white/20">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Hors ligne</p>
                  <p className="text-2xl font-bold text-red-600">{unreachableCount}</p>
                </div>
                <WifiOff className="h-8 w-8 text-red-600" />
              </div>
              <p className="text-xs text-gray-500 mt-1">nécessitent attention</p>
            </div>
          </div>
          
          {/* Contrôles avancés */}
          <div className="flex items-center justify-between bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm rounded-xl p-4 border border-white/20">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-gray-600" />
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Intervalle de polling:</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-40">
                  <Slider
                    value={[monitoringStatus.pollingInterval]}
                    min={5}
                    max={300}
                    step={5}
                    onValueChange={(value) => setPollingInterval(value[0])}
                    disabled={!monitoringStatus.isActive}
                    className="cursor-pointer"
                  />
                </div>
                <Badge variant="outline" className="min-w-[60px] justify-center">
                  {monitoringStatus.pollingInterval}s
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Badge 
                className={cn(
                  "animate-pulse",
                  monitoringStatus.isActive 
                    ? "bg-green-500 hover:bg-green-600 text-white" 
                    : "bg-gray-500 hover:bg-gray-600 text-white"
                )}
              >
                {monitoringStatus.isActive ? "🟢 Actif" : "🔴 Inactif"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Liste des appareils avec design moderne */}
      <Card className="shadow-xl border-0 bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-orange-500" />
            État des Appareils en Temps Réel
          </CardTitle>
        </CardHeader>
        <CardContent>
          {deviceStatusList.length === 0 ? (
            <div className="text-center py-12">
              <Server className="h-16 w-16 mx-auto mb-4 text-gray-400" />
              <p className="text-gray-500 text-lg">Aucun appareil surveillé</p>
              <p className="text-gray-400 text-sm">Démarrez la surveillance pour voir les appareils</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {deviceStatusList.map((device) => {
                const machine = mockMachines.find(m => m.id === device.deviceId);
                if (!machine) return null;
                
                return (
                  <div 
                    key={device.deviceId}
                    className={cn(
                      "relative overflow-hidden rounded-xl p-4 border transition-all duration-300 hover:shadow-lg hover-scale cursor-pointer",
                      device.isReachable 
                        ? "bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 hover:border-green-300" 
                        : "bg-gradient-to-br from-red-50 to-rose-50 border-red-200 hover:border-red-300"
                    )}
                    onClick={() => setSelectedDeviceId(device.deviceId)}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {device.isReachable ? (
                          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        ) : (
                          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                        )}
                        <h3 className="font-semibold text-gray-900 dark:text-white">{machine.name}</h3>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {machine.type}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">IP:</span>
                        <span className="font-mono">{machine.ip}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Réponse:</span>
                        <span className={cn(
                          "font-medium",
                          device.lastResponseTime && device.lastResponseTime < 50 ? "text-green-600" : "text-orange-600"
                        )}>
                          {device.lastResponseTime ? `${device.lastResponseTime}ms` : 'N/A'}
                        </span>
                      </div>
                      
                      {device.metrics.cpuLoad !== undefined && (
                        <div>
                          <div className="flex justify-between text-xs mb-1">
                            <span>CPU</span>
                            <span>{Math.round(device.metrics.cpuLoad)}%</span>
                          </div>
                          <Progress value={device.metrics.cpuLoad} className="h-2" />
                        </div>
                      )}
                    </div>
                    
                    {device.errors.length > 0 && (
                      <div className="mt-3 pt-3 border-t">
                        <Badge variant="destructive" className="text-xs">
                          {device.errors.length} alertes
                        </Badge>
                      </div>
                    )}
                    
                    <div className="absolute top-2 right-2">
                      {device.isReachable ? (
                        <Wifi className="h-4 w-4 text-green-500" />
                      ) : (
                        <WifiOff className="h-4 w-4 text-red-500" />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};
