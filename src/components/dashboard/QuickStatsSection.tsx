
import React from 'react';
import { QuickStatsCard } from '@/components/dashboard/QuickStatsCard';
import { Activity, Shield, Zap } from "lucide-react";

export const QuickStatsSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <QuickStatsCard
        title="Santé Réseau"
        value="94%"
        icon={<Activity className="h-7 w-7" />}
        trend="+2.3%"
        description="Performance globale du système"
        color="success"
      />
      <QuickStatsCard
        title="Incidents Prévenus"
        value="12"
        icon={<Shield className="h-7 w-7" />}
        trend="+4"
        description="Alertes prédictives cette semaine"
        color="warning"
      />
      <QuickStatsCard
        title="Temps de Réponse"
        value="23ms"
        icon={<Zap className="h-7 w-7" />}
        trend="-5ms"
        description="Latence moyenne du réseau"
        color="info"
      />
    </div>
  );
};
