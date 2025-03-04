
import React, { useState, useEffect } from 'react';
import { mockNetworkData, refreshMockData, Device } from '@/utils/mockData';
import { cn } from '@/lib/utils';

const DeviceList = () => {
  const [networkData, setNetworkData] = useState(mockNetworkData);
  const [refreshCount, setRefreshCount] = useState(0);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'online' | 'warning' | 'offline'>('all');
  const [sortConfig, setSortConfig] = useState<{
    key: keyof Device;
    direction: 'asc' | 'desc';
  }>({ key: 'name', direction: 'asc' });
  
  useEffect(() => {
    const timer = setInterval(() => {
      setNetworkData(refreshMockData());
      setRefreshCount(prev => prev + 1);
    }, 30000);
    
    return () => clearInterval(timer);
  }, []);
  
  const handleSort = (key: keyof Device) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc',
    }));
  };
  
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'online': return 'status-indicator online';
      case 'warning': return 'status-indicator warning';
      case 'offline': return 'status-indicator offline';
      default: return '';
    }
  };
  
  const getStatusText = (status: string) => {
    switch (status) {
      case 'online': return 'En ligne';
      case 'warning': return 'Avertissement';
      case 'offline': return 'Hors ligne';
      default: return status;
    }
  };
  
  const formatDate = (date: Date) => {
    if (Date.now() - date.getTime() < 60000) {
      return 'À l\'instant';
    }
    
    if (Date.now() - date.getTime() < 3600000) {
      const minutes = Math.floor((Date.now() - date.getTime()) / 60000);
      return `Il y a ${minutes} min`;
    }
    
    if (date.toDateString() === new Date().toDateString()) {
      return `Aujourd'hui à ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    }
    
    return date.toLocaleString([], { 
      day: '2-digit', 
      month: '2-digit', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };
  
  // Filter and sort devices
  const filteredDevices = networkData.devices
    .filter(device => {
      const matchesSearch = device.name.toLowerCase().includes(search.toLowerCase()) || 
                          device.ip.includes(search);
      
      const matchesStatus = statusFilter === 'all' || device.status === statusFilter;
      
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      const aValue = a[sortConfig.key];
      const bValue = b[sortConfig.key];
      
      if (aValue === bValue) return 0;
      
      // Custom sort for different types
      if (sortConfig.key === 'lastSeen') {
        const aDate = a.lastSeen as Date;
        const bDate = b.lastSeen as Date;
        
        return sortConfig.direction === 'asc' 
          ? aDate.getTime() - bDate.getTime()
          : bDate.getTime() - aDate.getTime();
      }
      
      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc'
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }
      
      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }
      
      return 0;
    });
  
  return (
    <div className="glass-card p-5 animate-fade-in-up">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-medium">Appareils ({filteredDevices.length})</h2>
        <div className="flex items-center gap-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Rechercher..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-8 pr-3 py-1 text-sm rounded-md border border-gray-200 focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
            </svg>
          </div>
          
          <div className="flex rounded-md overflow-hidden border border-gray-200">
            <button 
              className={cn(
                "px-2 py-1 text-xs font-medium", 
                statusFilter === 'all' ? "bg-blue-500 text-white" : "bg-white text-gray-500 hover:bg-gray-100"
              )}
              onClick={() => setStatusFilter('all')}
            >
              Tous
            </button>
            <button 
              className={cn(
                "px-2 py-1 text-xs font-medium", 
                statusFilter === 'online' ? "bg-success text-white" : "bg-white text-gray-500 hover:bg-gray-100"
              )}
              onClick={() => setStatusFilter('online')}
            >
              En ligne
            </button>
            <button 
              className={cn(
                "px-2 py-1 text-xs font-medium", 
                statusFilter === 'warning' ? "bg-warning text-white" : "bg-white text-gray-500 hover:bg-gray-100"
              )}
              onClick={() => setStatusFilter('warning')}
            >
              Avertissement
            </button>
            <button 
              className={cn(
                "px-2 py-1 text-xs font-medium", 
                statusFilter === 'offline' ? "bg-danger text-white" : "bg-white text-gray-500 hover:bg-gray-100"
              )}
              onClick={() => setStatusFilter('offline')}
            >
              Hors ligne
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
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th 
                className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center gap-1">
                  Appareil
                  {sortConfig.key === 'name' && (
                    <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('status')}
              >
                <div className="flex items-center gap-1">
                  Statut
                  {sortConfig.key === 'status' && (
                    <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('ip')}
              >
                <div className="flex items-center gap-1">
                  IP
                  {sortConfig.key === 'ip' && (
                    <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('responseTime')}
              >
                <div className="flex items-center gap-1">
                  Temps de réponse
                  {sortConfig.key === 'responseTime' && (
                    <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
              <th 
                className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                onClick={() => handleSort('lastSeen')}
              >
                <div className="flex items-center gap-1">
                  Dernière vue
                  {sortConfig.key === 'lastSeen' && (
                    <span>{sortConfig.direction === 'asc' ? '↑' : '↓'}</span>
                  )}
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredDevices.map((device) => (
              <tr 
                key={device.id} 
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                      {device.type === 'network' && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                        </svg>
                      )}
                      {device.type === 'server' && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm14 1a1 1 0 11-2 0 1 1 0 012 0zM2 13a2 2 0 012-2h12a2 2 0 012 2v2a2 2 0 01-2 2H4a2 2 0 01-2-2v-2zm14 1a1 1 0 11-2 0 1 1 0 012 0z" clipRule="evenodd" />
                        </svg>
                      )}
                      {device.type === 'endpoint' && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
                        </svg>
                      )}
                      {device.type === 'security' && (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                          <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                    <div>
                      <div className="font-medium text-gray-900">{device.name}</div>
                      <div className="text-xs text-gray-500">{device.type}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className={getStatusClass(device.status)}>
                    {getStatusText(device.status)}
                  </div>
                </td>
                <td className="px-4 py-3 text-sm">{device.ip}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div 
                      className={cn(
                        "h-2 rounded-full w-16",
                        device.responseTime < 50 ? "bg-success" : 
                        device.responseTime < 100 ? "bg-warning" : 
                        "bg-danger"
                      )}
                    >
                      <div 
                        className="h-full rounded-full bg-gray-200" 
                        style={{ 
                          width: `${100 - Math.min(100, (device.responseTime / 10) * 100)}%`,
                          float: 'right'
                        }}
                      />
                    </div>
                    <span className="text-sm">{device.responseTime} ms</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm">{formatDate(device.lastSeen)}</td>
              </tr>
            ))}
            
            {filteredDevices.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                  Aucun appareil trouvé
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DeviceList;
