
import React from 'react';
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UseFormReturn } from 'react-hook-form';
import { MachineFormValues } from './types';

interface SupervisionToggleProps {
  form: UseFormReturn<MachineFormValues>;
}

export const SupervisionToggle: React.FC<SupervisionToggleProps> = ({ form }) => {
  return (
    <FormField
      control={form.control}
      name="supervised"
      render={({ field }) => (
        <FormItem className="space-y-2">
          <FormLabel>Supervision</FormLabel>
          <Select 
            value={field.value ? "true" : "false"} 
            onValueChange={(value) => field.onChange(value === "true")}
          >
            <FormControl>
              <SelectTrigger>
                <SelectValue placeholder="Supervision Status" />
              </SelectTrigger>
            </FormControl>
            <SelectContent>
              <SelectItem value="true">Activated</SelectItem>
              <SelectItem value="false">Deactivated</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-gray-500">
            {field.value 
              ? "NetVision will actively collect data on this equipment." 
              : "This equipment will be registered but not supervised."}
          </p>
        </FormItem>
      )}
    />
  );
};
