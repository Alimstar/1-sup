
import React from 'react';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Server, Wifi, Laptop, Shield } from "lucide-react";
import { UseFormReturn } from 'react-hook-form';
import { MachineFormValues } from './types';

interface MachineTypeSelectProps {
  form: UseFormReturn<MachineFormValues>;
}

export const MachineTypeSelect: React.FC<MachineTypeSelectProps> = ({ form }) => {
  const getTypeDescription = (type: string) => {
    switch (type) {
      case 'server': return "Used for supervising application servers, web servers, databases, etc.";
      case 'network': return "For routers, switches, access points, etc.";
      case 'endpoint': return "For workstations, laptops, etc.";
      case 'security': return "For firewalls, VPNs, IDS/IPS, etc.";
      default: return "";
    }
  };

  return (
    <FormField
      control={form.control}
      name="type"
      render={({ field }) => (
        <FormItem className="space-y-2">
          <FormLabel>Equipment Type</FormLabel>
          <Select 
            value={field.value} 
            onValueChange={field.onChange}
          >
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Select a type" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem value="server">
                <div className="flex items-center gap-2">
                  <Server className="h-4 w-4" />
                  <span>Serveur</span>
                </div>
              </SelectItem>
              <SelectItem value="network">
                <div className="flex items-center gap-2">
                  <Wifi className="h-4 w-4" />
                  <span>Network Equipment</span>
                </div>
              </SelectItem>
              <SelectItem value="endpoint">
                <div className="flex items-center gap-2">
                  <Laptop className="h-4 w-4" />
                  <span>Terminal</span>
                </div>
              </SelectItem>
              <SelectItem value="security">
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  <span>Security Equipment</span>
                </div>
              </SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-gray-500">{getTypeDescription(field.value)}</p>
        </FormItem>
      )}
    />
  );
};
