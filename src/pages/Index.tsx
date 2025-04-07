
import React from 'react';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import NetworkStatus from '@/components/NetworkStatus';
import PerformanceChart from '@/components/PerformanceChart';
import DeviceList from '@/components/DeviceList';
import PredictionModule from '@/components/PredictionModule';
import NetworkMetrics from '@/components/NetworkMetrics';
import { MonitoringDashboard } from '@/components/monitoring/MonitoringDashboard';
import { Button } from "@/components/ui/button";
import { BarChart3, Users, BookOpen, FileText } from "lucide-react";

const Index = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold">Tableau de Bord</h1>
          <div className="flex gap-3">
            <Link to="/documentation">
              <Button variant="outline" className="flex items-center gap-2">
                <BookOpen className="h-4 w-4" />
                Documentation
              </Button>
            </Link>
            <Link to="/statistiques">
              <Button variant="outline" className="flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                Statistiques
              </Button>
            </Link>
            <Link to="/rapports">
              <Button variant="outline" className="flex items-center gap-2">
                <FileText className="h-4 w-4" />
                Rapports
              </Button>
            </Link>
            <Link to="/gestion">
              <Button className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Gestion
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <NetworkStatus />
          <NetworkMetrics />
        </div>
        
        <MonitoringDashboard />
        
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
