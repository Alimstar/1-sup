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
    id: 'AP-NB0P',
    name: 'Access Point-NB0P',
    ip: '98.141.189.105',
    type: 'security',
    location: 'Réseau principal',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Point d\'accès réseau principal'
  },
  {
    id: 'GW-ILRA',
    name: 'Gateway-ILRA',
    ip: '56.189.3.112',
    type: 'server',
    location: 'Salle serveur',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Passerelle principale'
  },
  {
    id: 'FW-SXX5',
    name: 'Firewall-SXX5',
    ip: '5.202.110.180',
    type: 'endpoint',
    location: 'DMZ',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Pare-feu de la zone démilitarisée'
  },
  {
    id: 'AP-LYZ4',
    name: 'Access Point-LYZ4',
    ip: '46.47.171.77',
    type: 'server',
    location: 'Étage 2',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Point d\'accès étage 2'
  },
  {
    id: 'FW-5K7D',
    name: 'Firewall-5K7D',
    ip: '34.246.4.246',
    type: 'endpoint',
    location: 'Salle sécurité',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Pare-feu secondaire'
  },
  {
    id: 'SW-BYQW',
    name: 'Switch-BYQW',
    ip: '34.183.104.53',
    type: 'network',
    location: 'Baie réseau',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Switch principal'
  },
  {
    id: 'WS-CSQG',
    name: 'Workstation-CSQG',
    ip: '255.100.249.211',
    type: 'security',
    location: 'Bureau sécurité',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Station de travail sécurité'
  },
  {
    id: 'RT-OVP5',
    name: 'Router-OVP5',
    ip: '24.85.49.206',
    type: 'server',
    location: 'Salle serveur',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Routeur principal'
  },
  {
    id: 'AP-VETZ',
    name: 'Access Point-VETZ',
    ip: '223.44.146.154',
    type: 'network',
    location: 'Étage 1',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Point d\'accès étage 1'
  },
  {
    id: 'RT-6A9B',
    name: 'Router-6A9B',
    ip: '223.134.11.235',
    type: 'security',
    location: 'DMZ',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Routeur DMZ'
  },
  {
    id: 'SV-PXDN',
    name: 'Server-PXDN',
    ip: '22.126.16.138',
    type: 'network',
    location: 'Salle serveur',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Serveur réseau'
  },
  {
    id: 'GW-ZFMY',
    name: 'Gateway-ZFMY',
    ip: '199.215.250.42',
    type: 'endpoint',
    location: 'DMZ',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Passerelle secondaire'
  },
  {
    id: 'SV-4YRB',
    name: 'Server-4YRB',
    ip: '161.2.13.108',
    type: 'network',
    location: 'Salle serveur',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Serveur applications'
  },
  {
    id: 'AP-GEPW',
    name: 'Access Point-GEPW',
    ip: '158.133.173.242',
    type: 'server',
    location: 'Étage 3',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Point d\'accès étage 3'
  },
  {
    id: 'SV-1HIP',
    name: 'Server-1HIP',
    ip: '152.232.121.114',
    type: 'endpoint',
    location: 'Salle serveur',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Serveur principal'
  },
  {
    id: 'FW-O2FI',
    name: 'Firewall-O2FI',
    ip: '152.193.50.192',
    type: 'security',
    location: 'Salle sécurité',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Pare-feu principal'
  },
  {
    id: 'WS-1YXO',
    name: 'Workstation-1YXO',
    ip: '14.245.235.249',
    type: 'network',
    location: 'Bureau admin',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Station de travail admin'
  },
  {
    id: 'SW-GXKT',
    name: 'Switch-GXKT',
    ip: '134.56.199.197',
    type: 'security',
    location: 'Baie réseau',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Switch sécurisé'
  },
  {
    id: 'SW-T2E0',
    name: 'Switch-T2E0',
    ip: '120.120.138.214',
    type: 'endpoint',
    location: 'Baie réseau',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Switch endpoints'
  },
  {
    id: 'AP-FGIK',
    name: 'Access Point-FGIK',
    ip: '111.222.333.444',
    type: 'network',
    location: 'Étage 4',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date(),
    description: 'Point d\'accès étage 4'
  }
];
