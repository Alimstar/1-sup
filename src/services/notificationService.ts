
import { toast } from '@/hooks/use-toast';
import { MonitoringError } from '@/db/types';

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: Date;
  read: boolean;
  source: string;
}

class NotificationService {
  private notifications: Notification[] = [];
  private subscribers: ((notifications: Notification[]) => void)[] = [];

  constructor() {
    // Initialiser avec des notifications de test
    this.addNotification({
      title: 'Système de surveillance',
      message: 'Le système de notifications en temps réel a été activé',
      type: 'info',
      source: 'system'
    });
  }

  // S'abonner aux notifications
  subscribe(callback: (notifications: Notification[]) => void): () => void {
    this.subscribers.push(callback);
    // Immédiatement informer le nouveau souscripteur des notifications existantes
    callback([...this.notifications]);
    
    // Retourner une fonction pour se désabonner
    return () => {
      this.subscribers = this.subscribers.filter(sub => sub !== callback);
    };
  }

  // Ajouter une nouvelle notification
  addNotification(notificationData: Omit<Notification, 'id' | 'timestamp' | 'read'>): Notification {
    const notification: Notification = {
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
      ...notificationData
    };

    this.notifications = [notification, ...this.notifications].slice(0, 100); // Garder seulement les 100 dernières
    this.notifySubscribers();
    
    // Afficher un toast pour les nouvelles notifications
    toast({
      title: notification.title,
      description: notification.message,
      variant: notification.type === 'error' ? 'destructive' : 'default',
      duration: 5000,
    });

    return notification;
  }

  // Marquer une notification comme lue
  markAsRead(id: string): void {
    this.notifications = this.notifications.map(notification => 
      notification.id === id ? { ...notification, read: true } : notification
    );
    this.notifySubscribers();
  }

  // Marquer toutes les notifications comme lues
  markAllAsRead(): void {
    this.notifications = this.notifications.map(notification => ({ ...notification, read: true }));
    this.notifySubscribers();
  }

  // Supprimer une notification
  removeNotification(id: string): void {
    this.notifications = this.notifications.filter(notification => notification.id !== id);
    this.notifySubscribers();
  }

  // Supprimer toutes les notifications
  clearAllNotifications(): void {
    this.notifications = [];
    this.notifySubscribers();
  }

  // Convertir les erreurs de monitoring en notifications
  processMonitoringErrors(errors: MonitoringError[], deviceName: string): void {
    errors.forEach(error => {
      this.addNotification({
        title: `Alerte: ${deviceName}`,
        message: error.message,
        type: error.severity === 'high' ? 'error' : (error.severity === 'medium' ? 'warning' : 'info'),
        source: 'monitoring'
      });
    });
  }

  // Informer tous les abonnés des changements
  private notifySubscribers(): void {
    this.subscribers.forEach(callback => callback([...this.notifications]));
  }

  // Obtenir toutes les notifications
  getNotifications(): Notification[] {
    return [...this.notifications];
  }

  // Obtenir le nombre de notifications non lues
  getUnreadCount(): number {
    return this.notifications.filter(notification => !notification.read).length;
  }
}

// Créer une instance singleton
const notificationService = new NotificationService();

export default notificationService;
