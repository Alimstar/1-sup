
import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

interface MonitoringData {
  deviceId: string
  isReachable: boolean
  responseTime?: number
  cpuLoad?: number
  memoryUsage?: number
  diskUsage?: number
  temperature?: number
  trafficIn?: number
  trafficOut?: number
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders })
  }

  try {
    const supabaseClient = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    if (req.method === 'POST') {
      const { deviceId, metrics } = await req.json() as { deviceId: string, metrics: MonitoringData }
      
      console.log(`Monitoring data received for device ${deviceId}:`, metrics)

      // Enregistrer les métriques
      const { error: logError } = await supabaseClient
        .from('monitoring_logs')
        .insert({
          device_id: deviceId,
          is_reachable: metrics.isReachable,
          response_time: metrics.responseTime,
          cpu_load: metrics.cpuLoad,
          memory_usage: metrics.memoryUsage,
          disk_usage: metrics.diskUsage,
          temperature: metrics.temperature,
          traffic_in: metrics.trafficIn,
          traffic_out: metrics.trafficOut
        })

      if (logError) {
        console.error('Error logging monitoring data:', logError)
        throw logError
      }

      // Vérifier les seuils et créer des alertes si nécessaire
      const alerts = []

      if (!metrics.isReachable) {
        alerts.push({
          device_id: deviceId,
          severity: 'high' as const,
          message: 'Device is unreachable'
        })
      }

      if (metrics.cpuLoad && metrics.cpuLoad > 90) {
        alerts.push({
          device_id: deviceId,
          severity: 'medium' as const,
          message: `High CPU usage: ${metrics.cpuLoad}%`
        })
      }

      if (metrics.memoryUsage && metrics.memoryUsage > 85) {
        alerts.push({
          device_id: deviceId,
          severity: 'medium' as const,
          message: `High memory usage: ${metrics.memoryUsage}%`
        })
      }

      if (metrics.diskUsage && metrics.diskUsage > 90) {
        alerts.push({
          device_id: deviceId,
          severity: 'high' as const,
          message: `Critical disk usage: ${metrics.diskUsage}%`
        })
      }

      if (metrics.temperature && metrics.temperature > 80) {
        alerts.push({
          device_id: deviceId,
          severity: 'high' as const,
          message: `High temperature: ${metrics.temperature}°C`
        })
      }

      // Insérer les alertes
      if (alerts.length > 0) {
        const { error: alertError } = await supabaseClient
          .from('monitoring_errors')
          .insert(alerts)

        if (alertError) {
          console.error('Error creating alerts:', alertError)
        } else {
          console.log(`Created ${alerts.length} alerts for device ${deviceId}`)
        }
      }

      return new Response(
        JSON.stringify({ success: true, alertsCreated: alerts.length }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200
        }
      )
    }

    if (req.method === 'GET') {
      // Récupérer les statistiques de monitoring
      const url = new URL(req.url)
      const deviceId = url.searchParams.get('deviceId')
      const hours = parseInt(url.searchParams.get('hours') || '24')

      const since = new Date(Date.now() - hours * 60 * 60 * 1000).toISOString()

      let query = supabaseClient
        .from('monitoring_logs')
        .select('*')
        .gte('timestamp', since)
        .order('timestamp', { ascending: false })

      if (deviceId) {
        query = query.eq('device_id', deviceId)
      }

      const { data: logs, error } = await query

      if (error) {
        console.error('Error fetching monitoring logs:', error)
        throw error
      }

      return new Response(
        JSON.stringify({ logs }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 200
        }
      )
    }

    return new Response(
      JSON.stringify({ error: 'Method not allowed' }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 405
      }
    )

  } catch (error) {
    console.error('Error in monitoring-agent function:', error)
    
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500
      }
    )
  }
})
