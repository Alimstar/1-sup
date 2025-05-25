
import { MonitoringError } from '@/db/types';

export interface NetworkMonitoringStatus {
  isActive: boolean;
  lastCheck: Date | null;
  errors: string[];
  pollingInterval: number; // in seconds
}

export interface MonitoredDeviceStatus {
  deviceId: string;
  isReachable: boolean;
  lastResponseTime: number | null; // in ms
  lastChecked: Date | null;
  metrics: {
    cpuLoad?: number;
    memoryUsage?: number;
    diskUsage?: number;
    uptime?: number;
    temperature?: number;
    interfaceStatus?: Record<string, boolean>;
    trafficIn?: number;
    trafficOut?: number;
  };
  errors: MonitoringError[];
}
