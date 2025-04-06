
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Table, TableBody, TableCell, TableHead, 
  TableHeader, TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle } from "lucide-react";
import { MonitoringError } from '@/db/types';

interface AlertsTableProps {
  errors: MonitoringError[];
}

export const AlertsTable: React.FC<AlertsTableProps> = ({ errors }) => {
  if (errors.length === 0) return null;
  
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-amber-500" />
          Alertes ({errors.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Type</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Heure</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {errors.map((error, index) => (
              <TableRow key={index}>
                <TableCell>
                  <Badge 
                    variant={error.severity === 'high' ? "destructive" : "outline"}
                    className={error.severity === 'medium' 
                      ? "bg-amber-500 hover:bg-amber-600 text-white" 
                      : error.severity === 'low' 
                        ? "bg-blue-500 hover:bg-blue-600 text-white" 
                        : ""}
                  >
                    {error.severity}
                  </Badge>
                </TableCell>
                <TableCell>{error.message}</TableCell>
                <TableCell>{error.timestamp.toLocaleTimeString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
};
