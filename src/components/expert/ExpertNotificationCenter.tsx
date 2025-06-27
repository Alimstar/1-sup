
import React, { useState, useEffect } from 'react';
import { Bell, X, Check, AlertTriangle, Info, Shield, Zap } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";

interface ExpertNotification {
  id: string;
  type: 'critical' | 'warning' | 'info' | 'security' | 'performance';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  actionRequired: boolean;
  source: string;
  metadata?: Record<string, any>;
}

const ExpertNotificationCenter: React.FC = () => {
  const [notifications, setNotifications] = useState<ExpertNotification[]>([
    {
      id: '1',
      type: 'critical',
      title: 'Serveur Principal Surchargé',
      message: 'Le CPU du serveur principal atteint 95%. Intervention immédiate requise.',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      read: false,
      actionRequired: true,
      source: 'monitoring',
      metadata: { server: 'main-server-01', cpu: 95 }
    },
    {
      id: '2',
      type: 'security',
      title: 'Tentative d\'Intrusion Bloquée',
      message: '15 tentatives de connexion suspectes depuis IP 192.168.1.100',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      read: false,
      actionRequired: true,
      source: 'firewall',
      metadata: { ip: '192.168.1.100', attempts: 15 }
    },
    {
      id: '3',
      type: 'warning',
      title: 'Bande Passante Élevée',
      message: 'Le trafic réseau dépasse 80% de la capacité sur le lien principal.',
      timestamp: new Date(Date.now() - 30 * 60 * 1000),
      read: true,
      actionRequired: false,
      source: 'network',
      metadata: { utilization: 82, link: 'main-link' }
    },
    {
      id: '4',
      type: 'performance',
      title: 'Prédiction IA - Maintenance Recommandée',
      message: 'L\'algorithme prédictif recommande une maintenance préventive du routeur principal dans 48h.',
      timestamp: new Date(Date.now() - 60 * 60 * 1000),
      read: true,
      actionRequired: true,
      source: 'ai-prediction',
      metadata: { device: 'core-router', confidence: 87 }
    },
    {
      id: '5',
      type: 'info',
      title: 'Mise à Jour Système Disponible',
      message: 'Une nouvelle version du firmware est disponible pour 3 équipements.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      read: true,
      actionRequired: false,
      source: 'system',
      metadata: { devices: 3, version: '2.4.1' }
    }
  ]);

  const [isOpen, setIsOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;
  const criticalCount = notifications.filter(n => n.type === 'critical' && !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'critical': return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'warning': return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case 'security': return <Shield className="h-5 w-5 text-purple-500" />;
      case 'performance': return <Zap className="h-5 w-5 text-blue-500" />;
      case 'info': return <Info className="h-5 w-5 text-gray-500" />;
      default: return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'critical': return 'border-red-200 bg-red-50';
      case 'warning': return 'border-yellow-200 bg-yellow-50';
      case 'security': return 'border-purple-200 bg-purple-50';
      case 'performance': return 'border-blue-200 bg-blue-50';
      case 'info': return 'border-gray-200 bg-gray-50';
      default: return 'border-gray-200 bg-white';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleAction = (notification: ExpertNotification) => {
    switch (notification.type) {
      case 'critical':
        toast({
          title: "Action Critique Initiée",
          description: "Redirection vers le tableau de bord de monitoring...",
        });
        break;
      case 'security':
        toast({
          title: "Analyse Sécurité Lancée",
          description: "Génération du rapport d'incident...",
        });
        break;
      case 'performance':
        toast({
          title: "Maintenance Planifiée",
          description: "Créneaux de maintenance proposés...",
        });
        break;
      default:
        markAsRead(notification.id);
    }
  };

  const formatTimestamp = (timestamp: Date) => {
    const now = new Date();
    const diff = now.getTime() - timestamp.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    
    if (minutes < 1) return 'À l\'instant';
    if (minutes < 60) return `Il y a ${minutes}min`;
    if (hours < 24) return `Il y a ${hours}h`;
    return timestamp.toLocaleDateString();
  };

  // Simulation de nouvelles notifications
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        const newNotification: ExpertNotification = {
          id: Date.now().toString(),
          type: ['info', 'warning', 'performance'][Math.floor(Math.random() * 3)] as any,
          title: 'Nouvelle Alerte Système',
          message: 'Un événement a été détecté par le système de monitoring.',
          timestamp: new Date(),
          read: false,
          actionRequired: Math.random() < 0.5,
          source: 'auto-monitoring'
        };
        
        setNotifications(prev => [newNotification, ...prev].slice(0, 20));
        
        toast({
          title: newNotification.title,
          description: newNotification.message,
        });
      }
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="icon"
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
      >
        <Bell className="h-5 w-5" />
        {unreadCount > 0 && (
          <Badge 
            className="absolute -top-2 -right-2 px-2 py-1 text-xs min-w-5 h-5 flex items-center justify-center"
            variant={criticalCount > 0 ? "destructive" : "default"}
          >
            {unreadCount > 99 ? '99+' : unreadCount}
          </Badge>
        )}
      </Button>

      {isOpen && (
        <Card className="absolute right-0 top-12 w-96 max-h-[600px] shadow-lg border z-50">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Centre de Notifications Expert
              </CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {unreadCount} notification{unreadCount !== 1 ? 's' : ''} non lue{unreadCount !== 1 ? 's' : ''}
              </span>
              <Button variant="ghost" size="sm" onClick={markAllAsRead}>
                <Check className="h-4 w-4 mr-1" />
                Tout marquer lu
              </Button>
            </div>
          </CardHeader>
          
          <ScrollArea className="max-h-[400px]">
            <CardContent className="space-y-3 p-4">
              {notifications.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                  <p>Aucune notification</p>
                </div>
              ) : (
                notifications.map((notification, index) => (
                  <div key={notification.id}>
                    <div
                      className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                        getNotificationColor(notification.type)
                      } ${!notification.read ? 'border-l-4' : ''}`}
                      onClick={() => !notification.read && markAsRead(notification.id)}
                    >
                      <div className="flex items-start gap-3">
                        {getNotificationIcon(notification.type)}
                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <p className={`font-medium text-sm ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                              {notification.title}
                            </p>
                            <div className="flex items-center gap-2">
                              {notification.actionRequired && (
                                <Badge variant="outline" className="text-xs">
                                  Action requise
                                </Badge>
                              )}
                              <Button
                                variant="ghost"
                                size="icon"
                                className="h-6 w-6"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  removeNotification(notification.id);
                                }}
                              >
                                <X className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {notification.message}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">
                              {notification.source} • {formatTimestamp(notification.timestamp)}
                            </span>
                            {notification.actionRequired && (
                              <Button
                                variant="outline"
                                size="sm"
                                className="text-xs h-6"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleAction(notification);
                                }}
                              >
                                Agir
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                    {index < notifications.length - 1 && <Separator className="my-2" />}
                  </div>
                ))
              )}
            </CardContent>
          </ScrollArea>
        </Card>
      )}
    </div>
  );
};

export default ExpertNotificationCenter;
