
import { supabase } from '@/integrations/supabase/client'
import { Machine } from '@/db/types'

export interface SupabaseMachine {
  id: string
  name: string
  ip: string
  type: 'server' | 'network' | 'endpoint' | 'security'
  location: string
  supervised: boolean
  addedBy: string
  addedDate: Date
  description?: string
  macAddress?: string
  snmpCommunity?: string
  snmpVersion?: '1' | '2c' | '3'
}

export const machineService = {
  async getAllMachines(): Promise<SupabaseMachine[]> {
    try {
      const { data, error } = await supabase
        .from('machines')
        .select('*')
        .order('added_date', { ascending: false })

      if (error) {
        console.error('Error fetching machines:', error)
        return []
      }

      return data.map(machine => ({
        id: machine.id,
        name: machine.name,
        ip: String(machine.ip), // Convert INET to string
        type: machine.type,
        location: machine.location,
        supervised: machine.supervised || false,
        addedBy: machine.added_by,
        addedDate: new Date(machine.added_date || Date.now()),
        description: machine.description || undefined,
        macAddress: machine.mac_address || undefined,
        snmpCommunity: machine.snmp_community || undefined,
        snmpVersion: machine.snmp_version || undefined
      }))
    } catch (error) {
      console.error('Error fetching machines:', error)
      return []
    }
  },

  async addMachine(machine: Omit<SupabaseMachine, 'id' | 'addedDate'>): Promise<SupabaseMachine | null> {
    try {
      const { data, error } = await supabase
        .from('machines')
        .insert({
          name: machine.name,
          ip: machine.ip,
          type: machine.type,
          location: machine.location,
          supervised: machine.supervised,
          added_by: machine.addedBy,
          description: machine.description,
          mac_address: machine.macAddress,
          snmp_community: machine.snmpCommunity,
          snmp_version: machine.snmpVersion
        })
        .select()
        .single()

      if (error) {
        console.error('Error adding machine:', error)
        return null
      }

      return {
        id: data.id,
        name: data.name,
        ip: String(data.ip), // Convert INET to string
        type: data.type,
        location: data.location,
        supervised: data.supervised || false,
        addedBy: data.added_by,
        addedDate: new Date(data.added_date || Date.now()),
        description: data.description || undefined,
        macAddress: data.mac_address || undefined,
        snmpCommunity: data.snmp_community || undefined,
        snmpVersion: data.snmp_version || undefined
      }
    } catch (error) {
      console.error('Error adding machine:', error)
      return null
    }
  },

  async updateMachine(machine: SupabaseMachine): Promise<SupabaseMachine | null> {
    try {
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
        .single()

      if (error) {
        console.error('Error updating machine:', error)
        return null
      }

      return {
        id: data.id,
        name: data.name,
        ip: String(data.ip), // Convert INET to string
        type: data.type,
        location: data.location,
        supervised: data.supervised || false,
        addedBy: data.added_by,
        addedDate: new Date(data.added_date || Date.now()),
        description: data.description || undefined,
        macAddress: data.mac_address || undefined,
        snmpCommunity: data.snmp_community || undefined,
        snmpVersion: data.snmp_version || undefined
      }
    } catch (error) {
      console.error('Error updating machine:', error)
      return null
    }
  },

  async deleteMachine(id: string): Promise<boolean> {
    try {
      const { error } = await supabase
        .from('machines')
        .delete()
        .eq('id', id)

      if (error) {
        console.error('Error deleting machine:', error)
        return false
      }

      return true
    } catch (error) {
      console.error('Error deleting machine:', error)
      return false
    }
  }
}
