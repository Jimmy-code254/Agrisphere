import React, { useState, useRef, useEffect } from 'react';
import { Bell, CloudRain, ShieldAlert, Info, CheckCircle, Check, X } from 'lucide-react';
import { useNotifications, Notification } from '../contexts/NotificationContext';
import { cn } from '@/src/lib/utils';

export function NotificationBell() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, removeNotification } = useNotifications();
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleOpen = () => setIsOpen(!isOpen);

  const getIcon = (type: Notification['type']) => {
    switch (type) {
      case 'weather': return <CloudRain className="h-4 w-4 text-blue-600 dark:text-blue-400" />;
      case 'disease': return <ShieldAlert className="h-4 w-4 text-red-600 dark:text-red-400" />;
      case 'success': return <CheckCircle className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
      default: return <Info className="h-4 w-4 text-slate-600 dark:text-slate-400" />;
    }
  };

  return (
    <div className="relative group" ref={ref}>
      <button 
        onClick={toggleOpen}
        className="relative h-9 w-9 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors"
        title="Notifications"
      >
        <Bell className="h-5 w-5 text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-100" />
        {unreadCount > 0 && (
          <span className="absolute top-0 right-0 inline-flex items-center justify-center h-4 min-w-[16px] px-1 text-[10px] font-bold text-white bg-red-500 rounded-full border-2 border-white dark:border-slate-900 transform translate-x-1/4 -translate-y-1/4 animate-in zoom-in">
            {unreadCount}
          </span>
        )}
      </button>
      
      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-80 md:w-96 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl z-50 overflow-hidden flex flex-col max-h-[80vh] sm:max-h-[60vh] animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">Notifications</h3>
            {unreadCount > 0 && (
              <button 
                onClick={markAllAsRead} 
                className="text-xs text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 dark:hover:text-emerald-300 font-medium flex items-center gap-1 transition-colors"
              >
                <Check className="h-3 w-3" /> Mark all read
              </button>
            )}
          </div>
          
          <div className="flex-1 overflow-y-auto min-h-[100px]">
            {notifications.length === 0 ? (
              <div className="p-8 text-center text-slate-500 dark:text-slate-400">
                <Bell className="h-8 w-8 mx-auto mb-3 opacity-20" />
                <p>No notifications yet</p>
              </div>
            ) : (
              <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
                {notifications.map(notification => (
                  <div 
                    key={notification.id} 
                    className={cn(
                      "p-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group/item relative cursor-pointer",
                      !notification.read ? "bg-slate-50/50 dark:bg-slate-800/30" : ""
                    )}
                    onClick={() => {
                        if (!notification.read) markAsRead(notification.id);
                    }}
                  >
                    <div className="flex gap-3">
                      <div className={cn(
                        "mt-1 shrink-0 h-8 w-8 rounded-full flex items-center justify-center",
                        notification.type === 'weather' ? "bg-blue-100 dark:bg-blue-900/40" :
                        notification.type === 'disease' ? "bg-red-100 dark:bg-red-900/40" :
                        notification.type === 'success' ? "bg-emerald-100 dark:bg-emerald-900/40" :
                        "bg-slate-100 dark:bg-slate-800"
                      )}>
                        {getIcon(notification.type)}
                      </div>
                      <div className="flex-1 min-w-0 pr-6">
                        <p className={cn("text-sm font-semibold truncate", !notification.read ? "text-slate-900 dark:text-slate-100" : "text-slate-700 dark:text-slate-300")}>
                          {notification.title}
                        </p>
                        <p className={cn("text-sm mt-1 line-clamp-2", !notification.read ? "text-slate-700 dark:text-slate-300" : "text-slate-500 dark:text-slate-400")}>
                          {notification.message}
                        </p>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
                          {notification.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                      
                      {!notification.read && (
                        <div className="absolute top-4 right-4 h-2 w-2 bg-emerald-500 rounded-full"></div>
                      )}
                      
                      <button 
                        onClick={(e) => {
                            e.stopPropagation();
                            removeNotification(notification.id);
                        }}
                        className="absolute right-2 top-2 p-2 opacity-0 group-hover/item:opacity-100 transition-opacity text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                        title="Remove notification"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
