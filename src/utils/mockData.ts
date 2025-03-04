
import { faker } from '@faker-js/faker';

// Types
export type DeviceStatus = 'online' | 'offline' | 'warning';
export type AlertSeverity = 'low' | 'medium' | 'high';

export interface Device {
  id: string;
  name: string;
  ip: string;
  type: string;
  status: DeviceStatus;
  lastSeen: Date;
  responseTime: number;
  cpu: number;
  memory: number;
  disk: number;
  traffic: number;
}

export interface Alert {
  id: string;
  deviceId: string;
  deviceName: string;
  message: string;
  severity: AlertSeverity;
  timestamp: Date;
  acknowledged: boolean;
}

export interface PredictionData {
  deviceId: string;
  deviceName: string;
  failureProbability: number;
  estimatedTimeToFailure: number | null; // in hours, null if not predicted
  criticalMetrics: string[];
  recommendation: string;
}

export interface NetworkMetrics {
  timestamp: Date;
  bandwidth: number; // Mbps
  latency: number; // ms
  packetLoss: number; // percentage
  activeConnections: number;
  totalTraffic: number; // GB
}

// Generate random devices
const generateDevices = (count: number): Device[] => {
  return Array.from({ length: count }, () => {
    const status = faker.helpers.arrayElement(['online', 'online', 'online', 'online', 'warning', 'offline']) as DeviceStatus;
    const responseTime = status === 'online' 
      ? faker.number.int({ min: 5, max: 20 }) 
      : status === 'warning' 
        ? faker.number.int({ min: 40, max: 100 }) 
        : faker.number.int({ min: 200, max: 1000 });
    
    const cpu = status === 'online' 
      ? faker.number.int({ min: 5, max: 40 }) 
      : status === 'warning' 
        ? faker.number.int({ min: 70, max: 95 }) 
        : faker.number.int({ min: 0, max: 100 });
    
    const memory = status === 'online' 
      ? faker.number.int({ min: 10, max: 50 }) 
      : status === 'warning' 
        ? faker.number.int({ min: 75, max: 95 }) 
        : faker.number.int({ min: 0, max: 100 });
    
    const disk = status === 'online' 
      ? faker.number.int({ min: 20, max: 60 }) 
      : status === 'warning' 
        ? faker.number.int({ min: 85, max: 98 }) 
        : faker.number.int({ min: 0, max: 100 });
    
    return {
      id: faker.string.uuid(),
      name: faker.helpers.arrayElement([
        'Router', 'Switch', 'Firewall', 'Server', 'Gateway', 'Access Point', 'Workstation'
      ]) + '-' + faker.string.alphanumeric(4).toUpperCase(),
      ip: faker.internet.ipv4(),
      type: faker.helpers.arrayElement(['network', 'server', 'endpoint', 'security']),
      status,
      lastSeen: status === 'offline' 
        ? faker.date.recent({ days: 3 }) 
        : new Date(),
      responseTime,
      cpu,
      memory,
      disk,
      traffic: faker.number.int({ min: 1, max: 1000 }),
    };
  });
};

// Generate random alerts
const generateAlerts = (devices: Device[]): Alert[] => {
  const alertsCount = faker.number.int({ min: 5, max: 15 });
  
  return Array.from({ length: alertsCount }, () => {
    const device = faker.helpers.arrayElement(devices);
    const severity = device.status === 'offline' 
      ? 'high' 
      : device.status === 'warning' 
        ? faker.helpers.arrayElement(['medium', 'high']) as AlertSeverity
        : faker.helpers.arrayElement(['low', 'medium']) as AlertSeverity;
    
    const messages = {
      high: [
        `${device.name} is unreachable`,
        `Critical CPU usage on ${device.name}`,
        `Memory exhaustion on ${device.name}`,
        `Disk space critically low on ${device.name}`,
        `Network interface down on ${device.name}`
      ],
      medium: [
        `High latency detected on ${device.name}`,
        `Unusual traffic pattern on ${device.name}`,
        `CPU usage warning on ${device.name}`,
        `Memory usage above threshold on ${device.name}`,
        `Multiple connection failures on ${device.name}`
      ],
      low: [
        `Packet loss detected on ${device.name}`,
        `Intermittent connection issues on ${device.name}`,
        `System clock drift on ${device.name}`,
        `Non-critical service restarted on ${device.name}`,
        `Minor configuration issue on ${device.name}`
      ]
    };
    
    return {
      id: faker.string.uuid(),
      deviceId: device.id,
      deviceName: device.name,
      message: faker.helpers.arrayElement(messages[severity]),
      severity,
      timestamp: faker.date.recent({ days: 1 }),
      acknowledged: faker.datatype.boolean(),
    };
  });
};

