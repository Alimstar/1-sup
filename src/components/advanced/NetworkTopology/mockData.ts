
import { NetworkNode } from './types';

export const mockNodes: NetworkNode[] = [
  {
    id: 'firewall_1',
    name: 'Firewall Principal',
    type: 'firewall',
    x: 400,
    y: 100,
    status: 'online',
    ip: '192.168.1.1',
    connections: ['router_1', 'router_2'],
    metrics: { cpu: 15, memory: 45 }
  },
  {
    id: 'router_1',
    name: 'Routeur Core',
    type: 'router',
    x: 200,
    y: 250,
    status: 'online',
    ip: '192.168.1.10',
    connections: ['switch_1', 'switch_2'],
    metrics: { cpu: 35, memory: 60, latency: 12 }
  },
  {
    id: 'router_2',
    name: 'Routeur DMZ',
    type: 'router',
    x: 600,
    y: 250,
    status: 'warning',
    ip: '192.168.2.10',
    connections: ['server_1', 'server_2'],
    metrics: { cpu: 78, memory: 85, latency: 45 }
  },
  {
    id: 'switch_1',
    name: 'Switch Bureau',
    type: 'switch',
    x: 100,
    y: 400,
    status: 'online',
    ip: '192.168.1.20',
    connections: ['endpoint_1', 'endpoint_2'],
    metrics: { cpu: 25, memory: 40 }
  },
  {
    id: 'switch_2',
    name: 'Switch Serveurs',
    type: 'switch',
    x: 300,
    y: 400,
    status: 'online',
    ip: '192.168.1.21',
    connections: ['server_3'],
    metrics: { cpu: 20, memory: 35 }
  },
  {
    id: 'server_1',
    name: 'Serveur Web',
    type: 'server',
    x: 500,
    y: 400,
    status: 'online',
    ip: '192.168.2.100',
    connections: [],
    metrics: { cpu: 45, memory: 70, latency: 8 }
  },
  {
    id: 'server_2',
    name: 'Serveur DB',
    type: 'server',
    x: 700,
    y: 400,
    status: 'warning',
    ip: '192.168.2.101',
    connections: [],
    metrics: { cpu: 89, memory: 95, latency: 15 }
  },
  {
    id: 'server_3',
    name: 'Serveur Fichiers',
    type: 'server',
    x: 300,
    y: 550,
    status: 'online',
    ip: '192.168.1.100',
    connections: [],
    metrics: { cpu: 30, memory: 50, latency: 5 }
  },
  {
    id: 'endpoint_1',
    name: 'Poste Admin',
    type: 'endpoint',
    x: 50,
    y: 550,
    status: 'online',
    ip: '192.168.1.50',
    connections: [],
    metrics: { cpu: 15, memory: 30 }
  },
  {
    id: 'endpoint_2',
    name: 'Poste Utilisateur',
    type: 'endpoint',
    x: 150,
    y: 550,
    status: 'offline',
    ip: '192.168.1.51',
    connections: [],
    metrics: { cpu: 0, memory: 0 }
  }
];
