
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          full_name: string
          email: string
          role: 'admin' | 'user' | 'supervisor'
          department: string | null
          is_active: boolean | null
          created_at: string | null
        }
        Insert: {
          id: string
          full_name: string
          email: string
          role?: 'admin' | 'user' | 'supervisor'
          department?: string | null
          is_active?: boolean | null
          created_at?: string | null
        }
        Update: {
          id?: string
          full_name?: string
          email?: string
          role?: 'admin' | 'user' | 'supervisor'
          department?: string | null
          is_active?: boolean | null
          created_at?: string | null
        }
      }
      machines: {
        Row: {
          id: string
          name: string
          ip: string
          type: 'server' | 'network' | 'endpoint' | 'security'
          location: string
          supervised: boolean | null
          added_by: string
          added_date: string | null
          description: string | null
          mac_address: string | null
          snmp_community: string | null
          snmp_version: '1' | '2c' | '3' | null
        }
        Insert: {
          id?: string
          name: string
          ip: string
          type: 'server' | 'network' | 'endpoint' | 'security'
          location: string
          supervised?: boolean | null
          added_by: string
          added_date?: string | null
          description?: string | null
          mac_address?: string | null
          snmp_community?: string | null
          snmp_version?: '1' | '2c' | '3' | null
        }
        Update: {
          id?: string
          name?: string
          ip?: string
          type?: 'server' | 'network' | 'endpoint' | 'security'
          location?: string
          supervised?: boolean | null
          added_by?: string
          added_date?: string | null
          description?: string | null
          mac_address?: string | null
          snmp_community?: string | null
          snmp_version?: '1' | '2c' | '3' | null
        }
      }
      monitoring_logs: {
        Row: {
          id: string
          device_id: string
          timestamp: string | null
          is_reachable: boolean
          response_time: number | null
          cpu_load: number | null
          memory_usage: number | null
          disk_usage: number | null
          uptime: number | null
          temperature: number | null
          traffic_in: number | null
          traffic_out: number | null
        }
        Insert: {
          id?: string
          device_id: string
          timestamp?: string | null
          is_reachable: boolean
          response_time?: number | null
          cpu_load?: number | null
          memory_usage?: number | null
          disk_usage?: number | null
          uptime?: number | null
          temperature?: number | null
          traffic_in?: number | null
          traffic_out?: number | null
        }
        Update: {
          id?: string
          device_id?: string
          timestamp?: string | null
          is_reachable?: boolean
          response_time?: number | null
          cpu_load?: number | null
          memory_usage?: number | null
          disk_usage?: number | null
          uptime?: number | null
          temperature?: number | null
          traffic_in?: number | null
          traffic_out?: number | null
        }
      }
      monitoring_errors: {
        Row: {
          id: string
          device_id: string
          severity: 'low' | 'medium' | 'high'
          message: string
          timestamp: string | null
          acknowledged: boolean | null
          acknowledged_by: string | null
          acknowledged_at: string | null
        }
        Insert: {
          id?: string
          device_id: string
          severity: 'low' | 'medium' | 'high'
          message: string
          timestamp?: string | null
          acknowledged?: boolean | null
          acknowledged_by?: string | null
          acknowledged_at?: string | null
        }
        Update: {
          id?: string
          device_id?: string
          severity?: 'low' | 'medium' | 'high'
          message?: string
          timestamp?: string | null
          acknowledged?: boolean | null
          acknowledged_by?: string | null
          acknowledged_at?: string | null
        }
      }
    }
  }
}
