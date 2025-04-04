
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

// Données mockées pour les machines
export const mockMachines: Machine[] = [
  {
    id: 'machine1',
    name: 'Serveur-Principal',
    ip: '192.168.1.1',
    type: 'server',
    location: 'Salle serveur principale',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date('2023-01-15'),
    macAddress: '00:1A:2B:3C:4D:5E',
    snmpCommunity: 'public',
    snmpVersion: '2c',
    description: 'Serveur principal hébergeant les applications critiques'
  },
  {
    id: 'machine2',
    name: 'Routeur-Edge',
    ip: '192.168.1.254',
    type: 'network',
    location: 'Baie réseau',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date('2023-01-20'),
    macAddress: '00:1A:2B:3C:4D:5F',
    snmpCommunity: 'public',
    snmpVersion: '2c',
    description: 'Routeur principal connectant le réseau local à Internet'
  },
  {
    id: 'machine3',
    name: 'Firewall-DMZ',
    ip: '192.168.2.1',
    type: 'security',
    location: 'DMZ',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date('2023-02-05'),
    snmpCommunity: 'private',
    snmpVersion: '3',
    description: 'Firewall protégeant la zone démilitarisée'
  },
  {
    id: 'machine4',
    name: 'PC-Comptabilité',
    ip: '192.168.3.45',
    type: 'endpoint',
    location: 'Bureau comptabilité',
    supervised: false,
    addedBy: 'user2',
    addedDate: new Date('2023-03-10'),
    description: 'Poste de travail du service comptabilité'
  },
  {
    id: 'machine5',
    name: 'Serveur-Backup',
    ip: '192.168.1.2',
    type: 'server',
    location: 'Salle serveur secondaire',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date('2023-02-10'),
    macAddress: '00:1A:2B:3C:4D:6E',
    snmpCommunity: 'public',
    snmpVersion: '2c',
    description: 'Serveur de sauvegarde et d\'archivage'
  },
  {
    id: 'machine6',
    name: 'Switch-Principal',
    ip: '192.168.1.253',
    type: 'network',
    location: 'Baie réseau',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date('2023-01-25'),
    macAddress: '00:1A:2B:3C:4D:7F',
    snmpCommunity: 'public',
    snmpVersion: '2c',
    description: 'Switch principal pour le cœur du réseau'
  }
];
