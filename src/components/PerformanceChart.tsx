
import React, { useEffect, useMemo, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { mockNetworkData, refreshMockData } from '@/utils/mockData';

const formatTime = (date: Date) => {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 shadow-md">
        <p className="text-xs font-medium">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={`item-${index}`} style={{ color: entry.color }} className="text-xs">
            {entry.name}: {entry.value.toFixed(2)} {entry.unit}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const MetricSelector = ({ 
  options, 
  selected, 
  onChange 
}: { 
  options: { value: string; label: string; color: string; unit: string }[]; 
  selected: string[]; 
  onChange: (selected: string[]) => void;
}) => {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option.value}
          className={`
            text-xs px-3 py-1 rounded-full transition-all duration-300
            ${selected.includes(option.value) 
              ? `bg-${option.color}/20 text-${option.color} ring-1 ring-${option.color}/50` 
              : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}
          `}
          onClick={() => {
            if (selected.includes(option.value)) {
              onChange(selected.filter(item => item !== option.value));
            } else {
              onChange([...selected, option.value]);
            }
          }}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};

const PerformanceChart = () => {
  const [networkData, setNetworkData] = useState(mockNetworkData);
  const [refreshCount, setRefreshCount] = useState(0);
  const [metricView, setMetricView] = useState<'bandwidth' | 'system'>('bandwidth');
  const [selectedMetrics, setSelectedMetrics] = useState<string[]>(['bandwidth', 'latency']);
  
  useEffect(() => {
    const timer = setInterval(() => {
      setNetworkData(refreshMockData());
      setRefreshCount(prev => prev + 1);
    }, 30000);
    
    return () => clearInterval(timer);
  }, []);
  
  const chartData = useMemo(() => {
    return networkData.metricsHistory.map(metric => ({
      ...metric,
      time: formatTime(metric.timestamp),
    }));
  }, [networkData.metricsHistory]);
  
  const networkMetricOptions = [
    { value: 'bandwidth', label: 'Bande passante', color: 'blue-500', unit: 'Mbps' },
    { value: 'latency', label: 'Latence', color: 'orange-500', unit: 'ms' },
    { value: 'packetLoss', label: 'Perte de paquets', color: 'red-500', unit: '%' },
    { value: 'activeConnections', label: 'Connexions actives', color: 'purple-500', unit: '' },
  ];
  
  const systemMetricOptions = [
    { value: 'cpu', label: 'CPU', color: 'green-500', unit: '%' },
    { value: 'memory', label: 'Mémoire', color: 'amber-500', unit: '%' },
    { value: 'disk', label: 'Disque', color: 'cyan-500', unit: '%' },
    { value: 'traffic', label: 'Trafic', color: 'indigo-500', unit: 'MB/s' },
  ];
  
  const getMetricOptions = () => {
    return metricView === 'bandwidth' ? networkMetricOptions : systemMetricOptions;
  };
  
  return (
    <div className="glass-card p-5 animate-fade-in-up">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium">Performance Réseau</h2>
        <div className="flex items-center">
          <div className="mr-4">
            <button
              className={`text-xs px-3 py-1 rounded-full mr-2 ${metricView === 'bandwidth' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}
              onClick={() => {
                setMetricView('bandwidth');
                setSelectedMetrics(['bandwidth', 'latency']);
              }}
            >
              Réseau
            </button>
            <button
              className={`text-xs px-3 py-1 rounded-full ${metricView === 'system' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}
              onClick={() => {
                setMetricView('system');
                setSelectedMetrics(['cpu', 'memory']);
              }}
            >
              Système
            </button>
          </div>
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
      </div>
      
      <div className="mb-4">
        <MetricSelector 
          options={getMetricOptions()}
          selected={selectedMetrics}
          onChange={setSelectedMetrics}
        />
      </div>
      
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <defs>
              {networkMetricOptions.map((metric) => (
                <linearGradient key={metric.value} id={`gradient-${metric.value}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={metric.color === 'blue-500' ? '#3b82f6' : 
                      metric.color === 'orange-500' ? '#f97316' : 
                      metric.color === 'red-500' ? '#ef4444' : 
                      metric.color === 'purple-500' ? '#8b5cf6' : '#3b82f6'} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={metric.color === 'blue-500' ? '#3b82f6' : 
                      metric.color === 'orange-500' ? '#f97316' : 
                      metric.color === 'red-500' ? '#ef4444' : 
                      metric.color === 'purple-500' ? '#8b5cf6' : '#3b82f6'} stopOpacity={0}/>
                </linearGradient>
              ))}
              {systemMetricOptions.map((metric) => (
                <linearGradient key={metric.value} id={`gradient-${metric.value}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={metric.color === 'green-500' ? '#22c55e' : 
                      metric.color === 'amber-500' ? '#f59e0b' : 
                      metric.color === 'cyan-500' ? '#06b6d4' : 
                      metric.color === 'indigo-500' ? '#6366f1' : '#3b82f6'} stopOpacity={0.3}/>
                  <stop offset="95%" stopColor={metric.color === 'green-500' ? '#22c55e' : 
                      metric.color === 'amber-500' ? '#f59e0b' : 
                      metric.color === 'cyan-500' ? '#06b6d4' : 
                      metric.color === 'indigo-500' ? '#6366f1' : '#3b82f6'} stopOpacity={0}/>
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis 
              dataKey="time" 
              tick={{ fontSize: 10 }} 
              tickLine={false}
              axisLine={{ stroke: '#e5e7eb' }}
            />
            <YAxis 
              tick={{ fontSize: 10 }} 
              tickLine={false}
              axisLine={{ stroke: '#e5e7eb' }}
              width={25}
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            
            {metricView === 'bandwidth' && (
              <>
                {selectedMetrics.includes('bandwidth') && (
                  <Area 
                    type="monotone" 
                    dataKey="bandwidth" 
                    name="Bande passante" 
                    stroke="#3b82f6" 
                    fillOpacity={1}
                    fill="url(#gradient-bandwidth)"
                    unit="Mbps"
                  />
                )}
                {selectedMetrics.includes('latency') && (
                  <Area 
                    type="monotone" 
                    dataKey="latency" 
                    name="Latence" 
                    stroke="#f97316" 
                    fillOpacity={1}
                    fill="url(#gradient-latency)"
                    unit="ms"
                  />
                )}
                {selectedMetrics.includes('packetLoss') && (
                  <Area 
                    type="monotone" 
                    dataKey="packetLoss" 
                    name="Perte de paquets" 
                    stroke="#ef4444" 
                    fillOpacity={1}
                    fill="url(#gradient-packetLoss)"
                    unit="%"
                  />
                )}
                {selectedMetrics.includes('activeConnections') && (
                  <Area 
                    type="monotone" 
                    dataKey="activeConnections" 
                    name="Connexions actives" 
                    stroke="#8b5cf6" 
                    fillOpacity={1}
                    fill="url(#gradient-activeConnections)"
                  />
                )}
              </>
            )}
            
            {metricView === 'system' && networkData.devices.length > 0 && (
              <>
                {selectedMetrics.includes('cpu') && (
                  <Area 
                    type="monotone" 
                    dataKey={`devices[0].cpu`}
                    name="CPU" 
                    stroke="#22c55e" 
                    fillOpacity={1}
                    fill="url(#gradient-cpu)"
                    unit="%"
                  />
                )}
                {selectedMetrics.includes('memory') && (
                  <Area 
                    type="monotone" 
                    dataKey={`devices[0].memory`}
                    name="Mémoire" 
                    stroke="#f59e0b" 
                    fillOpacity={1}
                    fill="url(#gradient-memory)"
                    unit="%"
                  />
                )}
                {selectedMetrics.includes('disk') && (
                  <Area 
                    type="monotone" 
                    dataKey={`devices[0].disk`}
                    name="Disque" 
                    stroke="#06b6d4" 
                    fillOpacity={1}
                    fill="url(#gradient-disk)"
                    unit="%"
                  />
                )}
                {selectedMetrics.includes('traffic') && (
                  <Area 
                    type="monotone" 
                    dataKey={`devices[0].traffic`}
                    name="Trafic" 
                    stroke="#6366f1" 
                    fillOpacity={1}
                    fill="url(#gradient-traffic)"
                    unit="MB/s"
                  />
                )}
              </>
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceChart;
