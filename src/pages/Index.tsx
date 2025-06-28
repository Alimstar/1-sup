
import React from 'react';
import Layout from '@/components/Layout';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { QuickStatsSection } from '@/components/dashboard/QuickStatsSection';
import { MainContentSection } from '@/components/dashboard/MainContentSection';
import { MonitoringSection } from '@/components/dashboard/MonitoringSection';
import { PerformanceSection } from '@/components/dashboard/PerformanceSection';
import { DevicesAndPredictionSection } from '@/components/dashboard/DevicesAndPredictionSection';
import { QuickActionsSection } from '@/components/dashboard/QuickActionsSection';

const Index = () => {
  return (
    <Layout>
      <div className="space-y-8 animate-fade-in">
        <DashboardHeader />
        <QuickStatsSection />
        <MainContentSection />
        <MonitoringSection />
        <PerformanceSection />
        <DevicesAndPredictionSection />
        <QuickActionsSection />
      </div>
    </Layout>
  );
};

export default Index;
