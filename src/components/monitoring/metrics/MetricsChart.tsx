
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, TooltipProps 
} from 'recharts';
import { Activity, Database } from "lucide-react";

interface MetricsChartProps {
  title: string;
  data: Array<{ time: string; value: number }>;
  color: string;
  fillColor: string;
  icon: "activity" | "database";
}

export const MetricsChart: React.FC<MetricsChartProps> = ({ 
  title, 
  data,
  color,
  fillColor,
  icon
}) => {
  const CustomTooltip = ({ active, payload, label }: TooltipProps<number, string>) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-2 border border-gray-200 shadow-sm rounded-md">
          <p className="text-xs">{`Temps: ${label}`}</p>
          <p className="text-xs font-medium">{`Valeur: ${payload[0].value}%`}</p>
        </div>
      );
    }
    return null;
  };

  const IconComponent = icon === "activity" ? Activity : Database;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <IconComponent className="h-4 w-4 text-muted-foreground" />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
              <XAxis dataKey="time" />
              <YAxis domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke={color} 
                fill={fillColor} 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
};
