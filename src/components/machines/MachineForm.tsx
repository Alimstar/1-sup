
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Check, X } from "lucide-react";
import { Machine } from '@/utils/mockMachines';

interface MachineFormProps {
  onSubmit: (machine: Machine) => void;
  onCancel: () => void;
  editingMachine?: Machine;
}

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
  const [formData, setFormData] = useState<Machine>(editingMachine || emptyMachine);
  const { toast } = useToast();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({...prev, [name]: value}));
  };

  const handleSelectChange = (name: string, value: string) => {
    if (name === 'supervised') {
      setFormData(prev => ({...prev, [name]: value === "true"}));
    } else {
      setFormData(prev => ({...prev, [name]: value}));
    }
  };

  const validateIPAddress = (ip: string) => {
    const ipPattern = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/;
    if (!ipPattern.test(ip)) return false;
    return ip.split('.').map(Number).every(octet => octet >= 0 && octet <= 255);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.ip || !formData.location) {
      toast({
        title: "Validation Error",
        description: "All fields are required",
        variant: "destructive"
      });
      return;
    }

    if (!validateIPAddress(formData.ip)) {
      toast({
        title: "Invalid IP Address",
        description: "Please enter a valid IP address (format: x.x.x.x)",
        variant: "destructive"
      });
      return;
    }

    onSubmit(formData);
  };

  return (
    <div className="p-4 border-b bg-blue-50">
      <h4 className="font-medium mb-4">
        {editingMachine ? 'Edit Machine' : 'Add New Machine'}
      </h4>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="space-y-2">
          <Label htmlFor="name">Machine Name</Label>
          <Input
            id="name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="ex: Main-Server"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="ip">IP Address</Label>
          <Input
            id="ip"
            name="ip"
            value={formData.ip}
            onChange={handleInputChange}
            placeholder="ex: 192.168.1.10"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="type">Type</Label>
          <Select 
            value={formData.type} 
            onValueChange={(value) => handleSelectChange('type', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select a type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="server">Server</SelectItem>
              <SelectItem value="network">Network Equipment</SelectItem>
              <SelectItem value="endpoint">Endpoint</SelectItem>
              <SelectItem value="security">Security</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Location</Label>
          <Input
            id="location"
            name="location"
            value={formData.location}
            onChange={handleInputChange}
            placeholder="ex: Server Room"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="supervised">Supervision</Label>
          <Select 
            value={formData.supervised ? "true" : "false"} 
            onValueChange={(value) => handleSelectChange('supervised', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Supervision Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="true">Enabled</SelectItem>
              <SelectItem value="false">Disabled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={onCancel} className="flex items-center gap-1">
          <X className="h-4 w-4" />
          Cancel
        </Button>
        <Button onClick={handleSubmit} className="flex items-center gap-1">
          <Check className="h-4 w-4" />
          {editingMachine ? 'Save' : 'Add'}
        </Button>
      </div>
    </div>
  );
};
