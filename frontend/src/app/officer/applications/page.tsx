'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, Search, RefreshCw, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { loanApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency, formatDate } from '@/lib/utils';

const statusVariant: Record<string, 'warning' | 'info' | 'success' | 'danger' | 'default'> = {
  PENDING: 'warning', REVIEW: 'info', VERIFICATION: 'info',
  APPROVED: 'success', REJECTED: 'danger', DISBURSED: 'success',
  ACTIVE: 'success', CLOSED: 'default', WRITTEN_OFF: 'danger',
};

export default function OfficerApplications() {
  const { user } = useAuthStore();
  const [applications, setApplications] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;

  useEffect(() => { loadApplications(); }, [page, search]);

  const loadApplications = async () => {
    setLoading(true);
    try {
      const params: any = { page, limit };
      if (search) params.search = search;
      const { data } = await loanApi.getApplications(params);
      setApplications(data.data || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error('Failed to load applications', err);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="min-h-screen bg-surface-950 flex">
      <Sidebar role={user?.role || 'LOAN_OFFICER'} />
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 lg:p-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">Applications</h1>
              <p className="text-surface-400 text-sm mt-1">Loan applications requiring attention</p>
            </div>
            <Button variant="outline" size="sm" onClick={loadApplications}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-500" />
            <Input placeholder="Search applications..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="pl-10" />
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Application</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Customer</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Product</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Amount</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Duration</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Status</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Submitted</th>
                    <th className="text-right text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loading ? (
                    [...Array(5)].map((_, i) => (
                      <tr key={i}><td colSpan={8} className="px-6 py-4"><div className="h-6 bg-white/5 rounded animate-pulse" /></td></tr>
                    ))
                  ) : applications.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-6 py-12 text-center text-surface-500">
                        <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No applications found</p>
                      </td>
                    </tr>
                  ) : (
                    applications.map((a: any) => (
                      <tr key={a.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4"><span className="text-sm font-medium text-white">{a.applicationNo}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-300">{a.customer?.firstName} {a.customer?.lastName}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-400">{a.product?.name || '-'}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-300">{formatCurrency(Number(a.amount))}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-400">{a.duration} months</span></td>
                        <td className="px-6 py-4">
                          <Badge variant={statusVariant[a.status] || 'default'}>{a.status}</Badge>
                        </td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-400">{formatDate(a.submittedAt)}</span></td>
                        <td className="px-6 py-4 text-right">
                          <Button variant="ghost" size="sm"><Eye className="w-4 h-4" /></Button>
                        </td>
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
