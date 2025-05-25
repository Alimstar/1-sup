
import { toast } from '@/hooks/use-toast';
import { MonitoredDeviceStatus } from './types';
import { NetworkMonitoringStatus } from './types';
import notificationService from '@/services/notificationService';

export function notifyPollingComplete(deviceStatuses: Record<string, MonitoredDeviceStatus>, monitoringStatus: NetworkMonitoringStatus): void {
  if (monitoringStatus.isActive) {
    const deviceList = Object.values(deviceStatuses);
    const reachableCount = deviceList.filter(s => s.isReachable).length;
    const unreachableCount = deviceList.length - reachableCount;
    
    toast({
      title: "Surveillance réseau",
      description: `${reachableCount}/${deviceList.length} appareils joignables`,
      duration: 3000,
    });
    
    // Ajouter une notification si des appareils sont injoignables
    if (unreachableCount > 0) {
      notificationService.addNotification({
        title: 'Alerte réseau',
        message: `${unreachableCount} appareil(s) injoignable(s) détecté(s)`,
        type: 'warning',
        source: 'network'
      });
      
      // Traiter chaque appareil injoignable
      deviceList
        .filter(device => !device.isReachable)
        .forEach(device => {
          // Ajouter des erreurs de monitoring pour chaque appareil injoignable
          const deviceName = device.deviceId;
          notificationService.processMonitoringErrors([{
            severity: 'high',
            message: `Appareil ${deviceName} injoignable`,
            timestamp: new Date()
          }], deviceName);
        });
    }
  }
}

export function notifyMonitoringStarted(interval: number): void {
  toast({
    title: "Surveillance réseau activée",
    description: `Intervalle de polling: ${interval} secondes`,
    duration: 3000,
  });
  
  notificationService.addNotification({
    title: 'Surveillance réseau',
    message: `Surveillance activée avec un intervalle de ${interval} secondes`,
    type: 'info',
    source: 'network'
  });
}

export function notifyMonitoringStopped(): void {
  toast({
    title: "Surveillance réseau désactivée",
    description: "Le monitoring a été arrêté",
    duration: 3000,
  });
  
  notificationService.addNotification({
    title: 'Surveillance réseau',
    message: 'Surveillance désactivée',
    type: 'info',
    source: 'network'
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
  
  notificationService.addNotification({
    title: 'Configuration invalide',
    message: "L'intervalle minimum de polling est de 5 secondes",
    type: 'error',
    source: 'network'
  });
}

export function notifyIntervalUpdated(interval: number): void {
  toast({
    title: "Intervalle de polling mis à jour",
    description: `Nouvel intervalle: ${interval} secondes`,
    duration: 3000,
  });
  
  notificationService.addNotification({
    title: 'Configuration mise à jour',
    message: `Intervalle de polling défini à ${interval} secondes`,
    type: 'info',
    source: 'network'
  });
}
