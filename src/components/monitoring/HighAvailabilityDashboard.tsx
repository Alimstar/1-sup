
import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { AlertTriangle, CheckCircle, XCircle, Activity, Shield, Database, Zap } from 'lucide-react'
import { useRealTimeMonitoring } from '@/hooks/useRealTimeMonitoring'

interface HACluster {
  id: string
  name: string
  nodes: number
  activeNodes: number
  status: 'healthy' | 'degraded' | 'critical'
  uptime: number
  lastFailover?: Date
}

interface BackupStatus {
  lastBackup: Date
  nextBackup: Date
  size: string
  status: 'success' | 'failed' | 'running'
}

export const HighAvailabilityDashboard = () => {
  const { logs, errors } = useRealTimeMonitoring()
  const [clusters, setClusters] = useState<HACluster[]>([
    {
      id: '1',
      name: 'Production Cluster',
      nodes: 3,
      activeNodes: 3,
      status: 'healthy',
      uptime: 99.99
    },
    {
      id: '2',
      name: 'Database Cluster',
      nodes: 2,
      activeNodes: 2,
      status: 'healthy',
      uptime: 99.95
    }
  ])

  const [backupStatus, setBackupStatus] = useState<BackupStatus>({
    lastBackup: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 heures
    nextBackup: new Date(Date.now() + 4 * 60 * 60 * 1000), // dans 4 heures
    size: '2.3 GB',
    status: 'success'
  })

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'healthy':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'degraded':
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />
      case 'critical':
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return <Activity className="h-5 w-5 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy':
        return 'bg-green-500'
      case 'degraded':
        return 'bg-yellow-500'
      case 'critical':
        return 'bg-red-500'
      default:
        return 'bg-gray-500'
    }
  }

  const triggerFailover = (clusterId: string) => {
    setClusters(prev => prev.map(cluster => 
      cluster.id === clusterId 
        ? { ...cluster, lastFailover: new Date() }
        : cluster
    ))
  }

  const triggerBackup = () => {
    setBackupStatus(prev => ({ ...prev, status: 'running' }))
    setTimeout(() => {
      setBackupStatus(prev => ({ 
        ...prev, 
        status: 'success',
        lastBackup: new Date()
      }))
    }, 3000)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Haute Disponibilité</h2>
        <div className="flex gap-2">
          <Badge variant="outline" className="bg-green-50">
            <Shield className="h-3 w-3 mr-1" />
            Système Protégé
          </Badge>
        </div>
      </div>

      {/* Vue d'ensemble de la disponibilité */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Disponibilité Globale</CardTitle>
            <Activity className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">99.97%</div>
            <Progress value={99.97} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Clusters Actifs</CardTitle>
            <Database className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{clusters.length}</div>
            <p className="text-xs text-muted-foreground mt-2">
              {clusters.filter(c => c.status === 'healthy').length} sains
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Nœuds Totaux</CardTitle>
            <Zap className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {clusters.reduce((acc, cluster) => acc + cluster.activeNodes, 0)} / {clusters.reduce((acc, cluster) => acc + cluster.nodes, 0)}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              Nœuds actifs / Total
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dernière Sauvegarde</CardTitle>
            <Shield className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-sm font-bold">
              {backupStatus.lastBackup.toLocaleTimeString()}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              {backupStatus.size}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* État des clusters */}
      <Card>
        <CardHeader>
          <CardTitle>État des Clusters</CardTitle>
          <CardDescription>
            Surveillance en temps réel des clusters haute disponibilité
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {clusters.map(cluster => (
              <div key={cluster.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(cluster.status)}
                  <div>
                    <h3 className="font-medium">{cluster.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {cluster.activeNodes}/{cluster.nodes} nœuds actifs • Uptime: {cluster.uptime}%
                    </p>
                    {cluster.lastFailover && (
                      <p className="text-xs text-orange-600">
                        Dernier basculement: {cluster.lastFailover.toLocaleString()}
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className={`w-3 h-3 rounded-full ${getStatusColor(cluster.status)}`} />
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => triggerFailover(cluster.id)}
                  >
                    Tester Failover
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Gestion des sauvegardes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Sauvegardes Automatiques</CardTitle>
            <CardDescription>
              Système de sauvegarde redondant et chiffré
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Dernière sauvegarde</span>
              <Badge variant={backupStatus.status === 'success' ? 'default' : 'destructive'}>
                {backupStatus.status === 'success' ? 'Réussie' : 
                 backupStatus.status === 'running' ? 'En cours' : 'Échec'}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Taille</span>
              <span className="text-sm font-medium">{backupStatus.size}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Prochaine sauvegarde</span>
              <span className="text-sm font-medium">
                {backupStatus.nextBackup.toLocaleTimeString()}
              </span>
            </div>
            <Button 
              onClick={triggerBackup} 
              className="w-full"
              disabled={backupStatus.status === 'running'}
            >
              {backupStatus.status === 'running' ? 'Sauvegarde en cours...' : 'Lancer Sauvegarde'}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Alertes Actives</CardTitle>
            <CardDescription>
              {errors.length} alertes non résolues
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {errors.slice(0, 5).map(error => (
                <div key={error.id} className="flex items-start space-x-3 p-2 border rounded">
                  <AlertTriangle className={`h-4 w-4 mt-0.5 ${
                    error.severity === 'high' ? 'text-red-500' : 
                    error.severity === 'medium' ? 'text-yellow-500' : 'text-blue-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{error.message}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(error.timestamp!).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
              {errors.length === 0 && (
                <div className="text-center py-4 text-muted-foreground">
                  <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-500" />
                  Aucune alerte active
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
