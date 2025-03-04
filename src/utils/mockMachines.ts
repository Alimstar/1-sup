
export interface Machine {
  id: string;
  name: string;
  ip: string;
  type: 'server' | 'network' | 'endpoint' | 'security';
  location: string;
  supervised: boolean;
  addedBy: string;
  addedDate: Date;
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
    addedDate: new Date('2023-01-15')
  },
  {
    id: 'machine2',
    name: 'Routeur-Edge',
    ip: '192.168.1.254',
    type: 'network',
    location: 'Baie réseau',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date('2023-01-20')
  },
  {
    id: 'machine3',
    name: 'Firewall-DMZ',
    ip: '192.168.2.1',
    type: 'security',
    location: 'DMZ',
    supervised: true,
    addedBy: 'admin1',
    addedDate: new Date('2023-02-05')
  },
  {
    id: 'machine4',
    name: 'PC-Comptabilité',
    ip: '192.168.3.45',
    type: 'endpoint',
    location: 'Bureau comptabilité',
    supervised: false,
    addedBy: 'user2',
    addedDate: new Date('2023-03-10')
  }
];
