'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bell, RefreshCw, CheckCheck } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { notificationApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatDateTime } from '@/lib/utils';

export default function AdminNotifications() {
  const { user } = useAuthStore();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => { loadNotifications(); }, []);

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const { data } = await notificationApi.getAll();
      setNotifications(data.data || []);
    } catch (err) {
      console.error('Failed to load notifications', err);
    } finally {
      setLoading(false);
    }
  };

  const markAllRead = async () => {
    try {
      await notificationApi.markAllRead();
      setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
    } catch (err) {
      console.error('Failed to mark all as read', err);
    }
  };

  const markRead = async (id: string) => {
    try {
      await notificationApi.markRead(id);
      setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
    } catch (err) {
      console.error('Failed to mark notification as read', err);
    }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'SUPER_ADMIN'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div>
                <h1 className="text-2xl font-bold text-white">Notifications</h1>
                <p className="text-surface-400 text-sm mt-1">System notifications and alerts</p>
              </div>
              {unreadCount > 0 && (
                <Badge variant="danger">{unreadCount} unread</Badge>
              )}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={markAllRead} disabled={unreadCount === 0}>
                <CheckCheck className="w-4 h-4 mr-2" /> Mark All Read
              </Button>
              <Button variant="outline" size="sm" onClick={loadNotifications}>
                <RefreshCw className="w-4 h-4 mr-2" /> Refresh
              </Button>
            </div>
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
            {loading ? (
              <div className="p-6 space-y-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="h-16 bg-white/5 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : notifications.length === 0 ? (
              <div className="p-12 text-center text-surface-500">
                <Bell className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No notifications</p>
              </div>
            ) : (
              <div className="divide-y divide-white/5">
                {notifications.map((n: any) => (
                  <div
                    key={n.id}
                    onClick={() => !n.isRead && markRead(n.id)}
                    className={`flex items-start gap-4 p-4 cursor-pointer transition-colors hover:bg-white/5 ${
                      !n.isRead ? 'bg-primary-500/5 border-l-2 border-primary-500' : ''
                    }`}
                  >
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      !n.isRead ? 'bg-primary-500/20' : 'bg-white/5'
                    }`}>
                      <Bell className={`w-4 h-4 ${!n.isRead ? 'text-primary-300' : 'text-surface-500'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${!n.isRead ? 'text-white font-medium' : 'text-surface-300'}`}>{n.title}</p>
                      <p className="text-xs text-surface-500 mt-0.5">{n.message}</p>
                    </div>
                    <div className="text-xs text-surface-500 shrink-0">{formatDateTime(n.sentAt)}</div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
