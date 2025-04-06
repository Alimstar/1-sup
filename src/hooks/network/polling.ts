
import { Machine, MonitoringError } from '@/db/types';
import { MonitoredDeviceStatus } from './types';

export function pollDeviceStatus(machine: Machine): MonitoredDeviceStatus {
  const now = new Date();
  const isReachable = Math.random() < 0.9;
  
  const responseTime = isReachable ? Math.floor(Math.random() * 100) + 1 : null;
  
  const metrics = {
    cpuLoad: isReachable ? Math.random() * 100 : undefined,
    memoryUsage: isReachable ? Math.random() * 100 : undefined,
    diskUsage: isReachable ? Math.random() * 100 : undefined,
    uptime: isReachable ? Math.floor(Math.random() * 8640000) : undefined,
    temperature: isReachable ? Math.floor(Math.random() * 40) + 20 : undefined,
    interfaceStatus: isReachable ? {
      'eth0': Math.random() > 0.1,
      'eth1': Math.random() > 0.1
    } : undefined,
    trafficIn: isReachable ? Math.random() * 100 : undefined,
    trafficOut: isReachable ? Math.random() * 100 : undefined,
  };
  
  const errors: MonitoringError[] = [];
  if (!isReachable) {
    errors.push({
      severity: 'high',
      message: 'Équipement injoignable',
      timestamp: new Date()
    });
  } else if (metrics.cpuLoad && metrics.cpuLoad > 90) {
    errors.push({
      severity: 'high',
      message: 'Utilisation CPU critique',
      timestamp: new Date()
    });
  } else if (metrics.memoryUsage && metrics.memoryUsage > 90) {
    errors.push({
      severity: 'medium',
      message: 'Mémoire critique',
      timestamp: new Date()
    });
  }
  
  return {
    deviceId: machine.id,
    isReachable,
    lastResponseTime: responseTime,
    lastChecked: now,
    metrics,
    errors
  };
}

export function pollAllDevices(machines: Machine[]): Record<string, MonitoredDeviceStatus> {
  const supervisedMachines = machines.filter(m => m.supervised);
  const deviceStatuses: Record<string, MonitoredDeviceStatus> = {};
  
  for (const machine of supervisedMachines) {
    deviceStatuses[machine.id] = pollDeviceStatus(machine);
  }
  
  return deviceStatuses;
}
