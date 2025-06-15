
import { Monitor, Router, Server, Shield } from 'lucide-react';
import { NetworkNode } from './types';

export const getNodeIcon = (type: string) => {
  switch (type) {
    case 'server': return Server;
    case 'router': return Router;
    case 'switch': return Router;
    case 'firewall': return Shield;
    case 'endpoint': return Monitor;
    default: return Monitor;
  }
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case 'online': return '#22c55e';
    case 'warning': return '#f59e0b';
    case 'offline': return '#ef4444';
    default: return '#6b7280';
  }
};

export const getConnectionColor = (from: NetworkNode, to: NetworkNode) => {
  if (from.status === 'offline' || to.status === 'offline') return '#ef4444';
  if (from.status === 'warning' || to.status === 'warning') return '#f59e0b';
  return '#22c55e';
};
