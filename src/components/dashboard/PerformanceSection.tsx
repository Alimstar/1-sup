
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";
import PerformanceChart from '@/components/PerformanceChart';

export const PerformanceSection: React.FC = () => {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BarChart3 className="h-5 w-5 text-purple-600" />
          Analyse des Performances
        </CardTitle>
        <CardDescription>
          Tendances et métriques historiques
        </CardDescription>
      </CardHeader>
      <CardContent>
        <PerformanceChart />
      </CardContent>
    </Card>
  );
};
