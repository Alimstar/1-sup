
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Activity, Cpu, HardDrive, Wifi, Zap, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from '@/lib/utils';

interface LiveMetric {
  label: string;
  value: number;
  unit: string;
  trend: 'up' | 'down' | 'stable';
  color: string;
  icon: React.ElementType;
}

export const LiveMetricsPanel: React.FC = () => {
  const [metrics, setMetrics] = useState<LiveMetric[]>([
    { label: 'CPU Global', value: 45, unit: '%', trend: 'stable', color: 'blue', icon: Cpu },
    { label: 'Mémoire', value: 67, unit: '%', trend: 'up', color: 'purple', icon: Activity },
    { label: 'Bande Passante', value: 234, unit: 'Mbps', trend: 'down', color: 'green', icon: Wifi },
    { label: 'Stockage', value: 23, unit: '%', trend: 'stable', color: 'orange', icon: HardDrive },
    { label: 'Latence', value: 12, unit: 'ms', trend: 'down', color: 'red', icon: Zap },
    { label: 'Connexions', value: 1247, unit: '', trend: 'up', color: 'indigo', icon: Activity }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => prev.map(metric => ({
        ...metric,
        value: Math.max(0, metric.value + (Math.random() - 0.5) * 10),
        trend: Math.random() > 0.6 ? (Math.random() > 0.5 ? 'up' : 'down') : 'stable'
      })));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const getColorClasses = (color: string) => {
    const colors = {
      blue: { bg: 'from-blue-500 to-blue-600', text: 'text-blue-600', light: 'bg-blue-50' },
      purple: { bg: 'from-purple-500 to-purple-600', text: 'text-purple-600', light: 'bg-purple-50' },
      green: { bg: 'from-green-500 to-green-600', text: 'text-green-600', light: 'bg-green-50' },
      orange: { bg: 'from-orange-500 to-orange-600', text: 'text-orange-600', light: 'bg-orange-50' },
      red: { bg: 'from-red-500 to-red-600', text: 'text-red-600', light: 'bg-red-50' },
      indigo: { bg: 'from-indigo-500 to-indigo-600', text: 'text-indigo-600', light: 'bg-indigo-50' }
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="h-3 w-3 text-green-500" />;
      case 'down': return <TrendingDown className="h-3 w-3 text-red-500" />;
      default: return <div className="w-3 h-3 rounded-full bg-gray-400"></div>;
    }
  };

  return (
    <Card className="shadow-xl border-0 bg-gradient-to-br from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl">
          <Activity className="h-6 w-6 text-blue-600 animate-pulse" />
          Métriques en Temps Réel
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {metrics.map((metric, index) => {
            const colors = getColorClasses(metric.color);
            const IconComponent = metric.icon;
            
            return (
              <div 
                key={metric.label}
                className={cn(
                  "relative overflow-hidden rounded-xl p-4 transition-all duration-500 hover:shadow-lg hover-scale animate-fade-in",
                  colors.light,
                  "border border-white/50"
                )}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className={cn("w-8 h-8 rounded-lg bg-gradient-to-br flex items-center justify-center", colors.bg)}>
                      <IconComponent className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium text-gray-700 dark:text-gray-300 text-sm">{metric.label}</span>
                  </div>
                  {getTrendIcon(metric.trend)}
                </div>
                
                <div className="mb-3">
                  <div className="flex items-baseline gap-1">
                    <span className={cn("text-2xl font-bold", colors.text)}>
                      {Math.round(metric.value).toLocaleString()}
                    </span>
                    <span className="text-sm text-gray-500">{metric.unit}</span>
                  </div>
                </div>
                
                {metric.unit === '%' && (
                  <div className="space-y-1">
                    <Progress 
                      value={metric.value} 
                      className="h-2"
                    />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>0%</span>
                      <span>100%</span>
                    </div>
                  </div>
                )}
                
                <div className="absolute top-2 right-2">
                  <Badge 
                    variant="outline" 
                    className={cn(
                      "text-xs",
                      metric.trend === 'up' && "border-green-200 text-green-700",
                      metric.trend === 'down' && "border-red-200 text-red-700",
                      metric.trend === 'stable' && "border-gray-200 text-gray-700"
                    )}
                  >
                    {metric.trend === 'stable' ? 'Stable' : metric.trend === 'up' ? '+' : '−'}
                  </Badge>
                </div>
                
                <div className={cn(
                  "absolute inset-0 bg-gradient-to-r opacity-5",
                  colors.bg
                )}></div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};
