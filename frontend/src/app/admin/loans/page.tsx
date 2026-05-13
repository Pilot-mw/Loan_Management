'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, Search, RefreshCw, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { loanApi } from '@/services/api';
import { useAuthStore } from '@/store/authStore';
import { formatCurrency, formatDate } from '@/lib/utils';

const statusVariant: Record<string, 'warning' | 'info' | 'success' | 'danger' | 'default'> = {
  PENDING: 'warning', REVIEW: 'info', APPROVED: 'success',
  REJECTED: 'danger', DISBURSED: 'success', ACTIVE: 'success',
  CLOSED: 'default', WRITTEN_OFF: 'danger',
};

export default function AdminLoans() {
  const { user } = useAuthStore();
  const [loans, setLoans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;

  useEffect(() => { loadLoans(); }, [page, search]);

  const loadLoans = async () => {
    setLoading(true);
    try {
      const params: any = { page, limit };
      if (search) params.search = search;
      const { data } = await loanApi.getAll(params);
      setLoans(data.data || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error('Failed to load loans', err);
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
              <h1 className="text-2xl font-bold text-white">Loans</h1>
              <p className="text-surface-400 text-sm mt-1">View and manage all loans</p>
            </div>
            <Button variant="outline" size="sm" onClick={loadLoans}>
              <RefreshCw className="w-4 h-4 mr-2" /> Refresh
            </Button>
          </div>

          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-500" />
            <Input placeholder="Search loans..." value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} className="pl-10" />
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Loan No</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Customer</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Amount</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Balance</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Monthly</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Status</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Overdue</th>
                    <th className="text-left text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Created</th>
                    <th className="text-right text-xs font-medium text-surface-400 uppercase tracking-wider px-6 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {loading ? (
                    [...Array(5)].map((_, i) => (
                      <tr key={i}><td colSpan={9} className="px-6 py-4"><div className="h-6 bg-white/5 rounded animate-pulse" /></td></tr>
                    ))
                  ) : loans.length === 0 ? (
                    <tr>
                      <td colSpan={9} className="px-6 py-12 text-center text-surface-500">
                        <CreditCard className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p>No loans found</p>
                      </td>
                    </tr>
                  ) : (
                    loans.map((l: any) => (
                      <tr key={l.id} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4"><span className="text-sm font-medium text-white">{l.loanNo}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-300">{l.customer?.firstName} {l.customer?.lastName}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-300">{formatCurrency(Number(l.amount))}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-yellow-300">{formatCurrency(Number(l.balance))}</span></td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-400">{formatCurrency(Number(l.monthlyPayment))}</span></td>
                        <td className="px-6 py-4">
                          <Badge variant={statusVariant[l.status] || 'default'}>{l.status}</Badge>
                        </td>
                        <td className="px-6 py-4">
                          {l.isOverdue ? (
                            <Badge variant="danger">{l.overdueDays}d overdue</Badge>
                          ) : (
                            <span className="text-sm text-surface-500">-</span>
                          )}
                        </td>
                        <td className="px-6 py-4"><span className="text-sm text-surface-400">{formatDate(l.createdAt)}</span></td>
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
