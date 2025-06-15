
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';

interface MonitoringLog {
  id?: string;
  device_id: string;
  timestamp?: string;
  is_reachable: boolean;
  response_time?: number;
  cpu_load?: number;
  memory_usage?: number;
  disk_usage?: number;
  uptime?: number;
  temperature?: number;
  traffic_in?: number;
  traffic_out?: number;
}

interface MonitoringError {
  id?: string;
  device_id: string;
  severity: 'low' | 'medium' | 'high';
  message: string;
  timestamp?: string;
  acknowledged?: boolean;
  acknowledged_by?: string;
  acknowledged_at?: string;
}

export const useRealTimeMonitoring = () => {
  const [logs, setLogs] = useState<MonitoringLog[]>([]);
  const [errors, setErrors] = useState<MonitoringError[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Charger les données initiales
    const loadInitialData = async () => {
      try {
        const { data: logsData } = await supabase
          .from('monitoring_logs')
          .select('*')
          .order('timestamp', { ascending: false })
          .limit(100);

        const { data: errorsData } = await supabase
          .from('monitoring_errors')
          .select('*')
          .order('timestamp', { ascending: false })
          .limit(50);

        if (logsData) setLogs(logsData);
        if (errorsData) setErrors(errorsData);
      } catch (error) {
        console.error('Erreur lors du chargement des données:', error);
      }
    };

    loadInitialData();

    // Configurer les abonnements temps réel
    const logsChannel = supabase
      .channel('monitoring-logs-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'monitoring_logs'
        },
        (payload) => {
          console.log('Nouveau log de monitoring:', payload);
          setLogs(prev => [payload.new as MonitoringLog, ...prev.slice(0, 99)]);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'monitoring_logs'
        },
        (payload) => {
          console.log('Log de monitoring mis à jour:', payload);
          setLogs(prev => prev.map(log => 
            log.id === payload.new.id ? { ...log, ...payload.new } : log
          ));
        }
      )
      .subscribe((status) => {
        console.log('Statut abonnement logs:', status);
        setIsConnected(status === 'SUBSCRIBED');
      });

    const errorsChannel = supabase
      .channel('monitoring-errors-changes')
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'monitoring_errors'
        },
        (payload) => {
          console.log('Nouvelle erreur de monitoring:', payload);
          setErrors(prev => [payload.new as MonitoringError, ...prev.slice(0, 49)]);
        }
      )
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'monitoring_errors'
        },
        (payload) => {
          console.log('Erreur de monitoring mise à jour:', payload);
          setErrors(prev => prev.map(error => 
            error.id === payload.new.id ? { ...error, ...payload.new } : error
          ));
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(logsChannel);
      supabase.removeChannel(errorsChannel);
    };
  }, []);

  const addLog = async (log: Omit<MonitoringLog, 'id' | 'timestamp'>) => {
    try {
      // Clean the log object to ensure proper types
      const cleanLog: MonitoringLog = {
        device_id: log.device_id,
        is_reachable: log.is_reachable,
        response_time: log.response_time || undefined,
        cpu_load: log.cpu_load || undefined,
        memory_usage: log.memory_usage || undefined,
        disk_usage: log.disk_usage || undefined,
        uptime: log.uptime || undefined,
        temperature: log.temperature || undefined,
        traffic_in: log.traffic_in || undefined,
        traffic_out: log.traffic_out || undefined,
      };

      const { error } = await supabase
        .from('monitoring_logs')
        .insert([cleanLog]);

      if (error) {
        console.error('Erreur lors de l\'ajout du log:', error);
        throw error;
      }
    } catch (error) {
      console.error('Erreur lors de l\'ajout du log de monitoring:', error);
      throw error;
    }
  };

  const addError = async (error: Omit<MonitoringError, 'id' | 'timestamp'>) => {
    try {
      const { error: insertError } = await supabase
        .from('monitoring_errors')
        .insert([error]);

      if (insertError) {
        console.error('Erreur lors de l\'ajout de l\'erreur:', insertError);
        throw insertError;
      }
    } catch (err) {
      console.error('Erreur lors de l\'ajout de l\'erreur de monitoring:', err);
      throw err;
    }
  };

  const acknowledgeError = async (errorId: string, userId: string) => {
    try {
      const { error } = await supabase
        .from('monitoring_errors')
        .update({
          acknowledged: true,
          acknowledged_by: userId,
          acknowledged_at: new Date().toISOString()
        })
        .eq('id', errorId);

      if (error) {
        console.error('Erreur lors de l\'acquittement:', error);
        throw error;
      }
    } catch (err) {
      console.error('Erreur lors de l\'acquittement de l\'erreur:', err);
      throw err;
    }
  };

  return {
    logs,
    errors,
    isConnected,
    addLog,
    addError,
    acknowledgeError,
  };
};
