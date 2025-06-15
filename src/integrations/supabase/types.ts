export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      machines: {
        Row: {
          added_by: string
          added_date: string | null
          description: string | null
          id: string
          ip: unknown
          location: string
          mac_address: string | null
          name: string
          snmp_community: string | null
          snmp_version: Database["public"]["Enums"]["snmp_version"] | null
          supervised: boolean | null
          type: Database["public"]["Enums"]["machine_type"]
        }
        Insert: {
          added_by: string
          added_date?: string | null
          description?: string | null
          id?: string
          ip: unknown
          location: string
          mac_address?: string | null
          name: string
          snmp_community?: string | null
          snmp_version?: Database["public"]["Enums"]["snmp_version"] | null
          supervised?: boolean | null
          type: Database["public"]["Enums"]["machine_type"]
        }
        Update: {
          added_by?: string
          added_date?: string | null
          description?: string | null
          id?: string
          ip?: unknown
          location?: string
          mac_address?: string | null
          name?: string
          snmp_community?: string | null
          snmp_version?: Database["public"]["Enums"]["snmp_version"] | null
          supervised?: boolean | null
          type?: Database["public"]["Enums"]["machine_type"]
        }
        Relationships: [
          {
            foreignKeyName: "machines_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      monitoring_errors: {
        Row: {
          acknowledged: boolean | null
          acknowledged_at: string | null
          acknowledged_by: string | null
          device_id: string
          id: string
          message: string
          severity: Database["public"]["Enums"]["alert_severity"]
          timestamp: string | null
        }
        Insert: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          device_id: string
          id?: string
          message: string
          severity: Database["public"]["Enums"]["alert_severity"]
          timestamp?: string | null
        }
        Update: {
          acknowledged?: boolean | null
          acknowledged_at?: string | null
          acknowledged_by?: string | null
          device_id?: string
          id?: string
          message?: string
          severity?: Database["public"]["Enums"]["alert_severity"]
          timestamp?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "monitoring_errors_acknowledged_by_fkey"
            columns: ["acknowledged_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "monitoring_errors_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "machines"
            referencedColumns: ["id"]
          },
        ]
      }
      monitoring_logs: {
        Row: {
          cpu_load: number | null
          device_id: string
          disk_usage: number | null
          id: string
          is_reachable: boolean
          memory_usage: number | null
          response_time: number | null
          temperature: number | null
          timestamp: string | null
          traffic_in: number | null
          traffic_out: number | null
          uptime: number | null
        }
        Insert: {
          cpu_load?: number | null
          device_id: string
          disk_usage?: number | null
          id?: string
          is_reachable: boolean
          memory_usage?: number | null
          response_time?: number | null
          temperature?: number | null
          timestamp?: string | null
          traffic_in?: number | null
          traffic_out?: number | null
          uptime?: number | null
        }
        Update: {
          cpu_load?: number | null
          device_id?: string
          disk_usage?: number | null
          id?: string
          is_reachable?: boolean
          memory_usage?: number | null
          response_time?: number | null
          temperature?: number | null
          timestamp?: string | null
          traffic_in?: number | null
          traffic_out?: number | null
          uptime?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "monitoring_logs_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "machines"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string | null
          department: string | null
          email: string
          full_name: string
          id: string
          is_active: boolean | null
          role: Database["public"]["Enums"]["user_role"]
        }
        Insert: {
          created_at?: string | null
          department?: string | null
          email: string
          full_name: string
          id: string
          is_active?: boolean | null
          role?: Database["public"]["Enums"]["user_role"]
        }
        Update: {
          created_at?: string | null
          department?: string | null
          email?: string
          full_name?: string
          id?: string
          is_active?: boolean | null
          role?: Database["public"]["Enums"]["user_role"]
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      alert_severity: "low" | "medium" | "high"
      machine_type: "server" | "network" | "endpoint" | "security"
      snmp_version: "1" | "2c" | "3"
      user_role: "admin" | "user" | "supervisor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      alert_severity: ["low", "medium", "high"],
      machine_type: ["server", "network", "endpoint", "security"],
      snmp_version: ["1", "2c", "3"],
      user_role: ["admin", "user", "supervisor"],
    },
  },
} as const
