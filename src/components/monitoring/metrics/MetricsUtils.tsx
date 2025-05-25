
import React from 'react';

export const generateHistoricData = (current: number, hours: number = 12) => {
  const data = [];
  const now = new Date();
  
  for (let i = hours; i >= 0; i--) {
    const variance = Math.random() * 20 - 10;
    const value = Math.max(0, Math.min(100, current + variance));
    const time = new Date(now.getTime() - (i * 60 * 60 * 1000));
    
    data.push({
      time: i === 0 ? 'Maintenant' : `${i}h`,
      value: Math.round(value),
      timestamp: time.toISOString(),
      formattedTime: time.toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
    });
  }
  return data;
};

export const formatBytes = (bytes: number): string => {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const formatUptime = (seconds: number): string => {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  
  if (days > 0) {
    return `${days}j ${hours}h ${minutes}m`;
  } else if (hours > 0) {
    return `${hours}h ${minutes}m`;
  } else {
    return `${minutes}m`;
  }
};

export const getStatusColor = (value: number, thresholds: { warning: number; critical: number }) => {
  if (value >= thresholds.critical) return 'text-red-600';
  if (value >= thresholds.warning) return 'text-amber-600';
  return 'text-green-600';
};

export const getStatusBadgeVariant = (value: number, thresholds: { warning: number; critical: number }) => {
  if (value >= thresholds.critical) return 'destructive';
  if (value >= thresholds.warning) return 'outline';
  return 'default';
};
