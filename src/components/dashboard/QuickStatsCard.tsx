
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickStatsCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  trend?: string;
  description: string;
  color: 'success' | 'warning' | 'danger' | 'info';
}

export const QuickStatsCard: React.FC<QuickStatsCardProps> = ({
  title,
  value,
  icon,
  trend,
  description,
  color
}) => {
  const isPositiveTrend = trend?.startsWith('+');
  const isNegativeTrend = trend?.startsWith('-');
  
  const colorVariants = {
    success: "bg-green-50 border-green-200 dark:bg-green-950 dark:border-green-800",
    warning: "bg-amber-50 border-amber-200 dark:bg-amber-950 dark:border-amber-800",
    danger: "bg-red-50 border-red-200 dark:bg-red-950 dark:border-red-800",
    info: "bg-blue-50 border-blue-200 dark:bg-blue-950 dark:border-blue-800"
  };
  
  const iconColorVariants = {
    success: "text-green-600 dark:text-green-400",
    warning: "text-amber-600 dark:text-amber-400",
    danger: "text-red-600 dark:text-red-400",
    info: "text-blue-600 dark:text-blue-400"
  };

  return (
    <Card className={cn(
      "relative overflow-hidden transition-all duration-200 hover:shadow-lg hover:-translate-y-1",
      colorVariants[color]
    )}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">
              {title}
            </p>
            <p className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              {value}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              {description}
            </p>
          </div>
          
          <div className="flex flex-col items-end gap-2">
            <div className={cn("p-3 rounded-full", iconColorVariants[color])}>
              {icon}
            </div>
            
            {trend && (
              <Badge 
                variant="outline" 
                className={cn(
                  "flex items-center gap-1",
                  isPositiveTrend && "text-green-600 border-green-200",
                  isNegativeTrend && "text-red-600 border-red-200"
                )}
              >
                {isPositiveTrend && <TrendingUp className="h-3 w-3" />}
                {isNegativeTrend && <TrendingDown className="h-3 w-3" />}
                {trend}
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