// Generate prediction data
const generatePredictions = (devices: Device[]): PredictionData[] => {
  return devices
    .filter(device => device.status !== 'offline')
    .map(device => {
      const baseFailureProbability = device.status === 'warning' 
        ? faker.number.int({ min: 40, max: 85 }) 
        : faker.number.int({ min: 1, max: 25 });
      
      const failureProbability = device.cpu > 80 || device.memory > 90 || device.disk > 90
        ? baseFailureProbability + 15
        : baseFailureProbability;
      
      const criticalMetrics = [];
      if (device.cpu > 75) criticalMetrics.push('High CPU usage');
      if (device.memory > 80) criticalMetrics.push('Memory pressure');
      if (device.disk > 85) criticalMetrics.push('Disk space');
      if (device.responseTime > 50) criticalMetrics.push('Latency');
      
      const estimatedTimeToFailure = failureProbability > 60 
        ? faker.number.int({ min: 1, max: 48 }) 
        : null;
      
      const recommendations = [
        'Schedule maintenance',
        'Increase monitoring frequency',
        'Check hardware health',
        'Review recent configuration changes',
        'Analyze traffic patterns',
        'Restart services',
        'Clear cache',
        'Apply system updates',
        'Scale resources',
        'Load balance traffic'
      ];
      
      return {
        deviceId: device.id,
        deviceName: device.name,
        failureProbability,
        estimatedTimeToFailure,
        criticalMetrics: criticalMetrics.length ? criticalMetrics : ['None'],
        recommendation: criticalMetrics.length 
          ? faker.helpers.arrayElement(recommendations) 
          : 'No action needed'
      };
    });
};

// Generate network metrics over time
const generateNetworkMetricsHistory = (hours: number): NetworkMetrics[] => {
  return Array.from({ length: hours }, (_, i) => {
    const baseDate = new Date();
    baseDate.setHours(baseDate.getHours() - (hours - i));
    
    // Add some variation to make charts interesting
    const timeOfDay = baseDate.getHours();
    const isBusinessHours = timeOfDay >= 9 && timeOfDay <= 17;
    const trafficMultiplier = isBusinessHours ? faker.number.float({ min: 0.8, max: 1.2 }) : faker.number.float({ min: 0.2, max: 0.6 });
    
    return {
      timestamp: new Date(baseDate),
      bandwidth: 1000 * trafficMultiplier + faker.number.float({ min: -50, max: 50 }),
      latency: 15 + (isBusinessHours ? faker.number.float({ min: 1, max: 10 }) : faker.number.float({ min: 0, max: 5 })),
      packetLoss: faker.number.float({ min: 0, max: isBusinessHours ? 2 : 0.5 }),
      activeConnections: Math.floor(200 * trafficMultiplier + faker.number.int({ min: -20, max: 20 })),
      totalTraffic: 50 * trafficMultiplier + faker.number.float({ min: -5, max: 5 }),
    };
  });
};

// Create mock network status
export const createMockNetworkStatus = () => {
  const totalDevices = faker.number.int({ min: 15, max: 25 });
  const devices = generateDevices(totalDevices);
  
  const onlineCount = devices.filter(d => d.status === 'online').length;
  const warningCount = devices.filter(d => d.status === 'warning').length;
  const offlineCount = devices.filter(d => d.status === 'offline').length;
  
  const alerts = generateAlerts(devices);
  const highPriorityAlerts = alerts.filter(a => a.severity === 'high').length;
  const mediumPriorityAlerts = alerts.filter(a => a.severity === 'medium').length;
  const lowPriorityAlerts = alerts.filter(a => a.severity === 'low').length;
  
  const predictions = generatePredictions(devices);
  const devicesAtRisk = predictions.filter(p => p.failureProbability > 50).length;
  
  const metricsHistory = generateNetworkMetricsHistory(24);
  const currentMetrics = metricsHistory[metricsHistory.length - 1];
  
  // Calculate network health percentage
  const networkHealth = Math.round(
    ((onlineCount * 100) + (warningCount * 50)) / (onlineCount + warningCount + offlineCount)
  );
  
  return {
    devices,
    deviceSummary: {
      total: totalDevices,
      online: onlineCount,
      warning: warningCount,
      offline: offlineCount,
    },
    alerts,
    alertSummary: {
      total: alerts.length,
      high: highPriorityAlerts,
      medium: mediumPriorityAlerts,
      low: lowPriorityAlerts,
      unacknowledged: alerts.filter(a => !a.acknowledged).length,
    },
    predictions,
    predictionSummary: {
      devicesMonitored: predictions.length,
      devicesAtRisk,
      averageFailureProbability: Math.round(
        predictions.reduce((sum, p) => sum + p.failureProbability, 0) / predictions.length
      ),
    },
    metricsHistory,
    currentMetrics,
    networkHealth,
    timestamp: new Date(),
  };
};

// Get a fresh copy of data
export const refreshMockData = () => createMockNetworkStatus();

// Initial data load
export const mockNetworkData = createMockNetworkStatus();
