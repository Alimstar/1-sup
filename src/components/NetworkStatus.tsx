
import React, { useEffect, useState } from 'react';
import { mockNetworkData, refreshMockData } from '@/utils/mockData';
import { cn } from '@/lib/utils';

const NetworkStatus = () => {
  const [networkData, setNetworkData] = useState(mockNetworkData);
  const [refreshCount, setRefreshCount] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setNetworkData(refreshMockData());
      setRefreshCount(prev => prev + 1);
    }, 30000);
    
    return () => clearInterval(timer);
  }, []);
  
  const getHealthColor = (health: number) => {
    if (health >= 90) return 'text-success';
    if (health >= 70) return 'text-blue-500';
    if (health >= 50) return 'text-warning';
    return 'text-danger';
  };
  
  const getHealthGradient = (health: number) => {
    if (health >= 90) return 'from-success/20 to-success/10';
    if (health >= 70) return 'from-blue-500/20 to-blue-500/10';
    if (health >= 50) return 'from-warning/20 to-warning/10';
    return 'from-danger/20 to-danger/10';
  };
  
  return (
    <div className="glass-card p-5 animate-fade-in-down">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium">État du Réseau</h2>
        <div className="text-xs text-gray-500">
          Dernière actualisation: {networkData.timestamp.toLocaleTimeString()}
          <button 
            onClick={() => {
              setNetworkData(refreshMockData());
              setRefreshCount(prev => prev + 1);
            }}
            className="ml-2 p-1 rounded hover:bg-gray-100 transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
            </svg>
          </button>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row gap-6">
        <div className="flex-1">
          <div className="flex flex-col items-center">
            <div className={cn(
              "relative h-36 w-36 rounded-full flex items-center justify-center",
              "before:absolute before:h-32 before:w-32 before:rounded-full before:bg-gradient-to-b",
              `before:${getHealthGradient(networkData.networkHealth)}`,
              "after:absolute after:h-24 after:w-24 after:rounded-full after:bg-white"
            )}>
              <div className="relative z-10 flex flex-col items-center">
                <div className={cn("text-3xl font-bold", getHealthColor(networkData.networkHealth))}>
                  {networkData.networkHealth}%
                </div>
                <div className="text-xs text-gray-500">Santé Réseau</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4 w-full">
              <div className="text-center">
                <div className="text-xl font-semibold text-blue-500">{networkData.deviceSummary.online}</div>
                <div className="text-xs text-gray-500">En ligne</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold text-warning">{networkData.deviceSummary.warning}</div>
                <div className="text-xs text-gray-500">Avertissement</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-semibold text-danger">{networkData.deviceSummary.offline}</div>
                <div className="text-xs text-gray-500">Hors ligne</div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div className="mb-3">
              <span className="text-sm text-gray-500">Trafic réseau actuel</span>
              <div className="flex items-end gap-1">
                <span className="text-2xl font-semibold">{networkData.currentMetrics.bandwidth.toFixed(1)}</span>
                <span className="text-sm text-gray-500">Mbps</span>
              </div>
            </div>
            
            <div className="mb-3">
              <span className="text-sm text-gray-500">Latence</span>
              <div className="flex items-end gap-1">
                <span className="text-2xl font-semibold">{networkData.currentMetrics.latency.toFixed(1)}</span>
                <span className="text-sm text-gray-500">ms</span>
              </div>
            </div>
            
            <div className="mb-3">
              <span className="text-sm text-gray-500">Perte de paquets</span>
              <div className="flex items-end gap-1">
                <span className="text-2xl font-semibold">{networkData.currentMetrics.packetLoss.toFixed(2)}</span>
                <span className="text-sm text-gray-500">%</span>
              </div>
            </div>
          </div>
          
          <div className="mt-3">
            <div className="flex justify-between text-xs text-gray-500 mb-1">
              <span>Alertes</span>
              <span>{networkData.alertSummary.total} totales</span>
            </div>
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
              <div className="flex h-full">
                <div 
                  className="bg-danger" 
                  style={{width: `${networkData.alertSummary.high / networkData.alertSummary.total * 100}%`}}
                />
                <div 
                  className="bg-warning" 
                  style={{width: `${networkData.alertSummary.medium / networkData.alertSummary.total * 100}%`}}
                />
                <div 
                  className="bg-blue-400" 
                  style={{width: `${networkData.alertSummary.low / networkData.alertSummary.total * 100}%`}}
                />
              </div>
            </div>
            <div className="flex justify-between text-xs mt-1">
              <span className="text-danger">{networkData.alertSummary.high} critiques</span>
              <span className="text-warning">{networkData.alertSummary.medium} moyennes</span>
              <span className="text-blue-400">{networkData.alertSummary.low} mineures</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkStatus;
