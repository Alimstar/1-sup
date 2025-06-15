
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
  added_by: string; // Changé pour correspondre à Supabase
  added_date: Date;
  // Champs optionnels ajoutés pour la compatibilité avec MachineForm
  description?: string;
  mac_address?: string; // Changé pour correspondre à Supabase
  snmp_community?: string; // Changé pour correspondre à Supabase
  snmp_version?: '1' | '2c' | '3'; // Changé pour correspondre à Supabase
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
