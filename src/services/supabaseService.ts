
import { supabase } from '@/integrations/supabase/client';
import { Machine } from '@/db/types';

export const supabaseService = {
  async getMachines(): Promise<Machine[]> {
    const { data, error } = await supabase
      .from('machines')
      .select('*')
      .order('added_date', { ascending: false });

    if (error) {
      console.error('Error fetching machines:', error);
      throw error;
    }

    return data?.map(machine => ({
      ...machine,
      ip: String(machine.ip), // Convert inet type to string
      addedDate: new Date(machine.added_date || ''),
      addedBy: machine.added_by
    })) || [];
  },

  async addMachine(machineData: Omit<Machine, 'id' | 'addedDate' | 'addedBy'>): Promise<Machine> {
    const { data, error } = await supabase
      .from('machines')
      .insert({
        name: machineData.name,
        ip: machineData.ip,
        type: machineData.type,
        location: machineData.location,
        supervised: machineData.supervised,
        description: machineData.description,
        mac_address: machineData.macAddress,
        snmp_community: machineData.snmpCommunity,
        snmp_version: machineData.snmpVersion,
        added_by: 'current-user' // À remplacer par l'ID utilisateur réel
      })
      .select()
      .single();

    if (error) {
      console.error('Error adding machine:', error);
      throw error;
    }

    return {
      ...data,
      ip: String(data.ip), // Convert inet type to string
      addedDate: new Date(data.added_date || ''),
      addedBy: data.added_by
    };
  },

  async updateMachine(machine: Machine): Promise<Machine> {
    const { data, error } = await supabase
      .from('machines')
      .update({
        name: machine.name,
        ip: machine.ip,
        type: machine.type,
        location: machine.location,
        supervised: machine.supervised,
        description: machine.description,
        mac_address: machine.macAddress,
        snmp_community: machine.snmpCommunity,
        snmp_version: machine.snmpVersion
      })
      .eq('id', machine.id)
      .select()
      .single();

    if (error) {
      console.error('Error updating machine:', error);
      throw error;
    }

    return {
      ...data,
      ip: String(data.ip), // Convert inet type to string
      addedDate: new Date(data.added_date || ''),
      addedBy: data.added_by
    };
  },

  async deleteMachine(id: string): Promise<void> {
    const { error } = await supabase
      .from('machines')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Error deleting machine:', error);
      throw error;
    }
  }
};
