
import { supabase } from '@/integrations/supabase/client';

// Fonction pour générer des logs de monitoring réalistes
export const generateMonitoringData = async (deviceId: string) => {
  const now = new Date();
  const logs = [];
  
  // Générer 24 points de données (une par heure)
  for (let i = 23; i >= 0; i--) {
    const timestamp = new Date(now.getTime() - i * 60 * 60 * 1000);
    const isReachable = Math.random() > 0.05; // 95% de disponibilité
    
    logs.push({
      device_id: deviceId,
      timestamp: timestamp.toISOString(),
      is_reachable: isReachable,
      response_time: isReachable ? Math.floor(Math.random() * 100) + 10 : null,
      cpu_load: isReachable ? Math.floor(Math.random() * 80) + 10 : null,
      memory_usage: isReachable ? Math.floor(Math.random() * 70) + 20 : null,
      disk_usage: isReachable ? Math.floor(Math.random() * 60) + 30 : null,
      temperature: isReachable ? Math.floor(Math.random() * 30) + 35 : null,
      traffic_in: isReachable ? Math.floor(Math.random() * 1000000) : null,
      traffic_out: isReachable ? Math.floor(Math.random() * 800000) : null,
      uptime: isReachable ? Math.floor(Math.random() * 1000000) + 500000 : 0
    });
  }
  
  return logs;
};

// Fonction pour simuler des données de monitoring en temps réel
export const simulateRealTimeMonitoring = async () => {
  try {
    // Récupérer toutes les machines
    const { data: machines, error } = await supabase
      .from('machines')
      .select('id');

    if (error) throw error;

    // Pour chaque machine, générer quelques logs récents
    for (const machine of machines || []) {
      const recentLogs = await generateMonitoringData(machine.id);
      
      // Insérer seulement les 3 derniers logs pour éviter de surcharger
      const { error: insertError } = await supabase
        .from('monitoring_logs')
        .insert(recentLogs.slice(-3));

      if (insertError) {
        console.error('Error inserting monitoring data:', insertError);
      }
    }

    console.log('Données de monitoring simulées générées avec succès');
  } catch (error) {
    console.error('Error generating monitoring data:', error);
  }
};

// Fonction pour récupérer les statistiques réseau
export const getNetworkStats = async () => {
  try {
    // Récupérer les données des dernières 24h
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    
    const { data: logs, error } = await supabase
      .from('monitoring_logs')
      .select('*')
      .gte('timestamp', since)
      .order('timestamp', { ascending: true });

    if (error) throw error;

    // Calculer les statistiques
    const totalLogs = logs?.length || 0;
    const reachableLogs = logs?.filter(log => log.is_reachable).length || 0;
    const uptime = totalLogs > 0 ? (reachableLogs / totalLogs) * 100 : 0;
    
    const avgResponseTime = logs?.filter(log => log.response_time)
      .reduce((sum, log) => sum + (log.response_time || 0), 0) / 
      (logs?.filter(log => log.response_time).length || 1);

    return {
      uptime: Math.round(uptime * 10) / 10,
      avgResponseTime: Math.round(avgResponseTime || 0),
      totalDevices: logs ? [...new Set(logs.map(log => log.device_id))].length : 0,
      activeDevices: reachableLogs,
      alerts: logs?.filter(log => !log.is_reachable).length || 0
    };
  } catch (error) {
    console.error('Error getting network stats:', error);
    return {
      uptime: 0,
      avgResponseTime: 0,
      totalDevices: 0,
      activeDevices: 0,
      alerts: 0
    };
  }
};

// Fonction pour récupérer les données pour les graphiques
export const getChartData = async (hours: number = 24) => {
  try {
    const since = new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
    
    const { data: logs, error } = await supabase
      .from('monitoring_logs')
      .select('*')
      .gte('timestamp', since)
      .order('timestamp', { ascending: true });

    if (error) throw error;

    // Grouper par heure et calculer les moyennes
    const hourlyData = logs?.reduce((acc, log) => {
      const hour = new Date(log.timestamp || '').getHours();
      if (!acc[hour]) {
        acc[hour] = {
          hour,
          cpu: [],
          memory: [],
          network: [],
          count: 0
        };
      }
      
      if (log.cpu_load) acc[hour].cpu.push(Number(log.cpu_load));
      if (log.memory_usage) acc[hour].memory.push(Number(log.memory_usage));
      if (log.traffic_in) acc[hour].network.push(Number(log.traffic_in));
      acc[hour].count++;
      
      return acc;
    }, {} as any) || {};

    // Convertir en format pour les graphiques
    return Object.values(hourlyData).map((data: any) => ({
      time: `${data.hour}:00`,
      cpu: data.cpu.length > 0 ? data.cpu.reduce((a: number, b: number) => a + b, 0) / data.cpu.length : 0,
      memory: data.memory.length > 0 ? data.memory.reduce((a: number, b: number) => a + b, 0) / data.memory.length : 0,
      network: data.network.length > 0 ? data.network.reduce((a: number, b: number) => a + b, 0) / data.network.length : 0
    }));
  } catch (error) {
    console.error('Error getting chart data:', error);
    return [];
  }
};
