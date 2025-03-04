
import React, { useState, useEffect } from 'react';
import { mockNetworkData, refreshMockData } from '@/utils/mockData';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = ['#3b82f6', '#f59e0b', '#ef4444'];

const NetworkMetrics = () => {
  const [networkData, setNetworkData] = useState(mockNetworkData);
  const [refreshCount, setRefreshCount] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setNetworkData(refreshMockData());
      setRefreshCount(prev => prev + 1);
    }, 30000);
    
    return () => clearInterval(timer);
  }, []);
  
  const deviceData = [
    { name: 'En ligne', value: networkData.deviceSummary.online, color: COLORS[0] },
    { name: 'Avertissement', value: networkData.deviceSummary.warning, color: COLORS[1] },
    { name: 'Hors ligne', value: networkData.deviceSummary.offline, color: COLORS[2] }
  ];
  
  const alertData = [
    { name: 'Basse', value: networkData.alertSummary.low, color: COLORS[0] },
    { name: 'Moyenne', value: networkData.alertSummary.medium, color: COLORS[1] },
    { name: 'Haute', value: networkData.alertSummary.high, color: COLORS[2] }
  ];
  
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card p-2 shadow-md">
          <p className="text-xs font-medium">{`${payload[0].name} : ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };
  
  return (
    <div className="glass-card p-5 animate-fade-in-up">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium">Métriques Réseau</h2>
        <button 
          onClick={() => {
            setNetworkData(refreshMockData());
            setRefreshCount(prev => prev + 1);
          }}
          className="p-1 rounded hover:bg-gray-100 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-3 text-center">État des Appareils</h3>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={deviceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={1}
                  dataKey="value"
                  animationDuration={500}
                >
                  {deviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  formatter={(value, entry, index) => (
                    <span className="text-xs" style={{ color: deviceData[index].color }}>
                      {value} ({deviceData[index].value})
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <div className="text-xs text-gray-500 mb-1">Total</div>
              <div className="text-lg font-semibold">{networkData.deviceSummary.total}</div>
            </div>
            <div className="bg-blue-50 rounded-lg p-3 text-center">
              <div className="text-xs text-blue-500 mb-1">En ligne</div>
              <div className="text-lg font-semibold">{networkData.deviceSummary.online}</div>
            </div>
            <div className="bg-danger/10 rounded-lg p-3 text-center">
              <div className="text-xs text-danger mb-1">Problèmes</div>
              <div className="text-lg font-semibold">{networkData.deviceSummary.warning + networkData.deviceSummary.offline}</div>
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-sm font-medium text-gray-500 mb-3 text-center">Alertes par Sévérité</h3>
          <div className="h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={alertData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={1}
                  dataKey="value"
                  animationDuration={500}
                >
                  {alertData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend 
                  verticalAlign="bottom" 
                  height={36}
                  formatter={(value, entry, index) => (
                    <span className="text-xs" style={{ color: alertData[index].color }}>
                      {value} ({alertData[index].value})
                    </span>
                  )}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          
          <div className="grid grid-cols-3 gap-2 mt-4">
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <div className="text-xs text-gray-500 mb-1">Total</div>
              <div className="text-lg font-semibold">{networkData.alertSummary.total}</div>
            </div>
            <div className="bg-warning/10 rounded-lg p-3 text-center">
              <div className="text-xs text-warning mb-1">Non ack.</div>
              <div className="text-lg font-semibold">{networkData.alertSummary.unacknowledged}</div>
            </div>
            <div className="bg-danger/10 rounded-lg p-3 text-center">
              <div className="text-xs text-danger mb-1">Critiques</div>
              <div className="text-lg font-semibold">{networkData.alertSummary.high}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkMetrics;
