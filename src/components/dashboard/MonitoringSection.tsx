
import React from 'react';
import { MonitoringDashboard } from '@/components/monitoring/MonitoringDashboard';
import { LiveMetricsPanel } from '@/components/monitoring/LiveMetricsPanel';

export const MonitoringSection: React.FC = () => {
  return (
    <>
      <div className="grid grid-cols-1 gap-8">
        <MonitoringDashboard />
      </div>
      
      <div className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
        <LiveMetricsPanel />
      </div>
    </>
  );
};
