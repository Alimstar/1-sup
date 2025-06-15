
import { useState, useEffect } from 'react'
import { supabase } from '@/integrations/supabase/client'
import { Database } from '@/integrations/supabase/types'

type MonitoringLog = Database['public']['Tables']['monitoring_logs']['Row']
type MonitoringError = Database['public']['Tables']['monitoring_errors']['Row']

export const useRealTimeMonitoring = (deviceId?: string) => {
  const [logs, setLogs] = useState<MonitoringLog[]>([])
  const [errors, setErrors] = useState<MonitoringError[]>([])
  const [loading, setLoading] = useState(true)

  // Charger les données initiales
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Charger les logs récents
        let logsQuery = supabase
          .from('monitoring_logs')
          .select('*')
          .order('timestamp', { ascending: false })
          .limit(100)

        if (deviceId) {
          logsQuery = logsQuery.eq('device_id', deviceId)
        }

        const { data: logsData } = await logsQuery

        // Charger les erreurs non résolues
        let errorsQuery = supabase
          .from('monitoring_errors')
          .select('*')
          .eq('acknowledged', false)
          .order('timestamp', { ascending: false })

        if (deviceId) {
          errorsQuery = errorsQuery.eq('device_id', deviceId)
        }

        const { data: errorsData } = await errorsQuery

        setLogs(logsData || [])
        setErrors(errorsData || [])
      } catch (error) {
        console.error('Error fetching monitoring data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [deviceId])

  // S'abonner aux mises à jour en temps réel
  useEffect(() => {
    const logsChannel = supabase
      .channel('monitoring-logs-changes')
      .on('postgres_changes', {
        event: 'INSERT',
        schema: 'public',
        table: 'monitoring_logs'
      }, (payload) => {
        const newLog = payload.new as MonitoringLog
        if (!deviceId || newLog.device_id === deviceId) {
          setLogs(prev => [newLog, ...prev.slice(0, 99)])
        }
      })
      .subscribe()

    const errorsChannel = supabase
      .channel('monitoring-errors-changes')
      .on('postgres_changes', {
        event: '*',
        schema: 'public',
        table: 'monitoring_errors'
      }, (payload) => {
        if (payload.eventType === 'INSERT') {
          const newError = payload.new as MonitoringError
          if (!deviceId || newError.device_id === deviceId) {
            setErrors(prev => [newError, ...prev])
          }
        } else if (payload.eventType === 'UPDATE') {
          const updatedError = payload.new as MonitoringError
          setErrors(prev => prev.map(error => 
            error.id === updatedError.id ? updatedError : error
          ))
        }
      })
      .subscribe()

    return () => {
      supabase.removeChannel(logsChannel)
      supabase.removeChannel(errorsChannel)
    }
  }, [deviceId])

  const acknowledgeError = async (errorId: string) => {
    try {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) return false

      const { error } = await supabase
        .from('monitoring_errors')
        .update({
          acknowledged: true,
          acknowledged_by: user.id,
          acknowledged_at: new Date().toISOString()
        })
        .eq('id', errorId)

      return !error
    } catch (error) {
      console.error('Error acknowledging error:', error)
      return false
    }
  }

  const logMonitoringData = async (deviceId: string, data: Partial<MonitoringLog>) => {
    try {
      // S'assurer que is_reachable est défini et convertir les valeurs null en undefined
      const cleanData = {
        device_id: deviceId,
        is_reachable: data.is_reachable ?? false, // Valeur par défaut si undefined
        cpu_load: data.cpu_load ?? undefined,
        memory_usage: data.memory_usage ?? undefined,
        disk_usage: data.disk_usage ?? undefined,
        response_time: data.response_time ?? undefined,
        temperature: data.temperature ?? undefined,
        traffic_in: data.traffic_in ?? undefined,
        traffic_out: data.traffic_out ?? undefined,
        uptime: data.uptime ?? undefined,
        timestamp: data.timestamp ?? undefined
      }

      const { error } = await supabase
        .from('monitoring_logs')
        .insert(cleanData)

      return !error
    } catch (error) {
      console.error('Error logging monitoring data:', error)
      return false
    }
  }

  const createAlert = async (deviceId: string, severity: 'low' | 'medium' | 'high', message: string) => {
    try {
      const { error } = await supabase
        .from('monitoring_errors')
        .insert({
          device_id: deviceId,
          severity,
          message
        })

      return !error
    } catch (error) {
      console.error('Error creating alert:', error)
      return false
    }
  }

  return {
    logs,
    errors,
    loading,
    acknowledgeError,
    logMonitoringData,
    createAlert
  }
}
