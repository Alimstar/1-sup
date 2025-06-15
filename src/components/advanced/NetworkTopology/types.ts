
export interface NetworkNode {
  id: string;
  name: string;
  type: 'server' | 'router' | 'switch' | 'firewall' | 'endpoint';
  x: number;
  y: number;
  status: 'online' | 'warning' | 'offline';
  ip: string;
  connections: string[];
  metrics?: {
    cpu?: number;
    memory?: number;
    latency?: number;
  };
}

export interface NetworkConnection {
  from: string;
  to: string;
  bandwidth: number;
  utilization: number;
  status: 'active' | 'slow' | 'error';
}

export interface ViewBox {
  x: number;
  y: number;
  width: number;
  height: number;
}
