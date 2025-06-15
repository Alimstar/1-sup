
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Database } from '@/integrations/supabase/types';

type Machine = Database['public']['Tables']['machines']['Row']
type MachineType = Database['public']['Enums']['machine_type']
type SnmpVersion = Database['public']['Enums']['snmp_version']

interface MachineFormProps {
  onSubmit: (machine: any) => void;
  onCancel: () => void;
  editingMachine?: Machine;
}

export const MachineForm = ({ onSubmit, onCancel, editingMachine }: MachineFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    ip: '',
    type: 'server' as MachineType,
    location: '',
    supervised: false,
    description: '',
    macAddress: '',
    snmpCommunity: '',
    snmpVersion: '2c' as SnmpVersion,
  });

  useEffect(() => {
    if (editingMachine) {
      setFormData({
        name: editingMachine.name || '',
        ip: String(editingMachine.ip || ''),
        type: editingMachine.type || 'server',
        location: editingMachine.location || '',
        supervised: editingMachine.supervised || false,
        description: editingMachine.description || '',
        macAddress: editingMachine.mac_address || '',
        snmpCommunity: editingMachine.snmp_community || '',
        snmpVersion: editingMachine.snmp_version || '2c',
      });
    }
  }, [editingMachine]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const machineData = {
      id: editingMachine?.id,
      name: formData.name,
      ip: formData.ip,
      type: formData.type,
      location: formData.location,
      supervised: formData.supervised,
      description: formData.description,
      macAddress: formData.macAddress,
      snmpCommunity: formData.snmpCommunity,
      snmpVersion: formData.snmpVersion,
      added_date: editingMachine?.added_date || new Date().toISOString(),
      added_by: editingMachine?.added_by || 'current-user',
    };

    onSubmit(machineData);
  };

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="border-t bg-muted/20 p-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nom de la machine *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="Serveur-Web-01"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ip">Adresse IP *</Label>
            <Input
              id="ip"
              value={formData.ip}
              onChange={(e) => handleInputChange('ip', e.target.value)}
              placeholder="192.168.1.100"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="type">Type d'équipement</Label>
            <Select value={formData.type} onValueChange={(value: MachineType) => handleInputChange('type', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="server">Serveur</SelectItem>
                <SelectItem value="network">Équipement réseau</SelectItem>
                <SelectItem value="endpoint">Terminal</SelectItem>
                <SelectItem value="security">Équipement de sécurité</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">Emplacement *</Label>
            <Input
              id="location"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              placeholder="Salle serveur A"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="macAddress">Adresse MAC</Label>
            <Input
              id="macAddress"
              value={formData.macAddress}
              onChange={(e) => handleInputChange('macAddress', e.target.value)}
              placeholder="00:1B:63:84:45:E6"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="snmpCommunity">Communauté SNMP</Label>
            <Input
              id="snmpCommunity"
              value={formData.snmpCommunity}
              onChange={(e) => handleInputChange('snmpCommunity', e.target.value)}
              placeholder="public"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="snmpVersion">Version SNMP</Label>
            <Select value={formData.snmpVersion} onValueChange={(value: SnmpVersion) => handleInputChange('snmpVersion', value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">SNMP v1</SelectItem>
                <SelectItem value="2c">SNMP v2c</SelectItem>
                <SelectItem value="3">SNMP v3</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="supervised"
              checked={formData.supervised}
              onCheckedChange={(checked) => handleInputChange('supervised', checked)}
            />
            <Label htmlFor="supervised">Supervision activée</Label>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            placeholder="Description de la machine..."
            rows={3}
          />
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Annuler
          </Button>
          <Button type="submit">
            {editingMachine ? 'Mettre à jour' : 'Ajouter'}
          </Button>
        </div>
      </form>
    </div>
  );
};
