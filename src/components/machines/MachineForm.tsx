
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { Check, X } from "lucide-react";
import { Machine } from '@/db/types';
import { TooltipProvider } from "@/components/ui/tooltip";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuidv4 } from 'uuid';
import { MachineTypeSelect } from './form/MachineTypeSelect';
import { SupervisionToggle } from './form/SupervisionToggle';
import { AdvancedSettings } from './form/AdvancedSettings';
import { IPAddressField } from './form/IPAddressField';
import { machineFormSchema, MachineFormValues, emptyMachine } from './form/types';

interface MachineFormProps {
  onSubmit: (machine: Machine) => void;
  onCancel: () => void;
  editingMachine?: Machine;
}

export const MachineForm = ({ onSubmit, onCancel, editingMachine }: MachineFormProps) => {
  const { toast } = useToast();
  const [showAdvanced, setShowAdvanced] = useState(false);

  const getInitialFormValues = (): MachineFormValues => {
    const machine = editingMachine || emptyMachine;
    return {
      name: machine.name,
      ip: machine.ip,
      type: machine.type,
      location: machine.location,
      supervised: machine.supervised,
      macAddress: machine.macAddress || '',
      snmpCommunity: machine.snmpCommunity || 'public',
      snmpVersion: machine.snmpVersion || '2c',
      description: machine.description || '',
    };
  };

  const form = useForm<MachineFormValues>({
    resolver: zodResolver(machineFormSchema),
    defaultValues: getInitialFormValues(),
  });

  const checkIPConflicts = (ip: string) => {
    const privateRanges = [
      { start: '10.0.0.0', end: '10.255.255.255' },
      { start: '172.16.0.0', end: '172.31.255.255' },
      { start: '192.168.0.0', end: '192.168.255.255' }
    ];
    
    const ipToInt = (ip: string) => {
      const octets = ip.split('.').map(Number);
      return (octets[0] << 24) + (octets[1] << 16) + (octets[2] << 8) + octets[3];
    };
    
    const isInRange = (ip: string, start: string, end: string) => {
      const ipInt = ipToInt(ip);
      return ipInt >= ipToInt(start) && ipInt <= ipToInt(end);
    };
    
    return privateRanges.some(range => isInRange(ip, range.start, range.end));
  };

  const handleSubmitForm = (data: MachineFormValues) => {
    const submittedMachine: Machine = {
      id: editingMachine?.id || uuidv4(),
      name: data.name,
      ip: data.ip,
      type: data.type,
      location: data.location,
      supervised: data.supervised,
      addedBy: editingMachine?.addedBy || 'admin1',
      addedDate: editingMachine?.addedDate || new Date(),
      macAddress: data.macAddress || undefined,
      snmpCommunity: data.snmpCommunity || undefined,
      snmpVersion: data.snmpVersion || undefined,
      description: data.description || undefined
    };
    
    onSubmit(submittedMachine);
    
    toast({
      title: editingMachine ? "Equipment Updated" : "Equipment Added",
      description: `The equipment ${data.name} has been ${editingMachine ? 'updated' : 'added'} successfully.`,
      variant: "default"
    });
  };

  return (
    <TooltipProvider>
      <div className="p-4 border-b bg-blue-50">
        <h4 className="font-medium mb-4">
          {editingMachine ? 'Modify the equipment' : 'Add a new equipment'}
          <span className="text-sm text-gray-500 ml-2">Configure the settings for supervision</span>
        </h4>
        
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmitForm)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Name of the equipment</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="ex: Router-Principal"
                      />
                    </FormControl>
                    <FormMessage />
                    <p className="text-xs text-gray-500">Unique name to identify the equipment in NetVision</p>
                  </FormItem>
                )}
              />

              <IPAddressField form={form} checkIPConflicts={checkIPConflicts} />
              <MachineTypeSelect form={form} />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <FormLabel>Location</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="ex: Server Room"
                      />
                    </FormControl>
                    <FormMessage />
                    <p className="text-xs text-gray-500">Indicate the physical location for easier interventions.</p>
                  </FormItem>
                )}
              />

              <SupervisionToggle form={form} />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="space-y-2 md:col-span-2">
                    <FormLabel>Description (optional)</FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        placeholder="ex: Main router connecting the local network to the Internet"
                      />
                    </FormControl>
                    <FormMessage />
                    <p className="text-xs text-gray-500">Add notes or descriptions to document this equipment</p>
                  </FormItem>
                )}
              />
            </div>

            <div className="border-t pt-3">
              <Button 
                type="button" 
                variant="ghost" 
                onClick={() => setShowAdvanced(!showAdvanced)}
                className="text-sm mb-3"
              >
                {showAdvanced ? "Hide advanced settings" : "Show advanced settings"}
              </Button>

              <AdvancedSettings form={form} showAdvanced={showAdvanced} />
            </div>

            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={onCancel} className="flex items-center gap-1">
                <X className="h-4 w-4" />
                Cancel
              </Button>
              <Button type="submit" className="flex items-center gap-1">
                <Check className="h-4 w-4" />
                {editingMachine ? 'Save' : 'Add'}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </TooltipProvider>
  );
};
