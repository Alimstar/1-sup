
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp } from "lucide-react";
import DeviceList from '@/components/DeviceList';
import PredictionModule from '@/components/PredictionModule';

export const DevicesAndPredictionSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-blue-600" />
            Appareils Connectés
          </CardTitle>
          <CardDescription>
            État et statut des équipements réseau
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DeviceList />
        </CardContent>
      </Card>
      
      <Card className="shadow-lg border-2 border-purple-200 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-purple-600" />
            Intelligence Prédictive
          </CardTitle>
          <CardDescription>
            Analyse IA et prévisions réseau
          </CardDescription>
        </CardHeader>
        <CardContent>
          <PredictionModule />
        </CardContent>
      </Card>
    </div>
  );
};
