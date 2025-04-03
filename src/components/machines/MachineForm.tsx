import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, X, InfoIcon, Wifi, Server, Shield, Laptop } from "lucide-react";
import { Machine } from '@/db/types';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { v4 as uuidv4 } from 'uuid';

interface MachineFormProps {
  onSubmit: (machine: Machine) => void;
  onCancel: () => void;
  editingMachine?: Machine;
}

const machineFormSchema = z.object({
  name: z.string().min(2, { message: "The name must contain at least 2 characters" }),
  ip: z.string().refine(
    (ip) => {
      const ipPattern = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
      if (!ipPattern.test(ip)) return false;
      return ip.split('.').map(Number).every(octet => octet >= 0 && octet <= 255);
    },
    { message: "Please enter a valid IP address (format: x.x.x.x)" }
  ),
  type: z.enum(["server", "network", "endpoint", "security"]),
  location: z.string().min(2, { message: "The location must contain at least 2 characters" }),
  supervised: z.boolean(),
  macAddress: z.string().optional().refine(
    (mac) => {
      if (!mac) return true;
      return /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/.test(mac);
    },
    { message: "Invalid MAC address (format: XX:XX:XX:XX:XX:XX)" }
  ),
  snmpCommunity: z.string().optional(),
  snmpVersion: z.enum(["1", "2c", "3"]).optional(),
  description: z.string().max(500).optional(),
});

type MachineFormValues = z.infer<typeof machineFormSchema>;

const emptyMachine: Machine = {
  id: '',
  name: '',
  ip: '',
  type: 'server',
  location: '',
  supervised: true,
  addedBy: 'admin1',
  addedDate: new Date(),
};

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
  
  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'server': return <Server className="h-4 w-4" />;
      case 'network': return <Wifi className="h-4 w-4" />;
      case 'endpoint': return <Laptop className="h-4 w-4" />;
      case 'security': return <Shield className="h-4 w-4" />;
      default: return <Server className="h-4 w-4" />;
    }
  };

  const getTypeDescription = (type: string) => {
    switch (type) {
      case 'server': return "Used for supervising application servers, web servers, databases, etc.";
      case 'network': return "For routers, switches, access points, etc.";
      case 'endpoint': return "For workstations, laptops, etc.";
      case 'security': return "For firewalls, VPNs, IDS/IPS, etc.";
      default: return "";
    }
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

  const ipIsPrivate = form.watch('ip') && checkIPConflicts(form.watch('ip'));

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

              <FormField
                control={form.control}
                name="ip"
                render={({ field }) => (
                  <FormItem className="space-y-2">
                    <div className="flex items-center justify-between">
                      <FormLabel>IP Address</FormLabel>
                      {field.value && /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.test(field.value) && (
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

              {showAdvanced && (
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
              )}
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
