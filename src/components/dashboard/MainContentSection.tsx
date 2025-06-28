
import React from 'react';
import NetworkStatus from '@/components/NetworkStatus';
import NetworkMetrics from '@/components/NetworkMetrics';

export const MainContentSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
      <div className="xl:col-span-2">
        <NetworkStatus />
      </div>
      <div>
        <NetworkMetrics />
      </div>
    </div>
  );
};
