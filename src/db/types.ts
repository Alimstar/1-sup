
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
  addedBy: string;
  addedDate: Date;
  macAddress?: string;
  snmpCommunity?: string;
  snmpVersion?: '1' | '2c' | '3';
  description?: string;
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
