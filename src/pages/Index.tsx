
import React, { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import NetworkStatus from '@/components/NetworkStatus';
import PerformanceChart from '@/components/PerformanceChart';
import DeviceList from '@/components/DeviceList';
import PredictionModule from '@/components/PredictionModule';
import NetworkMetrics from '@/components/NetworkMetrics';

const Index = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NetworkStatus />
          <NetworkMetrics />
        </div>
        
        <PerformanceChart />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <DeviceList />
          <PredictionModule />
        </div>
      </div>
    </Layout>
  );
};

export default Index;
