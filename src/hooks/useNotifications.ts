
import { useState, useEffect } from 'react';
import notificationService, { Notification } from '@/services/notificationService';

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);

  useEffect(() => {
    // S'abonner aux notifications
    const unsubscribe = notificationService.subscribe((updatedNotifications) => {
      setNotifications(updatedNotifications);
      setUnreadCount(updatedNotifications.filter(n => !n.read).length);
    });

    // Se désabonner lorsque le composant est démonté
    return unsubscribe;
  }, []);

  return {
    notifications,
    unreadCount,
    addNotification: notificationService.addNotification.bind(notificationService),
    markAsRead: notificationService.markAsRead.bind(notificationService),
    markAllAsRead: notificationService.markAllAsRead.bind(notificationService),
    removeNotification: notificationService.removeNotification.bind(notificationService),
    clearAllNotifications: notificationService.clearAllNotifications.bind(notificationService)
  };
}
