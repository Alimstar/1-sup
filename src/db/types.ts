
// Définition des types pour la base de données simulée
export interface DbSchema {
  machines: Machine[];
  users: User[];
}

export interface Machine {
  id: string;
  name: string;
  ip: string;
  type: 'server' | 'network' | 'endpoint' | 'security';
  location: string;
  supervised: boolean;
  added_by: string;
  added_date: Date;
  // Champs optionnels ajoutés pour la compatibilité avec MachineForm
  description?: string;
  mac_address?: string;
  snmp_community?: string;
  snmp_version?: '1' | '2c' | '3';
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  password: string;
  role: 'admin' | 'user' | 'supervisor';
  department?: string;
  isActive?: boolean;
  createdAt?: Date;
}

// Définition pour les erreurs de monitoring
export interface MonitoringError {
  severity: 'low' | 'medium' | 'high';
  message: string;
  timestamp: Date;
}

// Types pour les fonctionnalités expertes
export interface NetworkNode {
  id: string;
  label: string;
  type: 'server' | 'switch' | 'router' | 'firewall' | 'endpoint';
  status: 'online' | 'offline' | 'warning' | 'critical';
  position: { x: number; y: number };
  connections: string[];
  metrics?: {
    cpu?: number;
    memory?: number;
    bandwidth?: number;
  };
}

export interface SecurityThreat {
  id: string;
  type: 'malware' | 'intrusion' | 'ddos' | 'unauthorized_access' | 'vulnerability';
  severity: 'low' | 'medium' | 'high' | 'critical';
  source: string;
  target: string;
  description: string;
  timestamp: Date;
  status: 'active' | 'mitigated' | 'investigating';
}

export interface AnomalyData {
  id: string;
  deviceId: string;
  metric: string;
  value: number;
  expectedValue: number;
  deviation: number;
  severity: 'low' | 'medium' | 'high';
  timestamp: Date;
  aiConfidence: number;
}
