'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Hand, Search, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { collectionApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function AdminCollections() {
  const { user } = useAuthStore();
  const [collections, setCollections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => { loadCollections(); }, []);

  const loadCollections = async () => {
    setLoading(true);
    try {
      const params: any = {};
      if (search) params.search = search;
      const { data } = await collectionApi.getAll();
      setCollections(data.data || []);
    } catch (err) {
      console.error('Failed to load collections', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'SUPER_ADMIN'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Collections</h1>
              <p className="text-surface-400 text-sm mt-1">Track collection activities</p>
            </div>
            <Button variant="outline" size="sm" onClick={loadCollections}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-500" />
            <Input placeholder="Search collections..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Customer</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Loan</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Amount Due</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Days Overdue</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Assigned To</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Status</th>
                    <th className="text-right text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loading ? (
                    [...Array(5)].map((_, i) => (
                      <tr key={i}><td colSpan={7} className="px-6 py-4"><div className="h-6 bg-white/5 rounded animate-pulse" /></td></tr>
                    ))
                  ) : collections.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-6 py-12 text-center text-surface-500">
                        <Hand className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No collections found</p>
                      </td>
                    </tr>
                  ) : (
                    collections.map((c: any) => (
                      <tr key={c.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4"><span className="text-sm text-surface-300">{c.customer?.firstName} {c.customer?.lastName}</span></td>
                        <td className="px-6 py-4"><span className="text-sm font-medium text-white">{c.loan?.loanNo}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-red-300">{formatCurrency(Number(c.amountDue))}</span></td>
                        <td className="px-6 py-4"><Badge variant="danger">{c.daysOverdue}d</Badge></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-400">{c.assignedTo?.firstName ? `${c.assignedTo.firstName} ${c.assignedTo.lastName}` : 'Unassigned'}</span></td>
                        <td className="px-6 py-4">
                          <Badge variant={c.status === 'RESOLVED' ? 'success' : c.status === 'IN_PROGRESS' ? 'warning' : 'danger'}>{c.status || 'PENDING'}</Badge>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Button variant="ghost" size="sm">Record</Button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
