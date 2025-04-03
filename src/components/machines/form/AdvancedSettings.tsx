
import React from 'react';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UseFormReturn } from 'react-hook-form';
import { MachineFormValues } from './types';

interface AdvancedSettingsProps {
  form: UseFormReturn<MachineFormValues>;
  showAdvanced: boolean;
}

export const AdvancedSettings: React.FC<AdvancedSettingsProps> = ({ form, showAdvanced }) => {
  if (!showAdvanced) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4 animate-in fade-in-50 duration-300">
      <FormField
        control={form.control}
        name="macAddress"
        render={({ field }) => (
          <FormItem className="space-y-2">
            <FormLabel>MAC Address (optional)</FormLabel>
            <FormControl>
              <Input
                {...field}
                placeholder="ex: 00:1A:2B:3C:4D:5E"
              />
            </FormControl>
            <FormMessage />
            <p className="text-xs text-gray-500">Format: XX:XX:XX:XX:XX:XX</p>
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="snmpCommunity"
        render={({ field }) => (
          <FormItem className="space-y-2">
            <FormLabel>SNMP Community</FormLabel>
            <FormControl>
              <Input
                {...field}
                placeholder="ex: public"
              />
            </FormControl>
            <FormMessage />
            <p className="text-xs text-gray-500">SNMP community for read access</p>
          </FormItem>
        )}
      />

      <FormField
        control={form.control}
        name="snmpVersion"
        render={({ field }) => (
          <FormItem className="space-y-2">
            <FormLabel>SNMP Version</FormLabel>
            <Select 
              value={field.value || "2c"} 
              onValueChange={field.onChange}
            >
              <FormControl>
                <SelectTrigger>
                  <SelectValue placeholder="SNMP Version" />
                </SelectTrigger>
              </FormControl>
              <SelectContent>
                <SelectItem value="1">SNMPv1</SelectItem>
                <SelectItem value="2c">SNMPv2c</SelectItem>
                <SelectItem value="3">SNMPv3</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-xs text-gray-500">
              SNMP protocol version used for supervision
            </p>
          </FormItem>
        )}
      />
    </div>
  );
};
