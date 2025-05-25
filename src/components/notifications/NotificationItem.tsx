
import React from 'react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { AlertCircle, Info, Check, X, Bell } from 'lucide-react';
import { Notification } from '@/services/notificationService';
import { useNotifications } from '@/hooks/useNotifications';
import { Button } from "@/components/ui/button";

interface NotificationItemProps {
  notification: Notification;
  onClose?: () => void;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({ 
  notification,
  onClose 
}) => {
  const { markAsRead, removeNotification } = useNotifications();

  const handleClick = () => {
    if (!notification.read) {
      markAsRead(notification.id);
    }
    // Autres actions en fonction du type de notification
    if (onClose) {
      onClose();
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    removeNotification(notification.id);
  };

  const getIcon = () => {
    switch (notification.type) {
      case 'info':
        return <Info className="h-5 w-5 text-blue-500" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-amber-500" />;
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      case 'success':
        return <Check className="h-5 w-5 text-green-500" />;
      default:
        return <Bell className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <div
      className={`
        p-3 rounded-md border cursor-pointer transition-colors
        ${notification.read ? 'bg-background' : 'bg-accent'}
        hover:bg-accent
      `}
      onClick={handleClick}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5">
          {getIcon()}
        </div>
        <div className="flex-1 space-y-1">
          <div className="flex justify-between items-start">
            <p className={`font-medium ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
              {notification.title}
            </p>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={handleRemove}
            >
              <X className="h-3 w-3" />
              <span className="sr-only">Supprimer</span>
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{notification.message}</p>
          <p className="text-xs text-muted-foreground">
            {format(new Date(notification.timestamp), 'dd MMM yyyy HH:mm', { locale: fr })}
          </p>
        </div>
      </div>
    </div>
  );
};
