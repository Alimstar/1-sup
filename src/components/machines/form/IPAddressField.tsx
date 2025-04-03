
import React from 'react';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { InfoIcon } from "lucide-react";
import { UseFormReturn } from 'react-hook-form';
import { MachineFormValues } from './types';

interface IPAddressFieldProps {
  form: UseFormReturn<MachineFormValues>;
  checkIPConflicts: (ip: string) => boolean;
}

export const IPAddressField: React.FC<IPAddressFieldProps> = ({ form, checkIPConflicts }) => {
  const ipValue = form.watch('ip');
  const ipIsPrivate = ipValue && checkIPConflicts(ipValue);
  const isValidIpFormat = ipValue && /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.test(ipValue);

  return (
    <FormField
      control={form.control}
      name="ip"
      render={({ field }) => (
        <FormItem className="space-y-2">
          <div className="flex items-center justify-between">
            <FormLabel>IP Address</FormLabel>
            {isValidIpFormat && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <div className={`text-xs px-2 py-0.5 rounded ${ipIsPrivate ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}`}>
                    <InfoIcon className="h-3 w-3 inline mr-1" />
                    {ipIsPrivate ? "Private IP" : "Public IP"}
                  </div>
                </TooltipTrigger>
                <TooltipContent>
                  {ipIsPrivate 
                    ? "This IP is in a private IP range, suitable for a local network." 
                    : "This IP seems to be a public IP. Ensure it is intentional."}
                </TooltipContent>
              </Tooltip>
            )}
          </div>
          <FormControl>
            <Input
              {...field}
              placeholder="ex: 192.168.1.10"
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  );
};
