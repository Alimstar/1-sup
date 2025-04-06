
import { toast } from '@/hooks/use-toast';
import { MonitoredDeviceStatus } from './types';
import { NetworkMonitoringStatus } from './types';

export function notifyPollingComplete(deviceStatuses: Record<string, MonitoredDeviceStatus>, monitoringStatus: NetworkMonitoringStatus): void {
  if (monitoringStatus.isActive) {
    const deviceList = Object.values(deviceStatuses);
    
    toast({
      title: "Surveillance réseau",
      description: `${deviceList.filter(s => s.isReachable).length}/${deviceList.length} appareils joignables`,
      duration: 3000,
    });
  }
}

export function notifyMonitoringStarted(interval: number): void {
  toast({
    title: "Surveillance réseau activée",
    description: `Intervalle de polling: ${interval} secondes`,
    duration: 3000,
  });
}

export function notifyMonitoringStopped(): void {
  toast({
    title: "Surveillance réseau désactivée",
    description: "Le monitoring a été arrêté",
    duration: 3000,
  });
}

export function notifyPollingStarted(): void {
  toast({
    title: "Surveillance réseau",
    description: "Vérification immédiate en cours...",
    duration: 2000,
  });
}

export function notifyIntervalInvalid(): void {
  toast({
    title: "Intervalle non valide",
    description: "L'intervalle minimum est de 5 secondes",
    variant: "destructive",
    duration: 3000,
  });
}

export function notifyIntervalUpdated(interval: number): void {
  toast({
    title: "Intervalle de polling mis à jour",
    description: `Nouvel intervalle: ${interval} secondes`,
    duration: 3000,
  });
}
