import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect } from 'react';
import { CloudRain, ShieldAlert, X, Info, CheckCircle } from 'lucide-react';
import { cn } from '@/src/lib/utils';

export type NotificationType = 'weather' | 'disease' | 'info' | 'success';

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  timestamp: Date;
}

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (type: NotificationType, title: string, message: string) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'weather',
      title: 'Heavy Rainfall Warning',
      message: 'Expected 50mm of rain tonight in your local area. Please ensure proper drainage functionality.',
      read: false,
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
    },
    {
      id: '2',
      type: 'disease',
      title: 'Fall Armyworm Detected',
      message: 'High risk of Fall Armyworm detected in Maize Sector B based on latest drone scans. Action required.',
      read: false,
      timestamp: new Date(Date.now() - 1000 * 60 * 60),
    }
  ]);
  const [toasts, setToasts] = useState<Notification[]>([]);

  const unreadCount = notifications.filter(n => !n.read).length;

  const addNotification = useCallback((type: NotificationType, title: string, message: string) => {
    const newNotification: Notification = {
      id: Math.random().toString(36).substring(2, 9),
      type,
      title,
      message,
      read: false,
      timestamp: new Date(),
    };
    
    setNotifications(prev => [newNotification, ...prev]);
    setToasts(prev => [newNotification, ...prev]);

    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== newNotification.id));
    }, 6000);
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
    setToasts(prev => prev.filter(n => n.id !== id));
  }, []);

  // Simulate an incoming notification
  useEffect(() => {
    const timer = setTimeout(() => {
      addNotification('disease', 'Late Blight Risk increased', 'Humidity levels are optimal for Potato Late Blight outbreaks in your region. Consider preventative fungal measures.');
    }, 15000);
    return () => clearTimeout(timer);
  }, [addNotification]);

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, addNotification, markAsRead, markAllAsRead, removeNotification }}>
      {children}
      {/* Toast Container */}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
        {toasts.map(toast => (
          <div 
            key={toast.id} 
            className={cn(
              "p-4 rounded-xl shadow-lg border pointer-events-auto flex items-start gap-3 animate-in slide-in-from-right-8 fade-in zoom-in-95 duration-300",
              toast.type === 'weather' ? 'bg-blue-50 border-blue-200 dark:bg-blue-900/30 dark:border-blue-800' :
              toast.type === 'disease' ? 'bg-red-50 border-red-200 dark:bg-red-900/30 dark:border-red-800' :
              toast.type === 'success' ? 'bg-emerald-50 border-emerald-200 dark:bg-emerald-900/30 dark:border-emerald-800' :
              'bg-white border-slate-200 dark:bg-slate-800 dark:border-slate-700'
            )}
          >
            <div className="mt-0.5 shrink-0">
              {toast.type === 'weather' && <CloudRain className="h-5 w-5 text-blue-600 dark:text-blue-400" />}
              {toast.type === 'disease' && <ShieldAlert className="h-5 w-5 text-red-600 dark:text-red-400" />}
              {toast.type === 'success' && <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />}
              {toast.type === 'info' && <Info className="h-5 w-5 text-slate-600 dark:text-slate-400" />}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className={cn("text-sm font-bold truncate", 
                toast.type === 'weather' ? 'text-blue-900 dark:text-blue-100' :
                toast.type === 'disease' ? 'text-red-900 dark:text-red-100' :
                toast.type === 'success' ? 'text-emerald-900 dark:text-emerald-100' :
                'text-slate-900 dark:text-slate-100'
              )}>
                {toast.title}
              </h4>
              <p className={cn("text-sm mt-1 leading-snug break-words", 
                toast.type === 'weather' ? 'text-blue-800 dark:text-blue-200' :
                toast.type === 'disease' ? 'text-red-800 dark:text-red-200' :
                toast.type === 'success' ? 'text-emerald-800 dark:text-emerald-200' :
                'text-slate-600 dark:text-slate-400'
              )}>
                {toast.message}
              </p>
            </div>
            <button 
              onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
              className="shrink-0 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
}
