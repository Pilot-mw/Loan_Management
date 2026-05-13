'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Shield, Search, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { auditApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatDateTime } from '@/lib/utils';

export default function AdminAudit() {
  const { user } = useAuthStore();
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 20;

  useEffect(() => { loadLogs(); }, [page, search]);

  const loadLogs = async () => {
    setLoading(true);
    try {
      const params: any = { page, limit };
      if (search) params.search = search;
      const { data } = await auditApi.getAll(params);
      setLogs(data.data || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error('Failed to load audit logs', err);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'SUPER_ADMIN'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Audit Logs</h1>
              <p className="text-surface-400 text-sm mt-1">Track system activity and changes</p>
            </div>
            <Button variant="outline" size="sm" onClick={loadLogs}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-500" />
            <Input placeholder="Search logs..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="pl-10" />
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">User</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Action</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Entity</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Details</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">IP</th>
                    <th className="text-right text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loading ? (
                    [...Array(8)].map((_, i) => (
                      <tr key={i}><td colSpan={6} className="px-6 py-4"><div className="h-6 bg-white/5 rounded animate-pulse" /></td></tr>
                    ))
                  ) : logs.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-12 text-center text-surface-500">
                        <Shield className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No audit logs found</p>
                      </td>
                    </tr>
                  ) : (
                    logs.map((log: any) => (
                      <tr key={log.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-500 to-gray-600 flex items-center justify-center text-[10px] text-white font-bold">
                              {log.user?.firstName?.charAt(0)}{log.user?.lastName?.charAt(0)}
                            </div>
                            <span className="text-sm text-surface-300">{log.user?.firstName} {log.user?.lastName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4"><span className="text-sm text-white">{log.action}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-400">{log.entity}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-400">{log.details ? JSON.stringify(log.details).slice(0, 50) : '-'}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-500">{log.ip || '-'}</span></td>
                        <td className="px-6 py-4 text-right"><span className="text-sm text-surface-400">{formatDateTime(log.createdAt)}</span></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-between px-6 py-4 border-t border-white/10">
                <p className="text-sm text-surface-400">Page {page} of {totalPages} ({total} total)</p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(p => Math.max(1, p - 1))}>
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
